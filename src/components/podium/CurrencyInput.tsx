"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import {
  centsToReais,
  digitsToCents,
  formatBRLFromCents,
  reaisToCents,
} from "@/lib/utils/currency";

type CurrencyInputProps = {
  value: number;
  onChange: (value: number) => void;
  label?: string;
  placeholder?: string;
  helpText?: string;
  allowZero?: boolean;
  stepSize?: number;
  className?: string;
  id?: string;
};

export function CurrencyInput({
  value,
  onChange,
  label,
  placeholder = "R$ 0,00",
  helpText,
  allowZero = true,
  stepSize = 50,
  className,
  id: idProp,
}: CurrencyInputProps) {
  const autoId = useId();
  const id = idProp ?? autoId;
  const inputRef = useRef<HTMLInputElement>(null);
  const [cents, setCents] = useState(() => reaisToCents(value));
  const [focused, setFocused] = useState(false);

  useEffect(() => {
    if (!focused) {
      setCents(reaisToCents(value));
    }
  }, [value, focused]);

  const emit = useCallback(
    (nextCents: number) => {
      setCents(nextCents);
      onChange(centsToReais(nextCents));
    },
    [onChange]
  );

  function handleChange(raw: string) {
    emit(digitsToCents(raw));
  }

  function step(delta: number) {
    const next = Math.max(0, cents + reaisToCents(delta));
    emit(next);
    inputRef.current?.focus();
  }

  const isZero = cents === 0;
  const displayValue =
    isZero && !focused ? "" : formatBRLFromCents(cents);

  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <label htmlFor={id} className="block text-[13px] text-ink">
          {label}
        </label>
      )}
      <div className="flex items-stretch gap-2">
        <input
          ref={inputRef}
          id={id}
          type="text"
          inputMode="numeric"
          autoComplete="off"
          className="podium-field min-w-0 flex-1 tabular-nums"
          placeholder={placeholder}
          value={displayValue}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          onChange={(e) => handleChange(e.target.value)}
        />
        <div className="flex shrink-0 flex-col gap-1">
          <button
            type="button"
            onClick={() => step(stepSize)}
            className="flex h-[calc(50%-2px)] min-h-[22px] w-9 items-center justify-center rounded-md border border-line text-gold transition-colors hover:border-gold/40"
            aria-label={`Aumentar ${stepSize} reais`}
          >
            +
          </button>
          <button
            type="button"
            onClick={() => step(-stepSize)}
            disabled={cents === 0}
            className="flex h-[calc(50%-2px)] min-h-[22px] w-9 items-center justify-center rounded-md border border-line text-gold transition-colors hover:border-gold/40 disabled:opacity-30"
            aria-label={`Diminuir ${stepSize} reais`}
          >
            −
          </button>
        </div>
      </div>
      {allowZero && isZero && (
        <p className="text-[11px] text-mute">Sem problema, você define isso depois.</p>
      )}
      {helpText && !(allowZero && isZero) && (
        <p className="text-[11px] text-mute">{helpText}</p>
      )}
    </div>
  );
}
