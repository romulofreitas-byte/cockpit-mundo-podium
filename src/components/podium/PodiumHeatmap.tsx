"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import type { HeatmapDay } from "@/lib/habits/heatmap";

const LEVEL_OPACITY = [0, 0.25, 0.45, 0.65, 0.95];

export function PodiumHeatmap({
  data,
  columns = 13,
}: {
  data: HeatmapDay[];
  columns?: number;
}) {
  const today = new Date().toISOString().split("T")[0];
  const [pulseId, setPulseId] = useState<string | null>(null);

  return (
    <div
      className="grid gap-1"
      style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
    >
      {data.map((day) => {
        const isToday = day.date === today;
        const opacity =
          day.intensity !== undefined && day.intensity > 0
            ? Math.min(1, Math.max(0.25, day.intensity))
            : LEVEL_OPACITY[day.level];
        const hasFill =
          day.intensity !== undefined ? day.intensity > 0 : day.level > 0;
        return (
          <button
            key={day.date}
            type="button"
            title={day.date}
            onClick={() => {
              setPulseId(day.date);
              setTimeout(() => setPulseId(null), 300);
            }}
            className={cn(
              "aspect-square rounded-[3px] transition-transform duration-150",
              !hasFill ? "bg-white/[0.05]" : "bg-gold",
              pulseId === day.date && "scale-125",
              isToday && "ring-1 ring-gold ring-offset-1 ring-offset-navy",
              day.intensity !== undefined && day.intensity > 1 && "ring-1 ring-gold/60 ring-inset"
            )}
            style={hasFill ? { opacity } : undefined}
          />
        );
      })}
    </div>
  );
}
