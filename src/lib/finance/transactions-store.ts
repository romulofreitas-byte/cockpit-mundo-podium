"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { buildFingerprint } from "@/lib/finance/fingerprint";
import { suggestTrainingLinks } from "@/lib/finance/training-suggestions";
import { buildStagingLines } from "@/lib/finance/dedupe";
import type {
  BankAccount,
  CreditCard,
  ImportSummary,
  StagingLine,
  Transaction,
  TransactionOrigem,
  TransactionType,
} from "@/lib/types";

interface RegisterInput {
  tipo: TransactionType;
  valor: number;
  categoria: string;
  descricao: string;
  data?: string;
  origem?: TransactionOrigem;
  banco_id?: string | null;
}

interface TransactionsState {
  transactions: Transaction[];
  bankAccounts: BankAccount[];
  creditCards: CreditCard[];
  staging: StagingLine[] | null;
  lastImportSummary: ImportSummary | null;
  pendingIds: Set<string>;
  register: (input: RegisterInput) => string;
  registerFromAgent: (input: RegisterInput) => string;
  addBankAccount: (account: Omit<BankAccount, "id">) => string;
  addCreditCard: (card: Omit<CreditCard, "id">) => string;
  setStaging: (lines: StagingLine[] | null) => void;
  updateStagingLine: (id: string, patch: Partial<StagingLine>) => void;
  confirmImport: (bancoId: string, arquivoNome: string) => ImportSummary;
  getUnconfirmedCount: () => number;
}

async function persistTransaction() {
  await new Promise((r) => setTimeout(r, 100));
}

function newId() {
  return `tx-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const useTransactionsStore = create<TransactionsState>()(
  persist(
    (set, get) => ({
      transactions: [],
      bankAccounts: [],
      creditCards: [],
      staging: null,
      lastImportSummary: null,
      pendingIds: new Set(),

      register: (input) => {
    const data = input.data ?? new Date().toISOString().split("T")[0];
    const id = newId();
    const tx: Transaction = {
      id,
      tipo: input.tipo,
      valor: input.valor,
      categoria: input.categoria,
      descricao: input.descricao,
      data,
      origem: input.origem ?? "manual",
      banco_id: input.banco_id ?? null,
      fingerprint: buildFingerprint(data, input.valor, input.tipo),
      status_conciliacao:
        input.origem === "agente" && !input.banco_id ? "pendente" : "confirmada",
    };

    set((s) => ({ transactions: [tx, ...s.transactions] }));
    persistTransaction();
    if (input.origem === "manual") {
      toast.success("Movimento registrado");
    }
    return id;
  },

  registerFromAgent: (input) => {
    const id = get().register({ ...input, origem: "agente" });
    toast.success("Transação registrada");
    return id;
  },

  addBankAccount: (account) => {
    const id = `bank-${Date.now()}`;
    set((s) => ({
      bankAccounts: [...s.bankAccounts, { ...account, id }],
    }));
    return id;
  },

  addCreditCard: (card) => {
    const id = `card-${Date.now()}`;
    set((s) => ({
      creditCards: [...s.creditCards, { ...card, id }],
    }));
    return id;
  },

  setStaging: (lines) => set({ staging: lines }),

  updateStagingLine: (id, patch) => {
    set((s) => ({
      staging: s.staging?.map((l) => (l.id === id ? { ...l, ...patch } : l)) ?? null,
    }));
  },

  confirmImport: (bancoId, arquivoNome) => {
    const { staging, transactions } = get();
    if (!staging) {
      return {
        total: 0,
        novas: 0,
        duplicatas: 0,
        ignoradas: 0,
        arquivo_nome: arquivoNome,
        banco_id: bancoId,
      };
    }

    let next = [...transactions];
    let importadas = 0;
    let duplicatas = 0;
    let ignoradas = 0;

    for (const line of staging) {
      if (line.action === "skip" || line.group === "ignorada") {
        ignoradas++;
        continue;
      }

      if (line.action === "merge" && line.matchTransactionId) {
        duplicatas++;
        next = next.map((t) =>
          t.id === line.matchTransactionId
            ? {
                ...t,
                banco_id: bancoId,
                status_conciliacao: "confirmada",
                descricao: t.descricao || line.descricao,
                fitid: line.fitid ?? t.fitid,
                raw_extrato: line.raw ?? t.raw_extrato,
              }
            : t
        );
        continue;
      }

      if (line.action === "import") {
        importadas++;
        next.unshift({
          id: newId(),
          tipo: line.tipo,
          valor: line.valor,
          categoria: line.categoria,
          descricao: line.descricao,
          data: line.data,
          origem: "extrato",
          banco_id: bancoId,
          fingerprint: line.fingerprint,
          fitid: line.fitid ?? null,
          status_conciliacao: "confirmada",
          raw_extrato: line.raw ?? null,
        });
      }
    }

    const summary: ImportSummary = {
      total: staging.length,
      novas: importadas,
      duplicatas,
      ignoradas,
      arquivo_nome: arquivoNome,
      banco_id: bancoId,
    };

    set({
      transactions: next,
      staging: null,
      lastImportSummary: summary,
    });

    toast.success(
      `Importei ${importadas} lançamentos. ${duplicatas} já batiam — não dupliquei.`
    );

    const suggestions = suggestTrainingLinks(
      staging.filter((l) => l.action === "import").map((l) => l.descricao)
    );
    suggestions.slice(0, 2).forEach((msg) => {
      setTimeout(() => toast(msg, { duration: 5000 }), 400);
    });

    return summary;
  },

  getUnconfirmedCount: () =>
    get().transactions.filter(
      (t) =>
        t.status_conciliacao === "pendente" &&
        (t.origem === "agente" || t.origem === "manual")
    ).length,
    }),
    {
      name: "podium-transactions-v2",
      partialize: (state) => ({
        transactions: state.transactions,
        bankAccounts: state.bankAccounts,
        creditCards: state.creditCards,
      }),
    }
  )
);

export function useTransactions() {
  return useTransactionsStore((s) => s.transactions);
}

export function useBankAccounts() {
  return useTransactionsStore((s) => s.bankAccounts);
}

export function useMonthTransactions(monthPrefix: string) {
  const transactions = useTransactions();
  return transactions.filter((t) => t.data.startsWith(monthPrefix));
}

export function prepareStaging(
  parsed: Parameters<typeof buildStagingLines>[0],
  existing: Transaction[]
) {
  return buildStagingLines(parsed, existing);
}
