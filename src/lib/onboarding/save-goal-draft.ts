"use client";

import type { GoalDraft } from "@/components/onboarding/GoalFormFields";
import { useGoalsStore } from "@/lib/goals/goals-store";

export function isGoalDraftSavable(draft: GoalDraft) {
  return draft.titulo.trim().length > 0;
}

export function persistGoalDraft(
  draft: GoalDraft,
  existingId?: string
): string {
  const goalsStore = useGoalsStore.getState();
  const payload = {
    categoria: draft.categoria,
    titulo: draft.titulo.trim(),
    detalhe_especifico: draft.detalhe_especifico,
    motivo: draft.motivo,
    prazo: draft.prazo,
    valor_alvo: draft.valor_alvo,
    valor_atual: 0,
    status: "em_andamento" as const,
    frase_afirmacao: draft.frase_afirmacao,
    imagem_capa_url: draft.imagem_capa_url,
  };

  if (existingId) {
    goalsStore.updateGoal(existingId, payload);
    return existingId;
  }

  return goalsStore.addGoal(payload);
}
