"use client";

import { useMemo, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { HabitCellStepper } from "@/components/podium/HabitCellStepper";
import { getHabitDayIntensity } from "@/lib/habits/heatmap";
import { getCellOpacity } from "@/lib/habits/intensity";
import { calculateStreak } from "@/lib/habits/streak";
import { useActiveHabits, useHabitLogs, useHabitsStore } from "@/lib/habits/habits-store";
import type { Habit } from "@/lib/types";

interface HabitConsistencyGridProps {
  year: number;
  month: number;
  readOnly?: boolean;
}

interface OpenCell {
  habitId: string;
  day: number;
}

export function HabitConsistencyGrid({ year, month, readOnly = false }: HabitConsistencyGridProps) {
  const habits = useActiveHabits();
  const logs = useHabitLogs();
  const setLogValor = useHabitsStore((s) => s.setLogValor);

  const daysInMonth = new Date(year, month, 0).getDate();
  const today = new Date();
  const todayStr = today.toISOString().split("T")[0];
  const isCurrentMonth =
    today.getFullYear() === year && today.getMonth() + 1 === month;
  const todayDay = isCurrentMonth ? today.getDate() : -1;

  const [openCell, setOpenCell] = useState<OpenCell | null>(null);
  const [pulseKey, setPulseKey] = useState<string | null>(null);
  const cellRefs = useRef<Map<string, HTMLButtonElement>>(new Map());

  const dayNumbers = useMemo(
    () => Array.from({ length: daysInMonth }, (_, i) => i + 1),
    [daysInMonth]
  );

  function dateForDay(day: number) {
    return `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  }

  function isFutureDay(day: number) {
    if (!isCurrentMonth) return false;
    return day > todayDay;
  }

  function getValor(habitId: string, date: string) {
    return logs.find((l) => l.habit_id === habitId && l.data === date)?.valor ?? 0;
  }

  function markFullMeta(habit: Habit, day: number) {
    const date = dateForDay(day);
    setLogValor(habit.id, date, habit.meta_valor);
    triggerPulse(habit.id, day);
  }

  function triggerPulse(habitId: string, day: number) {
    const key = `${habitId}-${day}`;
    setPulseKey(key);
    setTimeout(() => setPulseKey(null), 300);
  }

  function handleCellTap(habit: Habit, day: number) {
    if (readOnly || isFutureDay(day)) return;

    if (habit.meta_valor === 1) {
      const date = dateForDay(day);
      const current = getValor(habit.id, date);
      setLogValor(habit.id, date, current >= habit.meta_valor ? 0 : habit.meta_valor);
      triggerPulse(habit.id, day);
      return;
    }

    setOpenCell({ habitId: habit.id, day });
  }

  function handleLongPress(habit: Habit, day: number) {
    if (readOnly || isFutureDay(day)) return;
    markFullMeta(habit, day);
    setOpenCell(null);
  }

  if (habits.length === 0) {
    return (
      <div className="rounded-lg border border-line bg-white/[0.02] px-5 py-10 text-center">
        <p className="text-[13px] text-mute">
          Sem hábito na pista ainda. Cria o primeiro movimento.
        </p>
      </div>
    );
  }

  return (
    <div className="relative -mx-5 overflow-x-auto px-5 lg:mx-0 lg:px-0">
      <div className="inline-block min-w-full">
        <div
          className="grid gap-px"
          style={{
            gridTemplateColumns: `minmax(120px, 140px) repeat(${daysInMonth}, minmax(22px, 1fr))`,
          }}
        >
          <div className="sticky left-0 z-10 bg-navy" />
          {dayNumbers.map((day) => (
            <div
              key={`head-${day}`}
              className={cn(
                "pb-1 text-center text-[9px] tabular-nums text-mute",
                day === todayDay && "font-extrabold text-gold"
              )}
            >
              {day}
            </div>
          ))}

          {habits.map((habit) => {
            const streak = calculateStreak(habits, logs, habit.id);
            return (
              <HabitRow
                key={habit.id}
                habit={habit}
                dayNumbers={dayNumbers}
                todayDay={todayDay}
                logs={logs}
                streak={streak}
                pulseKey={pulseKey}
                openCell={openCell}
                cellRefs={cellRefs}
                isFutureDay={isFutureDay}
                dateForDay={dateForDay}
                getValor={getValor}
                onCellTap={handleCellTap}
                onLongPress={handleLongPress}
                readOnly={readOnly}
                onConfirm={(day, valor) => {
                  setLogValor(habit.id, dateForDay(day), valor);
                  triggerPulse(habit.id, day);
                  setOpenCell(null);
                }}
                onCloseStepper={() => setOpenCell(null)}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
}

function HabitRow({
  habit,
  dayNumbers,
  todayDay,
  logs,
  streak,
  pulseKey,
  openCell,
  cellRefs,
  isFutureDay,
  dateForDay,
  getValor,
  onCellTap,
  onLongPress,
  onConfirm,
  onCloseStepper,
  readOnly = false,
}: {
  habit: Habit;
  dayNumbers: number[];
  todayDay: number;
  logs: ReturnType<typeof useHabitsStore.getState>["logs"];
  streak: number;
  pulseKey: string | null;
  openCell: OpenCell | null;
  cellRefs: React.MutableRefObject<Map<string, HTMLButtonElement>>;
  isFutureDay: (day: number) => boolean;
  dateForDay: (day: number) => string;
  getValor: (habitId: string, date: string) => number;
  onCellTap: (habit: Habit, day: number) => void;
  onLongPress: (habit: Habit, day: number) => void;
  onConfirm: (day: number, valor: number) => void;
  onCloseStepper: () => void;
  readOnly?: boolean;
}) {
  const longPressTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  function startLongPress(day: number) {
    longPressTimer.current = setTimeout(() => {
      onLongPress(habit, day);
    }, 450);
  }

  function cancelLongPress() {
    if (longPressTimer.current) {
      clearTimeout(longPressTimer.current);
      longPressTimer.current = null;
    }
  }

  return (
    <>
      <div className="sticky left-0 z-10 flex items-center justify-between gap-2 border-t border-line bg-navy py-3 pr-2">
        <div className="min-w-0">
          <p className="truncate text-[12.5px] text-ink">{habit.nome}</p>
          <p className="text-[10px] text-mute">
            meta {habit.meta_valor} {habit.unidade}
          </p>
        </div>
        {streak > 0 && (
          <span className="shrink-0 text-[11px] font-extrabold tabular-nums text-gold">
            {streak}
            <span className="ml-0.5 text-[9px] font-medium text-gold/70">—</span>
          </span>
        )}
      </div>

      {dayNumbers.map((day) => {
        const date = dateForDay(day);
        const intensity = getHabitDayIntensity(habit, logs, date);
        const opacity = getCellOpacity(intensity);
        const future = isFutureDay(day);
        const isToday = day === todayDay;
        const key = `${habit.id}-${day}`;
        const isOpen =
          openCell?.habitId === habit.id && openCell?.day === day;
        const exceeded = intensity > 1;

        const refObj = { current: cellRefs.current.get(key) ?? null };

        return (
          <div key={key} className="relative border-t border-line py-1">
            {readOnly ? (
              <div
                title={`${habit.nome} · dia ${day}`}
                className={cn(
                  "relative aspect-square w-full rounded-[3px]",
                  intensity <= 0 ? "bg-white/[0.05]" : "bg-gold",
                  isToday && "ring-1 ring-gold ring-offset-1 ring-offset-navy",
                  future && "opacity-30"
                )}
                style={intensity > 0 ? { opacity } : undefined}
              />
            ) : (
              <>
            <button
              ref={(el) => {
                if (el) cellRefs.current.set(key, el);
                else cellRefs.current.delete(key);
              }}
              type="button"
              disabled={future}
              title={`${habit.nome} · dia ${day}`}
              onClick={() => onCellTap(habit, day)}
              onPointerDown={() => !future && startLongPress(day)}
              onPointerUp={cancelLongPress}
              onPointerLeave={cancelLongPress}
              className={cn(
                "relative aspect-square w-full rounded-[3px] transition-transform duration-150",
                intensity <= 0 ? "bg-white/[0.05]" : "bg-gold",
                pulseKey === key && "scale-125",
                isToday && "ring-1 ring-gold ring-offset-1 ring-offset-navy",
                future && "cursor-not-allowed opacity-30"
              )}
              style={intensity > 0 ? { opacity } : undefined}
            >
              {exceeded && (
                <span className="absolute inset-[2px] rounded-[2px] ring-1 ring-gold/80 ring-inset" />
              )}
            </button>

            <HabitCellStepper
              habit={habit}
              valor={getValor(habit.id, date)}
              open={isOpen}
              onClose={onCloseStepper}
              onConfirm={(valor) => onConfirm(day, valor)}
              anchorRef={refObj}
            />
              </>
            )}
          </div>
        );
      })}
    </>
  );
}
