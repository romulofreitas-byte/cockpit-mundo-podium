"use client";

import type { HeatmapDay } from "@/lib/habits/heatmap";
import { cn } from "@/lib/utils";

interface HeatmapChartProps {
  data: HeatmapDay[];
}

const levelColors: Record<number, string> = {
  0: "bg-[#0F1E38]",
  1: "bg-[#1E3255]",
  2: "bg-[#2A4570]",
  3: "bg-[#3D6A9E]",
  4: "bg-primary",
};

export function HeatmapChart({ data }: HeatmapChartProps) {
  const weeks: HeatmapDay[][] = [];
  for (let i = 0; i < data.length; i += 7) {
    weeks.push(data.slice(i, i + 7));
  }

  const today = new Date().toISOString().split("T")[0];

  return (
    <div className="overflow-x-auto">
      <div className="flex gap-1 min-w-max">
        {weeks.map((week, wi) => (
          <div key={wi} className="flex flex-col gap-1">
            {week.map((day) => (
              <div
                key={day.date}
                title={`${day.date}: ${day.count} hábitos`}
                className={cn(
                  "h-3 w-3 rounded-sm transition-colors",
                  levelColors[day.level],
                  day.date === today && "ring-1 ring-primary ring-offset-1 ring-offset-background"
                )}
              />
            ))}
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center justify-end gap-2 text-xs text-muted-foreground">
        <span>Menos</span>
        {[0, 1, 2, 3, 4].map((level) => (
          <div key={level} className={cn("h-3 w-3 rounded-sm", levelColors[level])} />
        ))}
        <span>Mais</span>
      </div>
    </div>
  );
}
