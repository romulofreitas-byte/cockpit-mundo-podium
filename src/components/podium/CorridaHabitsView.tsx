"use client";

import { useMemo } from "react";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { TelemetryChart } from "@/components/podium/TelemetryChart";
import { UnifiedHeatmap } from "@/components/charts/UnifiedHeatmap";
import { buildDailyProgress } from "@/lib/habits/heatmap";
import { useActiveHabits, useHabitLogs } from "@/lib/habits/habits-store";

export function CorridaHabitsView() {
  const habits = useActiveHabits();
  const logs = useHabitLogs();
  const now = new Date();

  const corridaHabit = habits.find((h) =>
    h.nome.toLowerCase().includes("corr")
  );

  const dailyProgress = useMemo(
    () =>
      buildDailyProgress(
        corridaHabit ? [corridaHabit] : habits,
        logs,
        now.getFullYear(),
        now.getMonth() + 1
      ),
    [habits, corridaHabit, logs, now]
  );

  const currentDay = now.getDate();
  const telemetryData = dailyProgress.map((d) => ({
    value: d.percent,
    label: String(d.day),
    isPeak: d.day === currentDay,
  }));

  const corridaLogs = corridaHabit
    ? logs.filter((l) => l.habit_id === corridaHabit.id && l.valor > 0)
    : [];

  return (
    <div className="space-y-14">
      <header>
        <Eyebrow>Corrida · progresso</Eyebrow>
        <p className="mt-6 max-w-lg text-[13px] leading-relaxed text-mute">
          Telemetria do mês e heatmap unificado — treino, finanças, tarefas e metas numa pista só.
        </p>
        {corridaHabit && corridaLogs.length > 0 && (
          <p className="mt-3 text-[12px] text-gold">
            Último registro: {corridaLogs[corridaLogs.length - 1].valor}{" "}
            {corridaHabit.unidade} em{" "}
            {new Date(
              corridaLogs[corridaLogs.length - 1].data + "T12:00:00"
            ).toLocaleDateString("pt-BR")}
          </p>
        )}
      </header>

      <section className="space-y-6">
        <Eyebrow>Telemetria do mês{corridaHabit ? " · corrida" : ""}</Eyebrow>
        <TelemetryChart data={telemetryData} />
      </section>

      <section className="space-y-6">
        <Eyebrow>Heatmap unificado — 90 dias</Eyebrow>
        <p className="text-[12px] text-mute">
          Um dia na pista = qualquer registro. Toque numa célula para ver detalhes.
        </p>
        <UnifiedHeatmap days={90} />
      </section>
    </div>
  );
}
