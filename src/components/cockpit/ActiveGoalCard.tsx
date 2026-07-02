"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { toast } from "sonner";
import { useGoals, useGoalsStore } from "@/lib/goals/goals-store";
import { formatCurrency } from "@/lib/utils/format";
import type { Goal } from "@/lib/types";

function getGoalImage(
  goal: Goal,
  moodboardItems: { goal_id?: string | null; imagem_url: string }[]
) {
  if (goal.imagem_capa_url) return goal.imagem_capa_url;
  const linked = moodboardItems.find((m) => m.goal_id === goal.id);
  return linked?.imagem_url ?? null;
}

function isOnSchedule(goal: Goal) {
  if (!goal.prazo) return true;
  const prazo = new Date(goal.prazo + "T12:00:00");
  const pctTime =
    (Date.now() - prazo.getTime() + 365 * 86400000) / (365 * 86400000);
  const pctValue = goal.valor_alvo > 0 ? goal.valor_atual / goal.valor_alvo : 0;
  return pctValue >= pctTime - 0.15;
}

export function ActiveGoalCard() {
  const allGoals = useGoals();
  const goals = useMemo(
    () =>
      allGoals.filter(
        (g) => g.status === "em_andamento" || g.status === "nao_iniciada"
      ),
    [allGoals]
  );
  const moodboardItems = useGoalsStore((s) => s.moodboardItems);
  const allActionSteps = useGoalsStore((s) => s.actionSteps);
  const addContribution = useGoalsStore((s) => s.addContribution);
  const [index, setIndex] = useState(0);

  const safeIndex = goals.length > 0 ? index % goals.length : 0;
  const goal = goals[safeIndex];

  const steps = useMemo(
    () =>
      goal ? allActionSteps.filter((s) => s.goal_id === goal.id) : [],
    [allActionSteps, goal]
  );

  if (goals.length === 0 || !goal) return null;

  const image = getGoalImage(goal, moodboardItems);
  const percent =
    goal.valor_alvo > 0
      ? Math.min(Math.round((goal.valor_atual / goal.valor_alvo) * 100), 100)
      : 0;
  const remaining = Math.max(goal.valor_alvo - goal.valor_atual, 0);
  const stepsDone = steps.filter((s) => s.concluido).length;
  const onSchedule = isOnSchedule(goal);

  function handleContribution() {
    const raw = prompt("Valor do aporte (R$):");
    if (!raw?.trim()) return;
    const valor = parseFloat(raw.replace(/\./g, "").replace(",", "."));
    if (!valor || valor <= 0) {
      toast.error("Informe um valor válido");
      return;
    }
    addContribution(goal.id, valor);
    toast.success("Aporte registrado na meta");
  }

  function prev() {
    setIndex((i) => (i - 1 + goals.length) % goals.length);
  }

  function next() {
    setIndex((i) => (i + 1) % goals.length);
  }

  return (
    <section className="overflow-hidden rounded-xl border border-line bg-gradient-to-br from-white/[0.03] to-transparent">
      <div className="grid md:grid-cols-[1fr_1.1fr]">
        <div className="relative min-h-[220px] bg-white/[0.02] md:min-h-[280px]">
          {image ? (
            /* eslint-disable-next-line @next/next/no-img-element */
            <img
              src={image}
              alt={goal.titulo}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full min-h-[220px] items-center justify-center p-6 text-center md:min-h-[280px]">
              <p className="text-[12px] text-mute">
                Adicione uma imagem no{" "}
                <Link href="/metas/moodboard" className="text-gold">
                  moodboard
                </Link>{" "}
                e vincule à meta.
              </p>
            </div>
          )}
          {goals.length > 1 && (
            <>
              <button
                type="button"
                onClick={prev}
                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full border border-line bg-navy/80 p-1.5 text-mute hover:text-gold"
                aria-label="Meta anterior"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={next}
                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full border border-line bg-navy/80 p-1.5 text-mute hover:text-gold"
                aria-label="Próxima meta"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </>
          )}
        </div>

        <div className="flex flex-col justify-between gap-6 p-6 md:p-8">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
                Meta ativa
              </p>
              <h2 className="mt-2 text-xl font-extrabold text-gold md:text-2xl">
                {goal.titulo}
              </h2>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span
                className={`rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                  onSchedule
                    ? "bg-green/15 text-green"
                    : "bg-red/15 text-red"
                }`}
              >
                {onSchedule ? "no prazo" : "atenção"}
              </span>
              <Link href="/metas" className="text-[11px] text-gold">
                Ver metas →
              </Link>
            </div>
          </div>

          {goal.valor_alvo > 0 && (
            <div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-2xl font-extrabold tabular-nums text-ink">
                    {formatCurrency(goal.valor_atual)}
                  </p>
                  <p className="text-[12px] text-mute">
                    de {formatCurrency(goal.valor_alvo)}
                  </p>
                </div>
                <p className="text-xl font-extrabold tabular-nums text-gold">
                  {percent}%
                </p>
              </div>
              <div className="mt-4 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                <div
                  className="h-full rounded-full bg-gold transition-all"
                  style={{ width: `${percent}%` }}
                />
              </div>
              <p className="mt-2 text-[12px] text-mute">
                Faltam {formatCurrency(remaining)}
              </p>
            </div>
          )}

          {steps.length > 0 && (
            <p className="text-[12px] text-mute">
              {stepsDone} de {steps.length} passos concluídos
            </p>
          )}

          <div className="flex flex-wrap gap-3">
            {goal.valor_alvo > 0 && (
              <button
                type="button"
                onClick={handleContribution}
                className="rounded-lg bg-gold px-4 py-2.5 text-[12px] font-bold text-primary-foreground"
              >
                + Adicionar aporte
              </button>
            )}
            <Link
              href={`/metas/${goal.id}`}
              className="rounded-lg border border-line px-4 py-2.5 text-[12px] text-mute hover:text-gold"
            >
              Ver detalhes
            </Link>
          </div>

          {goals.length > 1 && (
            <div className="flex justify-center gap-1.5">
              {goals.map((g, i) => (
                <button
                  key={g.id}
                  type="button"
                  onClick={() => setIndex(i)}
                  className={`h-1.5 w-1.5 rounded-full transition-colors ${
                    i === safeIndex ? "bg-gold" : "bg-line-2"
                  }`}
                  aria-label={`Meta ${i + 1}`}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
