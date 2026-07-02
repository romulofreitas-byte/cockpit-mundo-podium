import type { Habit, HabitLog } from "@/lib/types";
import { getDayAverageIntensity, getIntensity, isAtMeta } from "@/lib/habits/intensity";

export interface HeatmapDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  intensity: number;
}

function intensityToLevel(intensity: number): 0 | 1 | 2 | 3 | 4 {
  if (intensity <= 0) return 0;
  if (intensity < 0.25) return 1;
  if (intensity < 0.5) return 2;
  if (intensity < 0.8) return 3;
  return 4;
}

export function buildHeatmapData(
  habits: Habit[],
  logs: HabitLog[],
  days = 90
): HeatmapDay[] {
  const result: HeatmapDay[] = [];
  const today = new Date();
  const active = habits.filter((h) => h.ativo);

  for (let i = days - 1; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    const intensity = getDayAverageIntensity(habits, logs, dateStr);
    const count = active.filter((h) =>
      isAtMeta(h, logs.find((l) => l.habit_id === h.id && l.data === dateStr))
    ).length;

    result.push({
      date: dateStr,
      count,
      level: intensityToLevel(intensity),
      intensity,
    });
  }

  return result;
}

export function buildDailyProgress(
  habits: Habit[],
  logs: HabitLog[],
  year: number,
  month: number
): { day: number; percent: number }[] {
  const daysInMonth = new Date(year, month, 0).getDate();
  const data: { day: number; percent: number }[] = [];

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const intensity = getDayAverageIntensity(habits, logs, dateStr);
    data.push({ day, percent: Math.round(intensity * 100) });
  }

  return data;
}

export function buildAggregatedDayIntensity(
  habits: Habit[],
  logs: HabitLog[],
  year: number,
  month: number
): number {
  const daysInMonth = new Date(year, month, 0).getDate();
  let sum = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    sum += getDayAverageIntensity(habits, logs, dateStr);
  }

  return daysInMonth > 0 ? sum / daysInMonth : 0;
}

export function getHabitDayIntensity(
  habit: Habit,
  logs: HabitLog[],
  date: string
): number {
  const log = logs.find((l) => l.habit_id === habit.id && l.data === date);
  return getIntensity(habit, log);
}
