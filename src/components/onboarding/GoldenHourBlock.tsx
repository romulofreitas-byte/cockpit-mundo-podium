"use client";

import { cn } from "@/lib/utils";
import { goldenHourPeriods } from "@/lib/onboarding/onboarding-copy";

type GoldenHourBlockProps = {
  horario: string;
  onChange: (horario: string, inicio: string, fim: string) => void;
};

export function GoldenHourBlock({ horario, onChange }: GoldenHourBlockProps) {
  const selected = goldenHourPeriods.find((p) => p.horario === horario) ?? goldenHourPeriods[2];

  return (
    <div className="rounded-xl border border-gold/20 bg-gold/5 px-5 py-6">
      <h3 className="text-[15px] font-extrabold text-ink">Horário de ouro</h3>
      <p className="mt-2 text-[12px] leading-relaxed text-mute">
        Isso ajuda o app a sugerir os melhores horários pras suas atividades de performance.
      </p>

      <div className="mt-4 flex h-2 overflow-hidden rounded-full bg-line">
        {goldenHourPeriods.map((period) => (
          <div
            key={period.id}
            className={cn(
              "flex-1 transition-colors",
              period.id === selected.id ? "bg-gold" : "bg-transparent"
            )}
            aria-hidden
          />
        ))}
      </div>

      <div className="mt-4 grid gap-2 sm:grid-cols-2">
        {goldenHourPeriods.map((period) => {
          const isSelected = horario === period.horario;
          return (
            <button
              key={period.id}
              type="button"
              onClick={() => onChange(period.horario, period.inicio, period.fim)}
              className={cn(
                "rounded-lg border px-4 py-3 text-left transition-colors",
                isSelected
                  ? "border-gold bg-gold/10"
                  : "border-line hover:border-gold/30"
              )}
            >
              <p className="text-[13px] font-semibold text-ink">{period.label}</p>
              <p className="text-[11px] text-mute">{period.description}</p>
            </button>
          );
        })}
      </div>
    </div>
  );
}
