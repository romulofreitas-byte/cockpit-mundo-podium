"use client";

import { useEffect, useRef } from "react";
import type { OnboardingBlock } from "@/lib/types";

const TRACK_PATH =
  "M 8 40 Q 60 8 120 28 T 232 24 T 344 36 T 456 20";

const TRACK_LENGTH = 520;

export function OnboardingProgress({ current }: { current: OnboardingBlock }) {
  const pathRef = useRef<SVGPathElement>(null);
  const progress = current / 5;

  useEffect(() => {
    const path = pathRef.current;
    if (!path) return;
    path.style.strokeDasharray = `${TRACK_LENGTH}`;
    path.style.strokeDashoffset = `${TRACK_LENGTH * (1 - progress)}`;
    path.style.transition = "stroke-dashoffset 700ms cubic-bezier(0.4, 0, 0.2, 1)";
  }, [progress]);

  return (
    <div className="space-y-3">
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-mute-2">
        Bloco {current} de 5
      </p>
      <svg
        viewBox="0 0 464 48"
        className="h-10 w-full"
        aria-hidden
        role="img"
      >
        <path
          d={TRACK_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="text-line"
        />
        <path
          ref={pathRef}
          d={TRACK_PATH}
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
          className="text-gold"
          style={{ strokeDasharray: TRACK_LENGTH, strokeDashoffset: TRACK_LENGTH }}
        />
      </svg>
    </div>
  );
}

export function OnboardingSkipButton({
  onSkip,
  label = "Pular por agora",
}: {
  onSkip: () => void;
  label?: string;
}) {
  return (
    <button
      type="button"
      onClick={onSkip}
      className="text-[12px] text-mute transition-colors hover:text-ink"
    >
      {label}
    </button>
  );
}
