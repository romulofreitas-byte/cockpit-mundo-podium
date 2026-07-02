"use client";

import { mockGoals } from "@/lib/mocks/goals";
import { mockHabits, mockHabitLogs } from "@/lib/mocks/habits";
import { mockTasks } from "@/lib/mocks/tasks";
import { mockBankAccounts, mockTransactions } from "@/lib/mocks/transactions";
import { useDebtsStore } from "@/lib/debts/debts-store";
import { useGoalsStore } from "@/lib/goals/goals-store";
import { useHabitsStore } from "@/lib/habits/habits-store";
import { useOnboardingStore } from "@/lib/onboarding/onboarding-store";
import { useProfileStore } from "@/lib/profile/profile-store";
import { useTasksStore } from "@/lib/tasks/tasks-store";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import type { OnboardingState } from "@/lib/types";

const demoOnboarding: OnboardingState = {
  currentBlock: 5,
  skippedBlocks: [],
  block1: {
    nome: "Rômulo",
    apelido: "Rômulo",
    nicho: "Vendas B2B",
    ja_vendeu_cold_call: true,
  },
  block2: {
    goals: mockGoals.map((g) => ({
      categoria: g.categoria,
      titulo: g.titulo,
      detalhe_especifico: g.detalhe_especifico ?? "",
      motivo: g.motivo ?? "",
      prazo: g.prazo,
      valor_alvo: g.valor_alvo,
      frase_afirmacao: g.frase_afirmacao ?? "",
      imagem_capa_url: g.imagem_capa_url ?? null,
    })),
  },
  block3: {
    hasDebts: true,
    debts: [
      {
        tipo: "cartao",
        credor_nome: "Nubank",
        valor_total: 4200,
        numero_parcelas: 12,
        valor_parcela: 350,
        data_inicio: "2026-01-15",
        meta_quitacao: "2026-12-31",
      },
    ],
    bankAccountIds: ["260", "341"],
    custoVidaMensal: 4500,
    creditCardIds: [],
    horario_ouro: "09:00",
    horario_ouro_inicio: "09:00",
    horario_ouro_fim: "12:00",
  },
  block4: {
    hobbyIds: ["corrida", "musculacao", "leitura"],
    google_agenda_ativo: true,
  },
  largadaVista: true,
  savedGoalIds: { 0: "g1", 1: "g2", 2: "g3" },
};

export type DemoSeedMode = "cockpit" | "onboarding";

export function applyDemoPilot(mode: DemoSeedMode = "cockpit") {
  useOnboardingStore.setState({ onboarding: demoOnboarding });

  useProfileStore.getState().updateProfile({
    nome: demoOnboarding.block1.nome,
    apelido: demoOnboarding.block1.apelido,
    nicho: demoOnboarding.block1.nicho,
    ja_vendeu_cold_call: demoOnboarding.block1.ja_vendeu_cold_call,
    google_agenda_ativo: demoOnboarding.block4.google_agenda_ativo,
    horario_ouro: demoOnboarding.block3.horario_ouro,
    horario_ouro_inicio: demoOnboarding.block3.horario_ouro_inicio,
    horario_ouro_fim: demoOnboarding.block3.horario_ouro_fim,
    acesso_cockpit_vendas: false,
  });

  useGoalsStore.getState().setGoals(mockGoals);
  useGoalsStore.getState().setActionSteps([]);

  useDebtsStore.getState().setDebts([
    {
      id: "debt-demo-1",
      tipo: "cartao",
      credor_nome: "Nubank",
      valor_total: 4200,
      valor_pago: 700,
      numero_parcelas: 12,
      parcelas_pagas: 2,
      valor_parcela: 350,
      status: "ativa",
      data_inicio: "2026-01-15",
      meta_quitacao: "2026-12-31",
    },
  ]);

  useHabitsStore.setState({ habits: mockHabits, logs: mockHabitLogs });
  useTasksStore.getState().setTasks(mockTasks);
  useTransactionsStore.setState({
    transactions: mockTransactions,
    bankAccounts: mockBankAccounts,
    creditCards: [],
  });

  if (mode === "cockpit") {
    useProfileStore.getState().completeOnboarding();
  } else {
    useProfileStore.getState().updateProfile({
      onboarding_completo: false,
      onboarding_etapa_atual: 1,
    });
    useOnboardingStore.setState({
      onboarding: { ...demoOnboarding, currentBlock: 1, largadaVista: false },
    });
  }
}
