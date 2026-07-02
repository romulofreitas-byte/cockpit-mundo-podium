"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { Habit } from "@/lib/types";

interface HabitCellStepperProps {
  habit: Habit;
  valor: number;
  open: boolean;
  onClose: () => void;
  onConfirm: (valor: number) => void;
  anchorRef: React.RefObject<HTMLElement | null>;
}

export function HabitCellStepper({
  habit,
  valor,
  open,
  onClose,
  onConfirm,
  anchorRef,
}: HabitCellStepperProps) {
  const [draft, setDraft] = useState(valor);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) setDraft(valor);
  }, [open, valor]);

  useEffect(() => {
    if (!open) return;

    function handleClick(e: MouseEvent) {
      const target = e.target as Node;
      if (
        panelRef.current?.contains(target) ||
        anchorRef.current?.contains(target)
      ) {
        return;
      }
      onClose();
    }

    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, [open, onClose, anchorRef]);

  if (!open) return null;

  const step = habit.meta_valor <= 10 ? 0.5 : 1;

  function adjust(delta: number) {
    setDraft((v) => Math.max(0, Math.round((v + delta) * 10) / 10));
  }

  return (
    <div
      ref={panelRef}
      className="absolute bottom-full left-1/2 z-20 mb-2 -translate-x-1/2 rounded-lg border border-line bg-navy/95 px-2 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.45)] backdrop-blur-sm"
      onClick={(e) => e.stopPropagation()}
    >
      <p className="mb-2 text-center text-[9px] uppercase tracking-wider text-mute">
        {habit.nome}
      </p>
      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => adjust(-step)}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-gold transition-colors hover:border-gold/40"
          aria-label="Diminuir"
        >
          −
        </button>
        <div className="min-w-[52px] text-center">
          <span className="text-[15px] font-extrabold tabular-nums text-ink">
            {draft}
          </span>
          <span className="ml-0.5 text-[9px] text-mute">/{habit.meta_valor}</span>
        </div>
        <button
          type="button"
          onClick={() => adjust(step)}
          className="flex h-8 w-8 items-center justify-center rounded-md border border-line text-gold transition-colors hover:border-gold/40"
          aria-label="Aumentar"
        >
          +
        </button>
        <button
          type="button"
          onClick={() => {
            onConfirm(draft);
            onClose();
          }}
          className={cn(
            "ml-1 h-8 rounded-md px-2.5 text-[11px] font-extrabold transition-colors",
            "bg-gold/15 text-gold hover:bg-gold/25"
          )}
        >
          OK
        </button>
      </div>
    </div>
  );
}
