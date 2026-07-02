import type { OnboardingState } from "@/lib/types";
import { formatCurrency } from "@/lib/utils/format";

export type FirstMission = {
  titulo: string;
  descricao: string;
  tipo: "divida" | "meta" | "geral";
};

function closestGoal(onboarding: OnboardingState) {
  const withPrazo = onboarding.block2.goals.filter((g) => g.titulo.trim() && g.prazo);
  if (withPrazo.length === 0) return onboarding.block2.goals.find((g) => g.titulo.trim());
  return [...withPrazo].sort(
    (a, b) => new Date(a.prazo).getTime() - new Date(b.prazo).getTime()
  )[0];
}

export function buildFirstMission(onboarding: OnboardingState): FirstMission {
  const debtTotal = onboarding.block3.debts.reduce((s, d) => s + d.valor_total, 0);
  const heaviestDebt = [...onboarding.block3.debts].sort(
    (a, b) => b.valor_total - a.valor_total
  )[0];

  if (onboarding.block3.hasDebts && heaviestDebt && debtTotal > 0) {
    return {
      tipo: "divida",
      titulo: "Primeira missão: encarar a dívida mais pesada",
      descricao: `Registre o pagamento da parcela de ${heaviestDebt.credor_nome} (${formatCurrency(heaviestDebt.valor_total)} no total).`,
    };
  }

  const goal = closestGoal(onboarding);
  if (goal?.titulo) {
    return {
      tipo: "meta",
      titulo: "Primeira missão: dar o primeiro passo na meta",
      descricao: `Ataque o primeiro passo de "${goal.titulo}"${goal.prazo ? ` — prazo ${new Date(goal.prazo).toLocaleDateString("pt-BR")}` : ""}.`,
    };
  }

  return {
    tipo: "geral",
    titulo: "Primeira missão: registrar um movimento",
    descricao: "Abra o Cockpit e registre uma ação hoje — treino, finança ou tarefa.",
  };
}
