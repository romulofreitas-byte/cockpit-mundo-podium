"use client";

import { use, useMemo } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { useGoalsStore } from "@/lib/goals/goals-store";
import { formatCurrency, formatDate } from "@/lib/utils/format";
import { goalCategoryList } from "@/lib/goal-categories";

function getGoalImage(
  goalId: string,
  imagemCapa: string | null | undefined,
  moodboardItems: { goal_id?: string | null; imagem_url: string }[]
) {
  if (imagemCapa) return imagemCapa;
  return moodboardItems.find((m) => m.goal_id === goalId)?.imagem_url ?? null;
}

export default function MetaDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const goal = useGoalsStore((s) => s.goals.find((g) => g.id === id));
  const allActionSteps = useGoalsStore((s) => s.actionSteps);
  const actionSteps = useMemo(
    () => allActionSteps.filter((st) => st.goal_id === id),
    [allActionSteps, id]
  );
  const moodboardItems = useGoalsStore((s) => s.moodboardItems);
  const toggleActionStep = useGoalsStore((s) => s.toggleActionStep);
  const addActionStep = useGoalsStore((s) => s.addActionStep);
  const addContribution = useGoalsStore((s) => s.addContribution);

  if (!goal) {
    return (
      <p className="text-[13px] text-mute">
        Meta não encontrada.{" "}
        <Link href="/metas" className="text-gold">
          Voltar
        </Link>
      </p>
    );
  }

  const image = getGoalImage(goal.id, goal.imagem_capa_url, moodboardItems);
  const valorAtual = goal.valor_atual;
  const percent =
    goal.valor_alvo > 0
      ? Math.min(Math.round((valorAtual / goal.valor_alvo) * 100), 100)
      : 0;
  const remaining = Math.max(goal.valor_alvo - valorAtual, 0);
  const stepsDone = actionSteps.filter((s) => s.concluido).length;
  const categoryLabel =
    goalCategoryList.find((c) => c.id === goal.categoria)?.label ?? goal.categoria;

  function handleContribution() {
    const raw = prompt("Valor do aporte (R$):");
    if (!raw?.trim()) return;
    const valor = parseFloat(raw.replace(/\./g, "").replace(",", "."));
    if (!valor || valor <= 0) {
      toast.error("Informe um valor válido");
      return;
    }
    addContribution(id, valor);
    toast.success("Aporte registrado");
  }

  return (
    <div className="space-y-14">
      <header>
        <Link href="/metas" className="text-[11px] text-gold">
          ← Metas
        </Link>
        <Eyebrow className="mt-4">{categoryLabel}</Eyebrow>
        <h1 className="podium-greeting mt-3 text-ink">{goal.titulo}</h1>
        {goal.frase_afirmacao && (
          <p className="mt-4 text-[15px] font-medium italic text-gold">
            &ldquo;{goal.frase_afirmacao}&rdquo;
          </p>
        )}
      </header>

      <section className="overflow-hidden rounded-xl border border-line">
        <div className="grid md:grid-cols-[1fr_1.1fr]">
          <div className="relative min-h-[200px] bg-white/[0.02] md:min-h-[260px]">
            {image ? (
              /* eslint-disable-next-line @next/next/no-img-element */
              <img
                src={image}
                alt={goal.titulo}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-full min-h-[200px] items-center justify-center p-6 md:min-h-[260px]">
                <Link href="/metas/moodboard" className="text-[12px] text-gold">
                  Adicionar imagem no moodboard →
                </Link>
              </div>
            )}
          </div>

          <div className="space-y-6 p-6 md:p-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
                Visão estruturada
              </p>
              {goal.motivo && (
                <p className="mt-3 text-[14px] leading-relaxed text-ink">
                  {goal.motivo}
                </p>
              )}
              {goal.detalhe_especifico && (
                <p className="mt-2 text-[13px] text-mute">{goal.detalhe_especifico}</p>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
                  Prazo
                </p>
                <p className="mt-1 text-[14px] text-ink">{formatDate(goal.prazo)}</p>
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
                  Status
                </p>
                <p className="mt-1 text-[14px] capitalize text-ink">
                  {goal.status.replace("_", " ")}
                </p>
              </div>
            </div>

            {goal.valor_alvo > 0 && (
              <div>
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xl font-extrabold tabular-nums text-ink">
                      {formatCurrency(valorAtual)}
                    </p>
                    <p className="text-[12px] text-mute">
                      de {formatCurrency(goal.valor_alvo)}
                    </p>
                  </div>
                  <p className="text-lg font-extrabold tabular-nums text-gold">
                    {percent}%
                  </p>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/[0.06]">
                  <div
                    className="h-full rounded-full bg-gold transition-all"
                    style={{ width: `${percent}%` }}
                  />
                </div>
                <p className="mt-2 text-[12px] text-mute">
                  Faltam {formatCurrency(remaining)}
                </p>
                <button
                  type="button"
                  onClick={handleContribution}
                  className="mt-4 rounded-lg bg-gold px-4 py-2 text-[12px] font-bold text-primary-foreground"
                >
                  + Adicionar aporte
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-end justify-between gap-4">
          <Eyebrow>Passos para realização</Eyebrow>
          {actionSteps.length > 0 && (
            <p className="text-[11px] text-mute">
              {stepsDone}/{actionSteps.length} concluídos
            </p>
          )}
        </div>
        <div className="space-y-0 rounded-lg border border-line">
          {actionSteps.length === 0 ? (
            <p className="p-5 text-[13px] text-mute">
              Nenhum passo definido ainda. Quebre a meta em ações concretas.
            </p>
          ) : (
            actionSteps.map((step) => (
              <button
                key={step.id}
                type="button"
                onClick={() => toggleActionStep(step.id)}
                className="flex w-full items-start gap-3 border-t border-line p-4 text-left first:border-t-0"
              >
                <span
                  className={`mt-0.5 h-4 w-4 shrink-0 rounded border ${
                    step.concluido ? "border-green bg-green/20" : "border-line"
                  }`}
                />
                <span
                  className={`text-[13px] ${step.concluido ? "text-mute line-through" : "text-ink"}`}
                >
                  {step.descricao}
                </span>
              </button>
            ))
          )}
        </div>
        <button
          type="button"
          onClick={() => {
            const desc = prompt("Novo passo para realização:");
            if (desc?.trim()) addActionStep(id, desc.trim());
          }}
          className="mt-4 text-[12px] text-gold"
        >
          + Adicionar passo
        </button>
      </section>

      <Link href="/metas/moodboard" className="inline-block text-[12px] text-mute hover:text-gold">
        Editar moodboard →
      </Link>
    </div>
  );
}
