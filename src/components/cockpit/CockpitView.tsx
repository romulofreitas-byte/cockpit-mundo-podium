"use client";

import Link from "next/link";
import { PilotoGreeting } from "@/components/layout/PilotoGreeting";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { RadialGauge } from "@/components/podium/RadialGauge";
import { FeedRow } from "@/components/podium/FeedRow";
import { CockpitMovimentosHero } from "@/components/podium/CockpitMovimentosHero";
import { CockpitSaldoBridge } from "@/components/finance/CockpitSaldoBridge";
import { ActiveGoalCard } from "@/components/cockpit/ActiveGoalCard";
import { useProfile } from "@/lib/profile/profile-store";
import { useGoals } from "@/lib/goals/goals-store";
import { useTodayTasks } from "@/lib/tasks/tasks-store";
import { formatCurrency, priorityLabel } from "@/lib/utils/format";

function ReconnectionBanner() {
  const goals = useGoals();
  const ultimaVisita = useProfile().ultima_visita;
  if (!ultimaVisita || goals.length === 0) return null;

  const daysSince =
    (Date.now() - new Date(ultimaVisita).getTime()) / (1000 * 60 * 60 * 24);
  if (daysSince < 3) return null;

  const goal = goals.find((g) => g.status === "em_andamento") ?? goals[0];
  return (
    <div className="border border-line bg-white/[0.02] px-5 py-4">
      <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">
        Lembra por que você começou?
      </p>
      <p className="mt-2 text-[14px] font-extrabold text-ink">{goal.titulo}</p>
      {goal.motivo && (
        <p className="mt-1 text-[13px] text-mute">{goal.motivo}</p>
      )}
      <Link href={`/metas/${goal.id}`} className="mt-3 inline-block text-[12px] text-gold">
        Ver meta →
      </Link>
    </div>
  );
}

export function CockpitView() {
  const profile = useProfile();
  const goals = useGoals();
  const tasks = useTodayTasks();
  const nome = profile.apelido || profile.nome || "Piloto";
  const tarefasPendentes = tasks.filter((t) => !t.concluida);

  const metasPercent =
    goals.length > 0
      ? Math.round(
          goals.reduce(
            (s, g) => s + (g.valor_atual / g.valor_alvo) * 100,
            0
          ) / goals.length
        )
      : 0;

  return (
    <div className="space-y-14">
      <PilotoGreeting nome={nome} />
      <ReconnectionBanner />

      <CockpitMovimentosHero />

      <ActiveGoalCard />

      <CockpitSaldoBridge metasPercent={metasPercent} />

      <div className="flex flex-wrap gap-3">
        <PodiumCta href="/agente">Falar com o Agente</PodiumCta>
        <Link
          href="/corrida"
          className="inline-flex items-center px-4 py-2 text-[12px] text-mute hover:text-gold"
        >
          Heatmap da pista →
        </Link>
      </div>

      <section className="space-y-8">
        <div className="flex items-end justify-between gap-4">
          <Eyebrow>Chegada ao Pódium</Eyebrow>
          <Link href="/metas" className="text-[11px] text-gold">
            Ver todas
          </Link>
        </div>
        {goals.length === 0 ? (
          <p className="text-[13px] text-mute">Nenhuma meta ainda — crie no onboarding ou com o Agente.</p>
        ) : (
          <div className="flex flex-wrap gap-px border border-line">
            {goals.slice(0, 3).map((goal) => {
              const percent =
                goal.valor_alvo > 0
                  ? (goal.valor_atual / goal.valor_alvo) * 100
                  : 0;
              return (
                <Link
                  key={goal.id}
                  href={`/metas/${goal.id}`}
                  className="flex min-w-[150px] flex-1 flex-col items-center gap-3 border-line bg-gradient-to-b from-white/[0.02] to-transparent px-5 py-6"
                >
                  <RadialGauge percent={percent} size="sm" />
                  <div className="text-center">
                    <p className="text-[12.5px] text-ink">{goal.titulo}</p>
                    <p className="mt-1 text-[10px] text-mute">
                      {formatCurrency(goal.valor_atual)} /{" "}
                      {formatCurrency(goal.valor_alvo)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>

      <section>
        <div className="mb-2 flex items-end justify-between gap-4">
          <Eyebrow>Tarefas de hoje</Eyebrow>
          <Link href="/tarefas" className="text-[11px] text-gold">
            Ver todas
          </Link>
        </div>
        <div>
          {tarefasPendentes.slice(0, 4).map((task) => (
            <FeedRow
              key={task.id}
              title={task.titulo}
              meta={priorityLabel(task.prioridade)}
              priorityBar={
                task.prioridade === 1
                  ? "high"
                  : task.prioridade === 2
                    ? "medium"
                    : "low"
              }
            />
          ))}
          {tarefasPendentes.length === 0 && (
            <p className="border-t border-line py-8 text-[13px] text-green">
              Pista limpa — todas as tarefas concluídas.
            </p>
          )}
        </div>
      </section>
    </div>
  );
}
