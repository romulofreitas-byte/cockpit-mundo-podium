"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { StatsRow } from "@/components/podium/StatsRow";
import { CategoryBars } from "@/components/podium/CategoryBars";
import { TelemetryChart } from "@/components/podium/TelemetryChart";
import { FeedRow } from "@/components/podium/FeedRow";
import { FilterPill } from "@/components/podium/FilterPill";
import { EmptyState } from "@/components/podium/EmptyState";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { BankOriginBars } from "@/components/finance/BankOriginBars";
import { FinanceAccountsSection } from "@/components/finance/FinanceAccountsSection";
import {
  useBankAccounts,
  useTransactions,
  useTransactionsStore,
} from "@/lib/finance/transactions-store";
import { mockMonthlyEvolution, getMesAtual } from "@/lib/mocks/transactions";
import { formatCurrency } from "@/lib/utils/format";
import type { TransactionType } from "@/lib/types";
import { cn } from "@/lib/utils";

function conciliationLabel(origem: string, status: string) {
  if (status === "pendente" && (origem === "agente" || origem === "manual")) {
    return "não confirmado pelo banco";
  }
  if (status === "possivel_duplicata") return "possível duplicata";
  return origem;
}

export default function FinanceiroPage() {
  const transactions = useTransactions();
  const banks = useBankAccounts();
  const unconfirmed = useTransactionsStore((s) => s.getUnconfirmedCount());
  const mesAtual = getMesAtual();

  const [search, setSearch] = useState("");
  const [tipoFilter, setTipoFilter] = useState<"all" | TransactionType>("all");
  const [bankFilter, setBankFilter] = useState<string | null>(null);

  const monthTx = useMemo(
    () => transactions.filter((t) => t.data.startsWith(mesAtual)),
    [transactions, mesAtual]
  );

  const entradas = monthTx
    .filter((t) => t.tipo === "entrada")
    .reduce((s, t) => s + t.valor, 0);
  const saidas = monthTx
    .filter((t) => t.tipo === "saida")
    .reduce((s, t) => s + t.valor, 0);
  const saldo = entradas - saidas;
  const economizado = entradas > 0 ? ((entradas - saidas) / entradas) * 100 : 0;

  const bankBars = useMemo(() => {
    const byBank: Record<string, number> = {};
    monthTx
      .filter((t) => t.tipo === "saida")
      .forEach((t) => {
        const key = t.banco_id ?? "unassigned";
        byBank[key] = (byBank[key] || 0) + t.valor;
      });
    const total = Object.values(byBank).reduce((a, b) => a + b, 0);
    return Object.entries(byBank).map(([id, value]) => {
      const bank = banks.find((b) => b.id === id);
      return {
        id,
        name: bank?.nome ?? "Não atribuído",
        value,
        percent: total > 0 ? Math.round((value / total) * 100) : 0,
        color: bank?.cor ?? "#586A8C",
      };
    }).sort((a, b) => b.value - a.value);
  }, [monthTx, banks]);

  const topBank = bankBars[0];

  const categoryBars = useMemo(() => {
    const byCategory: Record<string, number> = {};
    monthTx
      .filter((t) => t.tipo === "saida")
      .forEach((t) => {
        byCategory[t.categoria] = (byCategory[t.categoria] || 0) + t.valor;
      });
    const total = Object.values(byCategory).reduce((a, b) => a + b, 0);
    return Object.entries(byCategory).map(([name, value]) => ({
      name,
      value,
      percent: total > 0 ? Math.round((value / total) * 100) : 0,
    }));
  }, [monthTx]);

  const telemetryData = mockMonthlyEvolution.map((m, i, arr) => ({
    value: m.entradas - m.saidas,
    label: m.mes.toLowerCase(),
    isPeak:
      m.entradas - m.saidas ===
      Math.max(...arr.map((x) => x.entradas - x.saidas)),
  }));

  const filtered = monthTx.filter((t) => {
    if (tipoFilter !== "all" && t.tipo !== tipoFilter) return false;
    if (bankFilter) {
      const key = t.banco_id ?? "unassigned";
      if (key !== bankFilter) return false;
    }
    if (search && !t.descricao.toLowerCase().includes(search.toLowerCase()))
      return false;
    return true;
  });

  if (transactions.length === 0) {
    return (
      <EmptyState
        message="Sua pista financeira tá limpa. Registra o primeiro movimento ou sobe teu extrato."
        ctaLabel="Falar com o Agente"
        ctaHref="/agente"
      />
    );
  }

  return (
    <div className="space-y-14">
      <header>
        <Eyebrow>Financeiro · mês atual</Eyebrow>
        <div className="mt-6 flex items-baseline gap-1">
          <span className="podium-hero text-green podium-hero-green">
            {formatCurrency(saldo)}
          </span>
        </div>
        {unconfirmed > 0 && (
          <p className="mt-3 text-[12px] text-gold">
            {unconfirmed} registro{unconfirmed > 1 ? "s" : ""} ainda não
            confirmado{unconfirmed > 1 ? "s" : ""} pelo banco.
          </p>
        )}
      </header>

      <div className="flex flex-wrap gap-3">
        <PodiumCta href="/agente">Falar com o Agente</PodiumCta>
        <PodiumCta href="/financeiro/importar">Subir extrato</PodiumCta>
      </div>

      <StatsRow
        items={[
          { label: "Entradas", value: formatCurrency(entradas), tone: "green" },
          { label: "Saídas", value: formatCurrency(saidas) },
          {
            label: "Economizado",
            value: `${Math.round(economizado)}%`,
            tone: "gold",
          },
        ]}
      />

      <section className="space-y-6">
        <Eyebrow>Origem por banco</Eyebrow>
        <p className="text-[13px] text-mute">
          Saídas do mês:{" "}
          <strong className="font-extrabold text-ink">
            {formatCurrency(saidas)}
          </strong>
          {topBank && topBank.percent > 0 && (
            <>
              {" "}
              — {topBank.percent}% saíram do {topBank.name}.
            </>
          )}
        </p>
        <BankOriginBars
          items={bankBars}
          activeId={bankFilter}
          onSelect={setBankFilter}
        />
      </section>

      <section className="space-y-6">
        <Eyebrow>Gastos por categoria</Eyebrow>
        <CategoryBars items={categoryBars} />
      </section>

      <section className="space-y-6">
        <Eyebrow>Evolução — 6 meses</Eyebrow>
        <TelemetryChart data={telemetryData} />
      </section>

      <FinanceAccountsSection />

      <section>
        <Eyebrow className="mb-4">Transações</Eyebrow>
        <div className="mb-6 flex flex-wrap gap-2">
          <FilterPill active={tipoFilter === "all"} onClick={() => setTipoFilter("all")}>
            Todas
          </FilterPill>
          <FilterPill
            active={tipoFilter === "entrada"}
            onClick={() => setTipoFilter("entrada")}
          >
            Entradas
          </FilterPill>
          <FilterPill
            active={tipoFilter === "saida"}
            onClick={() => setTipoFilter("saida")}
          >
            Saídas
          </FilterPill>
          {bankFilter && (
            <FilterPill active onClick={() => setBankFilter(null)}>
              Limpar filtro banco
            </FilterPill>
          )}
        </div>
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Buscar…"
          className="podium-field mb-2 max-w-sm"
        />
        <div>
          {filtered.map((t) => {
            const bank = banks.find((b) => b.id === t.banco_id);
            return (
              <FeedRow
                key={t.id}
                title={t.descricao}
                meta={`${t.categoria} · ${conciliationLabel(t.origem, t.status_conciliacao)}${bank ? ` · ${bank.nome}` : ""} · ${new Date(t.data + "T12:00:00").toLocaleDateString("pt-BR")}`}
                trailing={
                  <span
                    className={cn(
                      "shrink-0 text-[13px] font-extrabold tabular-nums",
                      t.tipo === "entrada" ? "text-green" : "text-red"
                    )}
                  >
                    {t.tipo === "entrada" ? "+" : "−"}
                    {formatCurrency(t.valor)}
                  </span>
                }
              />
            );
          })}
        </div>
      </section>
    </div>
  );
}
