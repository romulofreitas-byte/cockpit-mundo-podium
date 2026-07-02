"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

const CIRCUMFERENCE = 207;
const RADIUS = 33;

interface RadialGaugeProps {
  percent: number;
  size?: "sm" | "md" | "lg";
  className?: string;
}

export function RadialGauge({ percent, size = "md", className }: RadialGaugeProps) {
  const circleRef = useRef<SVGCircleElement>(null);
  const clamped = Math.min(Math.max(percent, 0), 100);
  const offset = CIRCUMFERENCE * (1 - clamped / 100);

  const dim = size === "lg" ? 88 : size === "sm" ? 56 : 72;
  const fontSize = size === "lg" ? "text-xl" : size === "sm" ? "text-sm" : "text-[17px]";

  useEffect(() => {
    const el = circleRef.current;
    if (!el) return;
    el.style.strokeDashoffset = `${CIRCUMFERENCE}`;
    requestAnimationFrame(() => {
      el.style.transition = "stroke-dashoffset 900ms ease-out";
      el.style.strokeDashoffset = `${offset}`;
    });
  }, [offset]);

  return (
    <div className={cn("relative shrink-0", className)} style={{ width: dim, height: dim }}>
      <svg
        viewBox="0 0 80 80"
        className="h-full w-full -rotate-90"
        aria-hidden
      >
        <circle
          cx="40"
          cy="40"
          r={RADIUS}
          fill="none"
          stroke="var(--line)"
          strokeWidth="5"
        />
        <circle
          ref={circleRef}
          cx="40"
          cy="40"
          r={RADIUS}
          fill="none"
          stroke="var(--gold)"
          strokeWidth="5"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={CIRCUMFERENCE}
        />
      </svg>
      <span
        className={cn(
          "absolute inset-0 flex items-center justify-center font-extrabold tabular-nums text-ink",
          fontSize
        )}
      >
        {Math.round(clamped)}%
      </span>
    </div>
  );
}
