"use client";

import { cn } from "@/lib/utils";

export function HabitToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className={cn(
        "flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-all duration-180",
        checked
          ? "border-gold bg-gold/15 shadow-[0_0_12px_rgba(244,183,30,0.25)]"
          : "border-line-2 bg-transparent hover:border-mute"
      )}
    >
      {checked && (
        <svg
          viewBox="0 0 12 12"
          className="h-3 w-3 text-gold scale-0 animate-in zoom-in-50 duration-150 data-[checked]:scale-100"
          aria-hidden
        >
          <path
            d="M2 6l3 3 5-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </button>
  );
}
