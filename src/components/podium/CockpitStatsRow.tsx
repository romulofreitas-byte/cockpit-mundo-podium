"use client";

import { StatsRow } from "@/components/podium/StatsRow";
import { useCockpitTreinoStats } from "@/components/podium/CockpitHabitsHero";
import { formatCurrency } from "@/lib/utils/format";

export function CockpitStatsRow({
  saldo,
  metasPercent,
}: {
  saldo: number;
  metasPercent: number;
}) {
  const { treinoHoje, treinoTotal, treinoPercent } = useCockpitTreinoStats();

  return (
    <StatsRow
      items={[
        {
          label: "Saldo do mês",
          value: formatCurrency(saldo),
          meta: saldo >= 0 ? "na pista" : "atenção na curva",
          tone: "green",
        },
        {
          label: "Treino",
          value: `${treinoPercent}%`,
          meta: `${treinoHoje}/${treinoTotal} na meta`,
          tone: "gold",
        },
        {
          label: "Metas",
          value: `${metasPercent}%`,
          meta: "chegada ao pódium",
        },
      ]}
    />
  );
}
