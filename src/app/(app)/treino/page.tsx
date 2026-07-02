"use client";

import { useMemo, useState } from "react";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { HabitConsistencyGrid } from "@/components/podium/HabitConsistencyGrid";
import { HobbyCard } from "@/components/treino/HobbyCard";
import { getTodayProgressPercent } from "@/lib/habits/intensity";
import { useActiveHabits, useHabitLogs, useHabitsStore } from "@/lib/habits/habits-store";
import { hobbyTemplates } from "@/lib/mocks/hobbies";

export default function TreinoPage() {
  const today = new Date().toISOString().split("T")[0];
  const now = new Date();
  const habits = useActiveHabits();
  const logs = useHabitLogs();
  const addHobby = useHabitsStore((s) => s.addHobby);
  const [showAdd, setShowAdd] = useState(false);

  const percent = getTodayProgressPercent(habits, logs, today);

  const monthLabel = useMemo(
    () => now.toLocaleDateString("pt-BR", { month: "long", year: "numeric" }),
    [now]
  );

  const availableHobbies = hobbyTemplates.filter(
    (h) => !habits.some((hab) => hab.id === `h-${h.id}`)
  );

  return (
    <div className="space-y-14">
      <header>
        <Eyebrow>Treino · hobbies</Eyebrow>
        <div className="mt-6 flex items-baseline gap-2">
          <span className="podium-hero text-gold">{percent}</span>
          <span className="text-lg font-medium text-mute">%</span>
        </div>
        <p className="mt-4 text-[13px] text-mute">
          Registre nos cards — o grid do mês é só leitura.
        </p>
      </header>

      <section className="space-y-4">
        <Eyebrow>Seus cards</Eyebrow>
        {habits.map((habit) => (
          <HobbyCard
            key={habit.id}
            habit={habit}
            logs={logs}
            allHabits={habits}
            today={today}
          />
        ))}
        {habits.length === 0 && (
          <p className="text-[13px] text-mute">
            Nenhum hobby selecionado — adicione abaixo ou refaça o onboarding.
          </p>
        )}
        {showAdd ? (
          <div className="flex flex-wrap gap-2 border border-line p-4">
            {availableHobbies.map((h) => (
              <button
                key={h.id}
                type="button"
                onClick={() => {
                  addHobby(h.id);
                  setShowAdd(false);
                }}
                className="rounded-full border border-line px-3 py-1.5 text-[11px] text-mute hover:border-gold hover:text-gold"
              >
                {h.nome}
              </button>
            ))}
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowAdd(true)}
            className="text-[12px] text-gold"
          >
            + Adicionar hobby
          </button>
        )}
      </section>

      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <Eyebrow>Grid do mês · leitura</Eyebrow>
          <span className="text-[10px] capitalize text-mute">{monthLabel}</span>
        </div>
        <HabitConsistencyGrid
          year={now.getFullYear()}
          month={now.getMonth() + 1}
          readOnly
        />
      </section>
    </div>
  );
}
