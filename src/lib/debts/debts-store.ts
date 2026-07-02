"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Debt, DebtStatus } from "@/lib/types";

function newId() {
  return `debt-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

interface DebtsState {
  debts: Debt[];
  addDebt: (debt: Omit<Debt, "id" | "valor_pago" | "parcelas_pagas" | "status">) => string;
  updateDebt: (id: string, patch: Partial<Debt>) => void;
  registerPayment: (id: string, valor: number) => void;
  setDebts: (debts: Debt[]) => void;
  removeDebt: (id: string) => void;
  getActiveDebts: () => Debt[];
  getOrganizedScore: () => number;
}

export const useDebtsStore = create<DebtsState>()(
  persist(
    (set, get) => ({
      debts: [],

      addDebt: (debt) => {
        const id = newId();
        set((s) => ({
          debts: [
            ...s.debts,
            {
              ...debt,
              id,
              valor_pago: 0,
              parcelas_pagas: 0,
              status: "ativa" as DebtStatus,
            },
          ],
        }));
        return id;
      },

      updateDebt: (id, patch) =>
        set((s) => ({
          debts: s.debts.map((d) => (d.id === id ? { ...d, ...patch } : d)),
        })),

      registerPayment: (id, valor) =>
        set((s) => ({
          debts: s.debts.map((d) => {
            if (d.id !== id) return d;
            const valor_pago = d.valor_pago + valor;
            const parcelas_pagas = Math.min(
              d.numero_parcelas,
              d.parcelas_pagas + 1
            );
            const quitada = valor_pago >= d.valor_total;
            return {
              ...d,
              valor_pago,
              parcelas_pagas,
              status: quitada ? ("quitada" as DebtStatus) : d.status,
            };
          }),
        })),

      setDebts: (debts) => set({ debts }),

      removeDebt: (id) =>
        set((s) => ({ debts: s.debts.filter((d) => d.id !== id) })),

      getActiveDebts: () =>
        get().debts.filter((d) => d.status !== "quitada"),

      getOrganizedScore: () => {
        const { debts } = get();
        if (debts.length === 0) return 100;
        const quitadas = debts.filter((d) => d.status === "quitada").length;
        return Math.round((quitadas / debts.length) * 100);
      },
    }),
    { name: "podium-debts-v2" }
  )
);

export function useDebts() {
  return useDebtsStore((s) => s.debts);
}
