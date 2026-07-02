"use client";

import { cn } from "@/lib/utils";

export function FilterPill({
  active,
  children,
  onClick,
}: {
  active?: boolean;
  children: React.ReactNode;
  onClick?: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "rounded-full border px-3.5 py-1.5 text-[11.5px] font-medium transition-colors duration-150",
        active
          ? "border-gold text-ink"
          : "border-line text-mute hover:border-line-2 hover:text-ink"
      )}
    >
      {children}
    </button>
  );
}
