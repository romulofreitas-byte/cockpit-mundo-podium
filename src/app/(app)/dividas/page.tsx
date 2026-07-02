"use client";

import { useState } from "react";
import { toast } from "sonner";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { RadialGauge } from "@/components/podium/RadialGauge";
import { CurrencyInput } from "@/components/podium/CurrencyInput";
import {
  DebtFormFields,
  emptyDebtDraft,
} from "@/components/onboarding/DebtFormFields";
import { useDebtsStore, useDebts } from "@/lib/debts/debts-store";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import type { DebtTipo } from "@/lib/types";

const ESTRATEGIAS: Record<DebtTipo, string> = {
  bancaria:
    "Evite rotativo. Negocie com o banco — rating bancário importa pra taxas futuras.",
  cartao:
    "Pare de usar o cartão até quitar. Pague mais que o mínimo sempre que puder.",
  pessoal:
    "Encare o credor. Dez reais de parcela simbólica é melhor que sumir.",
};

const TIPO_LABEL: Record<DebtTipo, string> = {
  bancaria: "Bancária",
  cartao: "Cartão",
  pessoal: "Pessoal",
};

export default function DividasPage() {
  const debts = useDebts();
  const score = useDebtsStore((s) => s.getOrganizedScore());
  const addDebt = useDebtsStore((s) => s.addDebt);
  const removeDebt = useDebtsStore((s) => s.removeDebt);
  const registerPayment = useDebtsStore((s) => s.registerPayment);
  const registerTx = useTransactionsStore((s) => s.register);

  const [showForm, setShowForm] = useState(false);
  const [draft, setDraft] = useState(emptyDebtDraft);
  const [payingId, setPayingId] = useState<string | null>(null);
  const [payAmount, setPayAmount] = useState(0);

  const activeDebts = debts.filter((d) => d.status !== "quitada");
  const totalRestante = activeDebts.reduce(
    (s, d) => s + (d.valor_total - d.valor_pago),
    0
  );

  function handleSave() {
    if (!draft.credor_nome.trim()) {
      toast.error("Informe o credor");
      return;
    }
    if (draft.valor_total <= 0) {
      toast.error("Informe o valor total");
      return;
    }
    addDebt({
      ...draft,
      meta_quitacao:
        draft.meta_quitacao ||
        new Date(Date.now() + 365 * 86400000).toISOString().split("T")[0],
    });
    setDraft(emptyDebtDraft());
    setShowForm(false);
    toast.success("Dívida cadastrada");
  }

  function handlePayment(debtId: string) {
    const debt = debts.find((d) => d.id === debtId);
    if (!debt) return;
    const restante = debt.valor_total - debt.valor_pago;
    const valor = payAmount > 0 ? payAmount : debt.valor_parcela || restante * 0.1;
    if (valor <= 0 || valor > restante) {
      toast.error("Valor de pagamento inválido");
      return;
    }
    registerPayment(debtId, valor);
    registerTx({
      tipo: "saida",
      valor,
      categoria: "Dívida",
      descricao: `Pagamento — ${debt.credor_nome}`,
    });
    setPayingId(null);
    setPayAmount(0);
    toast.success("Pagamento registrado — refletiu em Finanças");
  }

  return (
    <div className="space-y-14">
      <header>
        <Eyebrow>Dívidas · organize a casa</Eyebrow>
        <h1 className="podium-greeting mt-3 text-ink">Encare o número.</h1>
        <p className="mt-2 text-[13px] text-mute">
          Ele não cresce se você não olhar. Plano de saída, sem julgamento.
        </p>
      </header>

      <div className="flex items-center gap-6 border border-line px-6 py-5">
        <RadialGauge percent={score} size="sm" />
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
            Casa organizada
          </p>
          <p className="mt-1 text-[14px] font-extrabold text-ink">{score}%</p>
          <p className="text-[12px] text-mute">
            {activeDebts.length} dívida(s) · restante {formatCurrency(totalRestante)}
          </p>
        </div>
      </div>

      <section className="space-y-0">
        {debts.map((debt) => {
          const pct =
            debt.valor_total > 0
              ? (debt.valor_pago / debt.valor_total) * 100
              : 0;
          const restante = debt.valor_total - debt.valor_pago;
          const defaultPay = debt.valor_parcela || restante * 0.1;

          return (
            <article
              key={debt.id}
              className="border-t border-line py-8 first:border-t-0 first:pt-0"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
                    {TIPO_LABEL[debt.tipo]} · {debt.status}
                  </p>
                  <h2 className="text-[15px] font-extrabold text-ink">
                    {debt.credor_nome}
                  </h2>
                  <p className="mt-1 text-[13px] text-mute">
                    {formatCurrency(debt.valor_pago)} de{" "}
                    {formatCurrency(debt.valor_total)} · restam{" "}
                    {formatCurrency(restante)}
                  </p>
                  <p className="mt-2 text-[12px] text-mute">
                    Meta quitação: {formatDate(debt.meta_quitacao)}
                    {debt.valor_parcela > 0 && (
                      <> · parcela {formatCurrency(debt.valor_parcela)}</>
                    )}
                  </p>
                </div>
                <RadialGauge percent={pct} size="sm" />
              </div>
              <p className="mt-4 text-[12px] text-mute">{ESTRATEGIAS[debt.tipo]}</p>

              {debt.status !== "quitada" && (
                <div className="mt-4">
                  {payingId === debt.id ? (
                    <div className="flex flex-wrap items-end gap-3">
                      <div className="min-w-[180px]">
                        <CurrencyInput
                          label="Valor do pagamento"
                          value={payAmount || defaultPay}
                          onChange={setPayAmount}
                          stepSize={50}
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => handlePayment(debt.id)}
                        className="text-[12px] text-gold"
                      >
                        Confirmar
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPayingId(null);
                          setPayAmount(0);
                        }}
                        className="text-[12px] text-mute"
                      >
                        Cancelar
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setPayingId(debt.id);
                        setPayAmount(defaultPay);
                      }}
                      className="text-[12px] text-gold"
                    >
                      Registrar pagamento
                    </button>
                  )}
                </div>
              )}

              <button
                type="button"
                onClick={() => {
                  if (confirm(`Remover dívida "${debt.credor_nome}"?`)) {
                    removeDebt(debt.id);
                    toast.success("Dívida removida");
                  }
                }}
                className="mt-3 text-[11px] text-mute hover:text-red"
              >
                Excluir
              </button>
            </article>
          );
        })}
        {debts.length === 0 && (
          <p className="text-[13px] text-mute">
            Nenhuma dívida mapeada. Casa limpa na pista.
          </p>
        )}
      </section>

      {showForm ? (
        <div className="space-y-4 border border-line p-5">
          <DebtFormFields draft={draft} onChange={setDraft} />
          <div className="flex gap-4">
            <button type="button" onClick={handleSave} className="text-[12px] text-gold">
              Salvar
            </button>
            <button
              type="button"
              onClick={() => {
                setShowForm(false);
                setDraft(emptyDebtDraft());
              }}
              className="text-[12px] text-mute"
            >
              Cancelar
            </button>
          </div>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setShowForm(true)}
          className="text-[12px] text-gold"
        >
          + Cadastrar dívida
        </button>
      )}
    </div>
  );
}
