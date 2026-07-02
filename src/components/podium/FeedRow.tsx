"use client";

import { cn } from "@/lib/utils";

interface FeedRowProps {
  title: string;
  meta?: string;
  trailing?: React.ReactNode;
  priorityBar?: "done" | "high" | "medium" | "low";
  onClick?: () => void;
  className?: string;
}

const barColors = {
  done: "bg-gold",
  high: "bg-red",
  medium: "bg-gold/70",
  low: "bg-mute-2",
};

export function FeedRow({
  title,
  meta,
  trailing,
  priorityBar,
  onClick,
  className,
}: FeedRowProps) {
  const Comp = onClick ? "button" : "div";

  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      className={cn(
        "group flex w-full items-center gap-3 border-t border-line py-4 text-left transition-[padding] duration-150",
        onClick && "cursor-pointer hover:pl-1.5",
        className
      )}
    >
      {priorityBar && (
        <span
          className={cn("h-[26px] w-[3px] shrink-0 rounded-full", barColors[priorityBar])}
          aria-hidden
        />
      )}
      <div className="min-w-0 flex-1">
        <p className="truncate text-[13px] text-ink">{title}</p>
        {meta && (
          <p className="mt-0.5 text-[9.5px] font-medium uppercase tracking-[0.12em] text-mute">
            {meta}
          </p>
        )}
      </div>
      {trailing}
      <span className="text-gold opacity-0 transition-opacity duration-150 group-hover:opacity-100">
        →
      </span>
    </Comp>
  );
}
