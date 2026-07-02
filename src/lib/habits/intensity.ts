import type { Habit, HabitLog } from "@/lib/types";

export function getLogForDay(
  logs: HabitLog[],
  habitId: string,
  date: string
): HabitLog | undefined {
  return logs.find((l) => l.habit_id === habitId && l.data === date);
}

export function getIntensity(habit: Habit, log?: HabitLog): number {
  if (!log || log.valor <= 0) return 0;
  return log.valor / habit.meta_valor;
}

export function isAtMeta(habit: Habit, log?: HabitLog): boolean {
  return getIntensity(habit, log) >= 1;
}

export function getCellOpacity(intensity: number): number {
  if (intensity <= 0) return 0;
  return Math.min(1, Math.max(0.25, intensity));
}

export function getDayAverageIntensity(
  habits: Habit[],
  logs: HabitLog[],
  date: string
): number {
  const active = habits.filter((h) => h.ativo);
  if (active.length === 0) return 0;

  const sum = active.reduce((acc, habit) => {
    const log = getLogForDay(logs, habit.id, date);
    return acc + Math.min(getIntensity(habit, log), 1);
  }, 0);

  return sum / active.length;
}

export function getTodayProgressPercent(
  habits: Habit[],
  logs: HabitLog[],
  today: string
): number {
  return Math.round(getDayAverageIntensity(habits, logs, today) * 100);
}
