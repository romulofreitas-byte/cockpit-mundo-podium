"use client";

import { useMemo } from "react";
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Task } from "@/lib/types";

function newId() {
  return `t-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

interface TasksState {
  tasks: Task[];
  addTask: (input: {
    titulo: string;
    prioridade?: 1 | 2 | 3;
    data?: string;
  }) => string;
  toggleTask: (id: string) => void;
  removeTask: (id: string) => void;
  setTasks: (tasks: Task[]) => void;
  getTodayTasks: () => Task[];
}

export const useTasksStore = create<TasksState>()(
  persist(
    (set, get) => ({
      tasks: [],

      addTask: (input) => {
        const id = newId();
        const today = new Date().toISOString().split("T")[0];
        const task: Task = {
          id,
          titulo: input.titulo,
          concluida: false,
          prioridade: input.prioridade ?? 2,
          data: input.data ?? today,
        };
        set((s) => ({ tasks: [task, ...s.tasks] }));
        return id;
      },

      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, concluida: !t.concluida } : t
          ),
        })),

      removeTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      setTasks: (tasks) => set({ tasks }),

      getTodayTasks: () => {
        const today = new Date().toISOString().split("T")[0];
        return get().tasks.filter((t) => t.data === today);
      },
    }),
    { name: "podium-tasks-v2" }
  )
);

export function useTasks() {
  return useTasksStore((s) => s.tasks);
}

export function useTodayTasks() {
  const tasks = useTasksStore((s) => s.tasks);
  return useMemo(() => {
    const today = new Date().toISOString().split("T")[0];
    return tasks.filter((t) => t.data === today);
  }, [tasks]);
}
