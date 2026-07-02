"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type ExpandableListProps<T> = {
  items: T[];
  expandedIndex: number | null;
  onExpandedChange: (index: number | null) => void;
  onItemChange: (index: number, item: T) => void;
  renderSummary: (item: T, index: number) => ReactNode;
  renderForm: (
    item: T,
    index: number,
    onChange: (item: T) => void
  ) => ReactNode;
  getSummaryStatus?: (item: T) => string;
  addLabel?: string;
  onAdd?: () => void;
  canAdd?: boolean;
  className?: string;
};

export function ExpandableList<T>({
  items,
  expandedIndex,
  onExpandedChange,
  onItemChange,
  renderSummary,
  renderForm,
  getSummaryStatus,
  addLabel,
  onAdd,
  canAdd = true,
  className,
}: ExpandableListProps<T>) {
  return (
    <div className={cn("space-y-2", className)}>
      {items.map((item, index) => {
        const expanded = expandedIndex === index;
        const status = getSummaryStatus?.(item);

        return (
          <div
            key={index}
            className={cn(
              "overflow-hidden rounded-xl border transition-all duration-300",
              expanded ? "border-gold/30 bg-white/[0.02]" : "border-line"
            )}
          >
            <button
              type="button"
              onClick={() => onExpandedChange(expanded ? null : index)}
              className={cn(
                "flex w-full items-center justify-between gap-3 px-4 py-3 text-left transition-colors",
                !expanded && "hover:bg-white/[0.02]"
              )}
            >
              <span className="min-w-0 flex-1 truncate text-[13px] text-ink">
                {renderSummary(item, index)}
              </span>
              {status && (
                <span className="shrink-0 text-[10px] uppercase tracking-wider text-mute-2">
                  {status}
                </span>
              )}
              <span
                className={cn(
                  "shrink-0 text-[11px] text-mute transition-transform duration-300",
                  expanded && "rotate-180"
                )}
                aria-hidden
              >
                ▾
              </span>
            </button>
            <div
              className={cn(
                "grid transition-all duration-300 ease-out",
                expanded ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              )}
            >
              <div className="overflow-hidden">
                <div className="space-y-4 border-t border-line px-4 py-4">
                  {renderForm(item, index, (next) => onItemChange(index, next))}
                </div>
              </div>
            </div>
          </div>
        );
      })}

      {onAdd && canAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="w-full rounded-xl border border-dashed border-line px-4 py-3 text-left text-[12px] text-gold transition-colors hover:border-gold/40 hover:bg-gold/5"
        >
          {addLabel ?? "+ Adicionar"}
        </button>
      )}
    </div>
  );
}
