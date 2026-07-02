import type { ActivityEvent, ActivityEventType } from "@/lib/types";
import { useHabitsStore } from "@/lib/habits/habits-store";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import { useTasksStore } from "@/lib/tasks/tasks-store";
import { useGoalsStore } from "@/lib/goals/goals-store";
import { useDebtsStore } from "@/lib/debts/debts-store";
import { isAtMeta } from "@/lib/habits/intensity";

export function collectActivityEvents(days = 90): ActivityEvent[] {
  const events: ActivityEvent[] = [];
  const habits = useHabitsStore.getState().habits;
  const logs = useHabitsStore.getState().logs;
  const transactions = useTransactionsStore.getState().transactions;
  const tasks = useTasksStore.getState().tasks;
  const actionSteps = useGoalsStore.getState().actionSteps;
  const debts = useDebtsStore.getState().debts;

  const cutoff = new Date();
  cutoff.setDate(cutoff.getDate() - days);
  const cutoffStr = cutoff.toISOString().split("T")[0];

  habits.forEach((habit) => {
    logs.forEach((log) => {
      if (log.data < cutoffStr) return;
      if (isAtMeta(habit, log)) {
        events.push({
          id: `treino-${log.id}`,
          data: log.data,
          tipo: "treino",
          label: habit.nome,
        });
      }
    });
  });

  transactions.forEach((tx) => {
    if (tx.data < cutoffStr) return;
    events.push({
      id: `tx-${tx.id}`,
      data: tx.data,
      tipo: "transacao",
      label: tx.descricao,
    });
  });

  tasks.forEach((task) => {
    if (!task.concluida || task.data < cutoffStr) return;
    events.push({
      id: `task-${task.id}`,
      data: task.data,
      tipo: "tarefa",
      label: task.titulo,
    });
  });

  actionSteps.forEach((step) => {
    if (!step.concluido) return;
    events.push({
      id: `step-${step.id}`,
      data: new Date().toISOString().split("T")[0],
      tipo: "meta_step",
      label: step.descricao,
    });
  });

  debts.forEach((debt) => {
    if (debt.status === "quitada" && debt.meta_quitacao >= cutoffStr) {
      events.push({
        id: `debt-${debt.id}`,
        data: debt.meta_quitacao,
        tipo: "divida",
        label: `Quitou ${debt.credor_nome}`,
      });
    }
  });

  return events;
}

export function getDayPresenceMap(days = 90): Map<string, ActivityEventType[]> {
  const map = new Map<string, ActivityEventType[]>();
  const events = collectActivityEvents(days);

  events.forEach((ev) => {
    const existing = map.get(ev.data) ?? [];
    if (!existing.includes(ev.tipo)) {
      map.set(ev.data, [...existing, ev.tipo]);
    }
  });

  return map;
}

export function getEventsForDay(date: string): ActivityEvent[] {
  return collectActivityEvents().filter((e) => e.data === date);
}
