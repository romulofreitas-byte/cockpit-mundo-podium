"use client";

import { useEffect, useId, useRef } from "react";
import { cn } from "@/lib/utils";

export interface TelemetryPoint {
  value: number;
  label: string;
  isPeak?: boolean;
}

interface TelemetryChartProps {
  data: TelemetryPoint[];
  className?: string;
  ghost?: boolean;
}

function buildPath(values: number[], width: number, height: number, paddingY = 16) {
  const innerH = height - paddingY * 2;
  const max = Math.max(...values, 1);
  const step = width / (values.length - 1 || 1);

  const points = values.map((v, i) => ({
    x: i * step,
    y: paddingY + innerH - (v / max) * innerH,
  }));

  const line = points.map((p, i) => `${i === 0 ? "M" : "L"}${p.x},${p.y}`).join(" ");
  const area = `${line} L${width},${height} L0,${height} Z`;
  const last = points[points.length - 1];

  return { line, area, last, length: values.length * 80 };
}

export function TelemetryChart({ data, className, ghost }: TelemetryChartProps) {
  const gradId = useId();
  const pathRef = useRef<SVGPathElement>(null);
  const values = data.map((d) => d.value);
  const { line, area, last, length } = buildPath(values, 400, 120);

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    const len = path.getTotalLength();
    path.style.strokeDasharray = `${len}`;
    path.style.strokeDashoffset = `${len}`;
    requestAnimationFrame(() => {
      path.style.transition = "stroke-dashoffset 1.4s cubic-bezier(0.4, 0, 0.2, 1)";
      path.style.strokeDashoffset = "0";
    });
  }, [data]);

  return (
    <div className={cn("w-full", ghost && "opacity-[0.18]", className)}>
      <svg viewBox="0 0 400 120" className="block w-full" role="img" aria-hidden={ghost}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="rgba(244,183,30,0.22)" />
            <stop offset="100%" stopColor="rgba(244,183,30,0)" />
          </linearGradient>
        </defs>
        <line x1="0" y1="40" x2="400" y2="40" stroke="var(--line)" strokeWidth="1" />
        <line x1="0" y1="80" x2="400" y2="80" stroke="var(--line)" strokeWidth="1" />
        <path d={area} fill={`url(#${gradId})`} />
        <path
          ref={pathRef}
          d={line}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="2.2"
          strokeLinecap="round"
          style={{ strokeDasharray: length, strokeDashoffset: length }}
        />
        {!ghost && last && (
          <>
            <circle cx={last.x} cy={last.y} r="4.5" fill="var(--gold)" />
            <circle
              cx={last.x}
              cy={last.y}
              r="9"
              fill="none"
              stroke="rgba(244,183,30,0.32)"
              strokeWidth="1.5"
            />
          </>
        )}
      </svg>
      {!ghost && (
        <div className="mt-3 flex justify-between text-[9.5px] uppercase tracking-[0.08em] text-mute-2">
          {data.map((d) => (
            <span key={d.label} className={d.isPeak ? "font-extrabold text-gold" : undefined}>
              {d.label}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
