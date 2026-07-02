"use client";

import { useMemo } from "react";
import { TelemetryChart } from "@/components/podium/TelemetryChart";
import { useCockpitTreinoStats } from "@/components/podium/CockpitHabitsHero";
import { buildHeatmapData } from "@/lib/habits/heatmap";
import { calculateDiasNaPista } from "@/lib/habits/streak";
import { useActiveHabits, useHabitLogs } from "@/lib/habits/habits-store";
import { useTodayTasks } from "@/lib/tasks/tasks-store";

const WEEK_LABELS = ["seg", "ter", "qua", "qui", "sex", "sáb", "dom"];

export function CockpitMovimentosHero() {
  const { treinoHoje, treinoTotal, treinoPercent } = useCockpitTreinoStats();
  const habits = useActiveHabits();
  const logs = useHabitLogs();
  const diasNaPista = calculateDiasNaPista(habits, logs);

  const todayTasks = useTodayTasks();

  const tarefasHoje = todayTasks;
  const tarefasFeitas = tarefasHoje.filter((t) => t.concluida).length;
  const movimentosTotal = treinoTotal + tarefasHoje.length;
  const movimentosFeitos = treinoHoje + tarefasFeitas;
  const heroPercent =
    movimentosTotal > 0
      ? Math.round((movimentosFeitos / movimentosTotal) * 100)
      : 0;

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
        <div className="flex items-baseline gap-2">
          <span className="podium-hero text-gold">{heroPercent}</span>
          <span className="text-lg font-medium text-mute">%</span>
        </div>
        <p className="mt-4 max-w-md text-[13px] leading-relaxed text-mute">
          Você fechou{" "}
          <strong className="font-extrabold text-ink">
            {movimentosFeitos} de {movimentosTotal}
          </strong>{" "}
          movimentos na pista hoje.
        </p>
        <div className="mt-8 flex gap-10">
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-mute">
              Dias na pista
            </p>
            <p className="mt-1 text-3xl font-extrabold tabular-nums text-gold">
              {diasNaPista}
            </p>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-[0.12em] text-mute">
              Treino hoje
            </p>
            <p className="mt-1 text-3xl font-extrabold tabular-nums text-gold">
              {treinoPercent}
              <span className="ml-0.5 text-sm font-medium text-mute">%</span>
            </p>
          </div>
        </div>
      </div>
      <TelemetryChart data={telemetryData} />
    </section>
  );
}
