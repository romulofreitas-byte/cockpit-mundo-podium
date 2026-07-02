"use client";

import { useMemo } from "react";
import { TelemetryChart } from "@/components/podium/TelemetryChart";
import { buildHeatmapData } from "@/lib/habits/heatmap";
import { getTodayProgressPercent } from "@/lib/habits/intensity";
import { calculateDiasNaPista } from "@/lib/habits/streak";
import { useActiveHabits, useHabitLogs } from "@/lib/habits/habits-store";

const WEEK_LABELS = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];

export function CockpitHabitsHero() {
  const habits = useActiveHabits();
  const logs = useHabitLogs();
  const today = new Date().toISOString().split("T")[0];

  const treinoPercent = getTodayProgressPercent(habits, logs, today);
  const diasNaPista = calculateDiasNaPista(habits, logs);

  const heatmap = useMemo(
    () => buildHeatmapData(habits, logs, 7),
    [habits, logs]
  );

  const peakIdx = heatmap.reduce(
    (best, d, i) => (d.intensity > heatmap[best].intensity ? i : best),
    0
  );

  const telemetryData = heatmap.map((d, i) => ({
    value: Math.round(d.intensity * 100),
    label: WEEK_LABELS[i],
    isPeak: i === peakIdx,
  }));

  return (
    <section className="grid gap-12 lg:grid-cols-2 lg:items-end">
      <div>
        <div className="flex items-baseline gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-mute">
              Dias na pista
            </p>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="podium-hero text-gold">{diasNaPista}</span>
            </div>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-mute">
              Treino hoje
            </p>
            <div className="mt-2 flex items-baseline gap-1">
              <span className="text-4xl font-extrabold tabular-nums text-gold">
                {treinoPercent}
              </span>
              <span className="text-sm font-medium text-mute">%</span>
            </div>
          </div>
        </div>
        <p className="mt-4 max-w-md text-[13px] leading-relaxed text-mute">
          Marca no Treino e a telemetria reage na hora — constância é vitória
          diária.
        </p>
      </div>
      <TelemetryChart data={telemetryData} />
    </section>
  );
}

export function useCockpitTreinoStats() {
  const habits = useActiveHabits();
  const logs = useHabitLogs();
  const today = new Date().toISOString().split("T")[0];
  const treinoPercent = getTodayProgressPercent(habits, logs, today);
  const atMeta = habits.filter((h) => {
    const log = logs.find((l) => l.habit_id === h.id && l.data === today);
    return log && log.valor / h.meta_valor >= 1;
  }).length;

  return {
    treinoHoje: atMeta,
    treinoTotal: habits.length,
    treinoPercent,
  };
}
