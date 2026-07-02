"use client";

import { useState } from "react";
import Link from "next/link";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import { suggestCategory } from "@/lib/finance/categorize";
import { useBankAccounts } from "@/lib/finance/transactions-store";
import type { TransactionType } from "@/lib/types";
import { cn } from "@/lib/utils";

export function FinanceQuickAdd() {
  const [open, setOpen] = useState(false);
  const [tipo, setTipo] = useState<TransactionType>("saida");
  const [valor, setValor] = useState("");
  const [descricao, setDescricao] = useState("");
  const [bancoId, setBancoId] = useState<string>("");
  const register = useTransactionsStore((s) => s.register);
  const banks = useBankAccounts();

  function reset() {
    setValor("");
    setDescricao("");
    setBancoId("");
    setTipo("saida");
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const n = parseFloat(valor.replace(",", "."));
    if (!n || !descricao.trim()) return;

    register({
      tipo,
      valor: n,
      descricao: descricao.trim(),
      categoria: suggestCategory(descricao),
      origem: "manual",
      banco_id: bancoId || null,
    });

    reset();
    setOpen(false);
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-24 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full text-xl font-extrabold text-[#231800] shadow-[0_8px_24px_rgba(244,183,30,0.35)] lg:bottom-8 lg:right-8"
        style={{
          background: "linear-gradient(180deg, #ffce4d, var(--gold-deep))",
        }}
        aria-label="Registrar movimento"
      >
        +
      </button>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="bottom" className="border-line bg-navy px-5 pb-8">
          <SheetHeader>
            <SheetTitle className="text-left text-ink">Registrar</SheetTitle>
          </SheetHeader>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div className="flex gap-2">
              {(["saida", "entrada"] as const).map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setTipo(t)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-[12px]",
                    tipo === t
                      ? "border-gold text-gold"
                      : "border-line text-mute"
                  )}
                >
                  {t === "saida" ? "Gasto" : "Entrada"}
                </button>
              ))}
            </div>

            <input
              value={valor}
              onChange={(e) => setValor(e.target.value)}
              placeholder="Valor (R$)"
              inputMode="decimal"
              className="podium-field w-full"
              required
            />
            <input
              value={descricao}
              onChange={(e) => setDescricao(e.target.value)}
              placeholder="Descrição"
              className="podium-field w-full"
              required
            />

            <select
              value={bancoId}
              onChange={(e) => setBancoId(e.target.value)}
              className="podium-field w-full"
            >
              <option value="">Conta (opcional)</option>
              {banks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nome}
                </option>
              ))}
            </select>

            <button type="submit" className="podium-cta w-full justify-center">
              <span className="podium-cta-dot" aria-hidden />
              Confirmar
            </button>

            <Link
              href="/financeiro/importar"
              onClick={() => setOpen(false)}
              className="block text-center text-[12px] text-gold"
            >
              Subir extrato
            </Link>
          </form>
        </SheetContent>
      </Sheet>
    </>
  );
}
