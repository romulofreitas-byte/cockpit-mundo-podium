"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Goal, GoalActionStep, MoodboardItem } from "@/lib/types";

function newId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

interface GoalsState {
  goals: Goal[];
  actionSteps: GoalActionStep[];
  moodboardItems: MoodboardItem[];
  addGoal: (goal: Omit<Goal, "id" | "ordem">) => string;
  updateGoal: (id: string, patch: Partial<Goal>) => void;
  removeGoal: (id: string) => void;
  addActionStep: (goalId: string, descricao: string) => void;
  toggleActionStep: (stepId: string) => void;
  addMoodboardItem: (item: Omit<MoodboardItem, "id">) => void;
  updateMoodboardItem: (id: string, patch: Partial<MoodboardItem>) => void;
  removeMoodboardItem: (id: string) => void;
  addContribution: (goalId: string, valor: number) => void;
  setGoals: (goals: Goal[]) => void;
  setActionSteps: (steps: GoalActionStep[]) => void;
}

export const useGoalsStore = create<GoalsState>()(
  persist(
    (set, get) => ({
      goals: [],
      actionSteps: [],
      moodboardItems: [],

      addGoal: (goal) => {
        const id = newId("g");
        const ordem = get().goals.length;
        set((s) => ({
          goals: [...s.goals, { ...goal, id, ordem }],
        }));
        return id;
      },

      updateGoal: (id, patch) =>
        set((s) => ({
          goals: s.goals.map((g) => (g.id === id ? { ...g, ...patch } : g)),
        })),

      removeGoal: (id) =>
        set((s) => ({
          goals: s.goals.filter((g) => g.id !== id),
          actionSteps: s.actionSteps.filter((st) => st.goal_id !== id),
        })),

      addActionStep: (goalId, descricao) =>
        set((s) => ({
          actionSteps: [
            ...s.actionSteps,
            {
              id: newId("s"),
              goal_id: goalId,
              descricao,
              concluido: false,
              ordem: s.actionSteps.filter((st) => st.goal_id === goalId).length,
            },
          ],
        })),

      toggleActionStep: (stepId) =>
        set((s) => ({
          actionSteps: s.actionSteps.map((st) =>
            st.id === stepId ? { ...st, concluido: !st.concluido } : st
          ),
        })),

      addMoodboardItem: (item) =>
        set((s) => ({
          moodboardItems: [
            ...s.moodboardItems,
            { ...item, id: newId("mb") },
          ],
        })),

      updateMoodboardItem: (id, patch) =>
        set((s) => ({
          moodboardItems: s.moodboardItems.map((m) =>
            m.id === id ? { ...m, ...patch } : m
          ),
        })),

      removeMoodboardItem: (id) =>
        set((s) => ({
          moodboardItems: s.moodboardItems.filter((m) => m.id !== id),
        })),

      addContribution: (goalId, valor) =>
        set((s) => ({
          goals: s.goals.map((g) =>
            g.id === goalId
              ? {
                  ...g,
                  valor_atual: Math.min(g.valor_atual + valor, g.valor_alvo),
                }
              : g
          ),
        })),

      setGoals: (goals) => set({ goals }),

      setActionSteps: (actionSteps) => set({ actionSteps }),
    }),
    { name: "podium-goals-v2" }
  )
);

export function useGoals() {
  return useGoalsStore((s) => s.goals);
}

export function useGoalById(id: string) {
  return useGoalsStore((s) => s.goals.find((g) => g.id === id));
}
