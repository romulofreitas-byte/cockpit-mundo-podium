"use client";

import { useMemo } from "react";
import { useTransactions } from "@/lib/finance/transactions-store";
import { getMesAtual } from "@/lib/mocks/transactions";

export function useMonthSaldo() {
  const transactions = useTransactions();
  const mesAtual = getMesAtual();

  return useMemo(() => {
    const monthTx = transactions.filter((t) => t.data.startsWith(mesAtual));
    const entradas = monthTx
      .filter((t) => t.tipo === "entrada")
      .reduce((s, t) => s + t.valor, 0);
    const saidas = monthTx
      .filter((t) => t.tipo === "saida")
      .reduce((s, t) => s + t.valor, 0);
    return entradas - saidas;
  }, [transactions, mesAtual]);
}
