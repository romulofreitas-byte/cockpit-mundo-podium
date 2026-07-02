import type { Habit, HabitLog } from "@/lib/types";
import { getIntensity, isAtMeta } from "@/lib/habits/intensity";

export function calculateStreak(
  habits: Habit[],
  logs: HabitLog[],
  habitId: string
): number {
  const habit = habits.find((h) => h.id === habitId);
  if (!habit) return 0;

  let streak = 0;
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  for (let i = 0; i < 365; i++) {
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    const expectedStr = expected.toISOString().split("T")[0];
    const log = logs.find(
      (l) => l.habit_id === habitId && l.data === expectedStr
    );

    if (isAtMeta(habit, log)) {
      streak++;
    } else if (i === 0) {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      const yLog = logs.find(
        (l) => l.habit_id === habitId && l.data === yesterdayStr
      );
      if (isAtMeta(habit, yLog)) {
        streak = 1;
        continue;
      }
      break;
    } else {
      break;
    }
  }

  return streak;
}

export function calculateMonthCompletion(
  habits: Habit[],
  logs: HabitLog[],
  habitId: string,
  year: number,
  month: number
): number {
  const habit = habits.find((h) => h.id === habitId);
  if (!habit) return 0;

  const daysInMonth = new Date(year, month, 0).getDate();
  let sum = 0;

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    const log = logs.find((l) => l.habit_id === habitId && l.data === dateStr);
    sum += Math.min(getIntensity(habit, log), 1);
  }

  return daysInMonth > 0 ? (sum / daysInMonth) * 100 : 0;
}

export function calculateDiasNaPista(habits: Habit[], logs: HabitLog[]): number {
  const active = habits.filter((h) => h.ativo);
  if (active.length === 0) return 0;

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  function dayHasMeta(dateStr: string): boolean {
    return active.some((habit) => {
      const log = logs.find(
        (l) => l.habit_id === habit.id && l.data === dateStr
      );
      return isAtMeta(habit, log);
    });
  }

  let streak = 0;

  for (let i = 0; i < 365; i++) {
    const expected = new Date(today);
    expected.setDate(expected.getDate() - i);
    const expectedStr = expected.toISOString().split("T")[0];

    if (dayHasMeta(expectedStr)) {
      streak++;
    } else if (i === 0) {
      const yesterday = new Date(today);
      yesterday.setDate(yesterday.getDate() - 1);
      const yesterdayStr = yesterday.toISOString().split("T")[0];
      if (dayHasMeta(yesterdayStr)) {
        streak = 1;
        continue;
      }
      break;
    } else {
      break;
    }
  }

  return streak;
}
