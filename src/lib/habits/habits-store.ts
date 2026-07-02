"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import { toast } from "sonner";
import { hobbyToHabit, hobbyTemplates } from "@/lib/mocks/hobbies";
import { isAtMeta } from "@/lib/habits/intensity";
import type { Habit, HabitLog } from "@/lib/types";

interface HabitsState {
  habits: Habit[];
  logs: HabitLog[];
  pendingKeys: Set<string>;
  setLogValor: (
    habitId: string,
    date: string,
    valor: number,
    detalhes?: Record<string, unknown> | null
  ) => void;
  setHabitsFromHobbyIds: (hobbyIds: string[]) => void;
  addHobby: (hobbyId: string) => void;
}

function logKey(habitId: string, date: string) {
  return `${habitId}:${date}`;
}

async function persistLog(habitId: string, date: string, valor: number) {
  await new Promise((resolve) => setTimeout(resolve, 120));
  if (Math.random() < 0.02) {
    throw new Error("Falha ao salvar");
  }
  return { habitId, date, valor };
}

export const useHabitsStore = create<HabitsState>()(
  persist(
    (set, get) => ({
      habits: [],
      logs: [],
      pendingKeys: new Set(),

      setLogValor: (habitId, date, valor, detalhes = null) => {
        const { habits, logs, pendingKeys } = get();
        const habit = habits.find((h) => h.id === habitId);
        if (!habit) return;

        const key = logKey(habitId, date);
        const previous = logs.find(
          (l) => l.habit_id === habitId && l.data === date
        );
        const previousValor = previous?.valor ?? 0;

        const nextLog: HabitLog = {
          id: previous?.id ?? `${habitId}-${date}`,
          habit_id: habitId,
          data: date,
          valor: Math.max(0, valor),
          detalhes,
        };

        const nextPending = new Set(pendingKeys);
        nextPending.add(key);

        set({
          logs: previous
            ? logs.map((l) =>
                l.habit_id === habitId && l.data === date ? nextLog : l
              )
            : [...logs, nextLog],
          pendingKeys: nextPending,
        });

        if (isAtMeta(habit, nextLog) && !isAtMeta(habit, previous)) {
          toast("Na meta.", { duration: 1800 });
        }

        persistLog(habitId, date, nextLog.valor)
          .then(() => {
            const current = get();
            const updated = new Set(current.pendingKeys);
            updated.delete(key);
            set({ pendingKeys: updated });
          })
          .catch(() => {
            const current = get();
            const updated = new Set(current.pendingKeys);
            updated.delete(key);

            set({
              logs: previous
                ? current.logs.map((l) =>
                    l.habit_id === habitId && l.data === date
                      ? { ...l, valor: previousValor }
                      : l
                  )
                : current.logs.filter(
                    (l) => !(l.habit_id === habitId && l.data === date)
                  ),
              pendingKeys: updated,
            });

            toast.error("Não salvou. Tenta de novo.");
          });
      },

      setHabitsFromHobbyIds: (hobbyIds) => {
        const habits = hobbyIds
          .map((id, i) => {
            const template = hobbyTemplates.find((h) => h.id === id);
            return template ? hobbyToHabit(template, i) : null;
          })
          .filter(Boolean) as Habit[];
        if (habits.length > 0) set({ habits });
      },

      addHobby: (hobbyId) => {
        const template = hobbyTemplates.find((h) => h.id === hobbyId);
        if (!template) return;
        const { habits } = get();
        if (habits.some((h) => h.id === `h-${hobbyId}`)) return;
        set({ habits: [...habits, hobbyToHabit(template, habits.length)] });
      },
    }),
    {
      name: "podium-habits-v2",
      partialize: (state) => ({
        habits: state.habits,
        logs: state.logs,
      }),
    }
  )
);

export function useActiveHabits() {
  const habits = useHabitsStore((s) => s.habits);
  return habits.filter((h) => h.ativo);
}

export function useHabitLogs() {
  return useHabitsStore((s) => s.logs);
}
