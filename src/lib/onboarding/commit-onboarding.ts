"use client";

import type { OnboardingState } from "@/lib/types";
import { useGoalsStore } from "@/lib/goals/goals-store";
import { useDebtsStore } from "@/lib/debts/debts-store";
import { useProfileStore } from "@/lib/profile/profile-store";
import { useHabitsStore } from "@/lib/habits/habits-store";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import { getBacenNome } from "@/lib/mocks/bacen";
import { isGoalDraftSavable } from "@/lib/onboarding/save-goal-draft";

export function commitOnboardingToStores(onboarding: OnboardingState) {
  const { block1, block2, block3, block4 } = onboarding;

  useProfileStore.getState().updateProfile({
    nome: block1.nome,
    apelido: block1.apelido || block1.nome,
    nicho: block1.nicho,
    ja_vendeu_cold_call: block1.ja_vendeu_cold_call,
    google_agenda_ativo: block4.google_agenda_ativo,
    horario_ouro: block3.horario_ouro,
    horario_ouro_inicio: block3.horario_ouro_inicio,
    horario_ouro_fim: block3.horario_ouro_fim,
  });

  const goals = block2.goals
    .filter(isGoalDraftSavable)
    .map((g, i) => ({
      id: onboarding.savedGoalIds[i] ?? `g-onb-${i}-${Date.now()}`,
      categoria: g.categoria,
      titulo: g.titulo.trim(),
      detalhe_especifico: g.detalhe_especifico,
      motivo: g.motivo,
      prazo: g.prazo,
      valor_alvo: g.valor_alvo,
      valor_atual: 0,
      status: "em_andamento" as const,
      frase_afirmacao: g.frase_afirmacao,
      imagem_capa_url: g.imagem_capa_url,
      ordem: i,
    }));

  useGoalsStore.getState().setGoals(goals);
  useGoalsStore.getState().setActionSteps([]);

  if (block3.hasDebts && block3.debts.length > 0) {
    const debtsStore = useDebtsStore.getState();
    debtsStore.setDebts([]);
    block3.debts
      .filter((d) => d.credor_nome.trim() && d.valor_total > 0)
      .forEach((d) => debtsStore.addDebt(d));
  }

  block3.bankAccountIds.forEach((codigo) => {
    useTransactionsStore.getState().addBankAccount({
      nome: getBacenNome(codigo).split(" ")[0] ?? "Conta",
      instituicao: getBacenNome(codigo),
      instituicao_codigo: codigo,
      tipo: "corrente",
      cor: "#F4B71E",
      ativo: true,
    });
  });

  if (block4.hobbyIds.length > 0) {
    useHabitsStore.getState().setHabitsFromHobbyIds(block4.hobbyIds);
  }

  useProfileStore.getState().completeOnboarding();
}

export function buildOnboardingSummary(onboarding: OnboardingState): string {
  const goals = onboarding.block2.goals.filter((g) => g.titulo.trim()).length;
  const debts = onboarding.block3.hasDebts ? onboarding.block3.debts.length : 0;
  const debtTotal = onboarding.block3.debts.reduce((s, d) => s + d.valor_total, 0);
  const hobbies = onboarding.block4.hobbyIds.length;
  const nome = onboarding.block1.apelido || onboarding.block1.nome || "Piloto";

  return `${nome}, aqui está seu raio-x:
• ${goals} meta${goals !== 1 ? "s" : ""} mapeada${goals !== 1 ? "s" : ""}
• ${debts} dívida${debts !== 1 ? "s" : ""}${debtTotal > 0 ? ` — total R$ ${debtTotal.toLocaleString("pt-BR")}` : ""}
• ${hobbies} hobby${hobbies !== 1 ? "s" : ""} na pista
• Custo de vida: R$ ${onboarding.block3.custoVidaMensal.toLocaleString("pt-BR")}/mês`;
}
