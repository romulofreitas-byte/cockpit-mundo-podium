"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { formatCurrency } from "@/lib/utils/format";
import type { OnboardingState } from "@/lib/types";
import { commitOnboardingToStores } from "@/lib/onboarding/commit-onboarding";
import { buildFirstMission } from "@/lib/onboarding/first-mission";
import { goldenHourFromTime } from "@/lib/onboarding/onboarding-copy";

type Phase = "transition" | "reveal" | "done";

const TRACK_PATH =
  "M 8 40 Q 60 8 120 28 T 232 24 T 344 36 T 456 20";
const TRACK_LENGTH = 520;

type HeroCard = {
  id: string;
  label: string;
  value: string;
  hero?: boolean;
};

function buildHeroCards(onboarding: OnboardingState): HeroCard[] {
  const cards: HeroCard[] = [];
  const goalCount = onboarding.block2.goals.filter((g) => g.titulo.trim()).length;

  if (goalCount > 0) {
    cards.push({
      id: "goals",
      label: "Metas registradas",
      value: String(goalCount),
      hero: true,
    });
  }

  if (onboarding.block3.hasDebts && onboarding.block3.debts.length > 0) {
    const total = onboarding.block3.debts.reduce((s, d) => s + d.valor_total, 0);
    cards.push({
      id: "debts",
      label: "Situação de dívida",
      value: `${onboarding.block3.debts.length} — ${formatCurrency(total)}`,
      hero: true,
    });
  }

  if (onboarding.block3.custoVidaMensal > 0) {
    cards.push({
      id: "custo",
      label: "Orçamento mensal estimado",
      value: formatCurrency(onboarding.block3.custoVidaMensal),
      hero: true,
    });
  }

  if (onboarding.block4.hobbyIds.length > 0) {
    cards.push({
      id: "hobbies",
      label: "Rotina selecionada",
      value: `${onboarding.block4.hobbyIds.length} hábito${onboarding.block4.hobbyIds.length !== 1 ? "s" : ""}`,
    });
  }

  cards.push({
    id: "golden",
    label: "Horário de ouro",
    value: goldenHourFromTime(onboarding.block3.horario_ouro),
  });

  return cards;
}

export function OnboardingResult({
  onboarding,
}: {
  onboarding: OnboardingState;
}) {
  const router = useRouter();
  const pathRef = useRef<SVGPathElement>(null);
  const [phase, setPhase] = useState<Phase>("transition");
  const [visibleCards, setVisibleCards] = useState(0);
  const [finishing, setFinishing] = useState(false);

  const cards = buildHeroCards(onboarding);
  const mission = buildFirstMission(onboarding);
  const nome = onboarding.block1.apelido || onboarding.block1.nome || "Piloto";

  useEffect(() => {
    if (phase !== "transition") return;
    const path = pathRef.current;
    if (path) {
      path.style.strokeDasharray = `${TRACK_LENGTH}`;
      path.style.strokeDashoffset = "0";
      path.style.transition = "stroke-dashoffset 1.2s cubic-bezier(0.4, 0, 0.2, 1)";
    }
    const t = setTimeout(() => setPhase("reveal"), 1600);
    return () => clearTimeout(t);
  }, [phase]);

  useEffect(() => {
    if (phase !== "reveal") return;
    if (visibleCards >= cards.length) {
      setPhase("done");
      return;
    }
    const t = setTimeout(() => setVisibleCards((n) => n + 1), 400);
    return () => clearTimeout(t);
  }, [phase, visibleCards, cards.length]);

  function finish() {
    if (finishing) return;
    setFinishing(true);
    commitOnboardingToStores(onboarding);
    router.refresh();
    router.replace("/cockpit");
  }

  if (phase === "transition") {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-navy px-6">
        <svg viewBox="0 0 464 48" className="mb-8 h-12 w-full max-w-md" aria-hidden>
          <path
            d={TRACK_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="text-line"
          />
          <path
            ref={pathRef}
            d={TRACK_PATH}
            fill="none"
            stroke="currentColor"
            strokeWidth="3"
            strokeLinecap="round"
            className="text-gold"
            style={{ strokeDasharray: TRACK_LENGTH, strokeDashoffset: TRACK_LENGTH }}
          />
        </svg>
        <p className="animate-[podium-enter_1s_ease-out_both] text-center text-[clamp(22px,4vw,32px)] font-extrabold tracking-tight text-ink">
          Sua pista está mapeada.
        </p>
        <p className="mt-3 max-w-sm text-center text-[13px] text-mute">
          Pronto pra correr — o Cockpit já vai abrir com seu raio-x.
        </p>
      </div>
    );
  }

  return (
    <section className="space-y-8">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-mute-2">
          Agente Pódium · virada de chave
        </p>
        <h2 className="mt-2 text-[22px] font-extrabold text-ink">
          {nome}, sua largada começa agora.
        </h2>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {cards.slice(0, visibleCards).map((card, i) => (
          <div
            key={card.id}
            className={`rounded-xl border px-5 py-4 opacity-0 animate-[podium-enter_400ms_ease-out_both] ${
              card.hero
                ? "border-gold/30 bg-gold/5 sm:col-span-1"
                : "border-line bg-white/[0.02]"
            }`}
            style={{ animationDelay: `${i * 80}ms`, animationFillMode: "forwards" }}
          >
            <p className="text-[10px] uppercase tracking-[0.2em] text-mute-2">
              {card.label}
            </p>
            <p
              className={`mt-1 font-semibold text-ink ${
                card.hero ? "text-[clamp(22px,4vw,28px)] font-extrabold" : "text-[14px]"
              }`}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {(phase === "done" || visibleCards >= cards.length) && (
        <div className="space-y-4 rounded-xl border border-gold/25 bg-gold/5 px-5 py-5">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-gold">
            Primeira missão
          </p>
          <p className="text-[15px] font-extrabold text-ink">{mission.titulo}</p>
          <p className="text-[13px] leading-relaxed text-mute">{mission.descricao}</p>
        </div>
      )}

      {(phase === "done" || visibleCards >= cards.length) && (
        <div className="pt-2">
          <PodiumCta onClick={finish} disabled={finishing}>
            {finishing ? "Abrindo o Cockpit…" : "Entrar no Cockpit"}
          </PodiumCta>
        </div>
      )}
    </section>
  );
}
