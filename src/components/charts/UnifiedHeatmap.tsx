"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import {
  collectActivityEvents,
  getEventsForDay,
} from "@/lib/activity/activity-events";

interface UnifiedHeatmapProps {
  days?: number;
  className?: string;
}

export function UnifiedHeatmap({ days = 90, className }: UnifiedHeatmapProps) {
  const [selectedDay, setSelectedDay] = useState<string | null>(null);

  const cells = useMemo(() => {
    const events = collectActivityEvents(days);
    const byDate = new Map<string, number>();
    events.forEach((e) => {
      byDate.set(e.data, (byDate.get(e.data) ?? 0) + 1);
    });

    const result: { date: string; count: number }[] = [];
    const today = new Date();
    for (let i = days - 1; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(d.getDate() - i);
      const dateStr = d.toISOString().split("T")[0];
      result.push({ date: dateStr, count: byDate.get(dateStr) ?? 0 });
    }
    return result;
  }, [days]);

  const maxCount = Math.max(...cells.map((c) => c.count), 1);
  const dayEvents = selectedDay ? getEventsForDay(selectedDay) : [];

  return (
    <div className={className}>
      <div className="flex flex-wrap gap-[3px]">
        {cells.map((cell) => {
          const intensity = cell.count / maxCount;
          const isSelected = selectedDay === cell.date;
          return (
            <button
              key={cell.date}
              type="button"
              title={cell.date}
              onClick={() =>
                setSelectedDay(isSelected ? null : cell.date)
              }
              className={cn(
                "aspect-square w-[11px] rounded-[2px] transition-transform sm:w-[13px]",
                cell.count === 0 ? "bg-white/[0.05]" : "bg-gold",
                isSelected && "ring-1 ring-gold ring-offset-1 ring-offset-navy"
              )}
              style={cell.count > 0 ? { opacity: 0.35 + intensity * 0.65 } : undefined}
            />
          );
        })}
      </div>
      {selectedDay && (
        <div className="mt-4 border-t border-line pt-4">
          <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
            {new Date(selectedDay + "T12:00:00").toLocaleDateString("pt-BR")}
          </p>
          {dayEvents.length === 0 ? (
            <p className="mt-2 text-[12px] text-mute">Dia fora da pista.</p>
          ) : (
            <ul className="mt-2 space-y-1">
              {dayEvents.map((e) => (
                <li key={e.id} className="text-[12px] text-mute">
                  <span className="text-gold">{e.tipo}</span> · {e.label}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
