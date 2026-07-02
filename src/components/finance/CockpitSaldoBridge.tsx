"use client";

import { CockpitStatsRow } from "@/components/podium/CockpitStatsRow";
import { useMonthSaldo } from "@/components/finance/useMonthSaldo";

export function CockpitSaldoBridge({ metasPercent }: { metasPercent: number }) {
  const saldo = useMonthSaldo();
  return <CockpitStatsRow saldo={saldo} metasPercent={metasPercent} />;
}
