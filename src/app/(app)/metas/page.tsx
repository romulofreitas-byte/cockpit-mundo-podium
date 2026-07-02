"use client";

import { useState } from "react";
import Link from "next/link";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { RadialGauge } from "@/components/podium/RadialGauge";
import { Sparkline } from "@/components/podium/Sparkline";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { FilterPill } from "@/components/podium/FilterPill";
import { useGoals } from "@/lib/goals/goals-store";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { goalCategoryList } from "@/lib/goal-categories";
import type { GoalCategoria } from "@/lib/types";

const CATEGORIES: { value: GoalCategoria | "all"; label: string }[] = [
  { value: "all", label: "Todas" },
  ...goalCategoryList.map((c) => ({ value: c.id, label: c.label })),
];

function mockSparkline(current: number, target: number) {
  const pct = target > 0 ? current / target : 0;
  return [0.2, 0.35, 0.4, 0.55, 0.5, 0.7, pct].map((v) => v * 100);
}

export default function MetasPage() {
  const goals = useGoals();
  const [filter, setFilter] = useState<GoalCategoria | "all">("all");

  const filtered =
    filter === "all" ? goals : goals.filter((g) => g.categoria === filter);

  return (
    <div className="space-y-14">
      <header>
        <Eyebrow>Chegada ao Pódium</Eyebrow>
        <h1 className="podium-greeting mt-3 text-ink">Suas metas no horizonte.</h1>
        <p className="mt-2 text-[13px] text-mute">
          Tinha desejos, não metas — agora cada uma tem motivo e prazo.
        </p>
      </header>

      <div className="flex flex-wrap gap-2">
        {CATEGORIES.map((c) => (
          <FilterPill
            key={c.value}
            active={filter === c.value}
            onClick={() => setFilter(c.value)}
          >
            {c.label}
          </FilterPill>
        ))}
      </div>

      <div className="space-y-0">
        {filtered.length === 0 ? (
          <p className="text-[13px] text-mute">
            Nenhuma meta ainda — crie no onboarding ou com o Agente.
          </p>
        ) : (
          filtered.map((goal) => {
          const percent = Math.min(
            (goal.valor_atual / goal.valor_alvo) * 100,
            100
          );
          const remaining = goal.valor_alvo - goal.valor_atual;

          return (
            <Link
              key={goal.id}
              href={`/metas/${goal.id}`}
              className="flex flex-col gap-6 border-t border-line py-8 first:border-t-0 first:pt-0 md:flex-row md:items-center"
            >
              <RadialGauge percent={percent} size="lg" />
              <div className="min-w-0 flex-1">
                <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
                  {goal.categoria}
                </p>
                <h2 className="text-[15px] font-extrabold text-ink">{goal.titulo}</h2>
                <p className="mt-1 text-[12px] text-mute">
                  Prazo {formatDate(goal.prazo)} · faltam {formatCurrency(remaining)}
                </p>
                <p className="mt-2 text-[13px] text-mute">
                  {formatCurrency(goal.valor_atual)} de {formatCurrency(goal.valor_alvo)}
                </p>
              </div>
              <Sparkline values={mockSparkline(goal.valor_atual, goal.valor_alvo)} />
            </Link>
          );
        })
        )}
      </div>

      <div className="flex flex-wrap gap-3">
        <PodiumCta href="/agente">Criar meta com o Agente</PodiumCta>
        <Link href="/metas/moodboard" className="text-[12px] text-mute hover:text-gold">
          Moodboard dos Sonhos →
        </Link>
      </div>
    </div>
  );
}
