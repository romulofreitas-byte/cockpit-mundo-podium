"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { OnboardingBlock, OnboardingState } from "@/lib/types";
import { useProfileStore } from "@/lib/profile/profile-store";
import { normalizeGoalCategoria } from "@/lib/goal-categories";

const emptyOnboarding: OnboardingState = {
  currentBlock: 1,
  skippedBlocks: [],
  block1: {
    nome: "",
    apelido: "",
    nicho: "",
    ja_vendeu_cold_call: false,
  },
  block2: { goals: [] },
  block3: {
    hasDebts: false,
    debts: [],
    bankAccountIds: [],
    custoVidaMensal: 0,
    creditCardIds: [],
    horario_ouro: "09:00",
    horario_ouro_inicio: "09:00",
    horario_ouro_fim: "12:00",
  },
  block4: {
    hobbyIds: [],
    google_agenda_ativo: false,
  },
  largadaVista: false,
  savedGoalIds: {},
};

function syncEtapa(block: OnboardingBlock) {
  useProfileStore.getState().setOnboardingEtapa(block);
}

interface OnboardingStoreState {
  onboarding: OnboardingState;
  setBlock: (block: OnboardingBlock) => void;
  skipBlock: (block: OnboardingBlock) => void;
  updateBlock1: (patch: Partial<OnboardingState["block1"]>) => void;
  updateBlock2: (patch: Partial<OnboardingState["block2"]>) => void;
  updateBlock3: (patch: Partial<OnboardingState["block3"]>) => void;
  updateBlock4: (patch: Partial<OnboardingState["block4"]>) => void;
  markLargadaVista: () => void;
  setSavedGoalId: (index: number, goalId: string) => void;
  resetOnboarding: () => void;
}

export const useOnboardingStore = create<OnboardingStoreState>()(
  persist(
    (set) => ({
      onboarding: emptyOnboarding,

      setBlock: (block) => {
        syncEtapa(block);
        set((s) => ({
          onboarding: { ...s.onboarding, currentBlock: block },
        }));
      },

      skipBlock: (block) => {
        const next = Math.min(5, block + 1) as OnboardingBlock;
        syncEtapa(next);
        set((s) => ({
          onboarding: {
            ...s.onboarding,
            skippedBlocks: s.onboarding.skippedBlocks.includes(block)
              ? s.onboarding.skippedBlocks
              : [...s.onboarding.skippedBlocks, block],
            currentBlock: next,
          },
        }));
      },

      updateBlock1: (patch) =>
        set((s) => ({
          onboarding: {
            ...s.onboarding,
            block1: { ...s.onboarding.block1, ...patch },
          },
        })),

      updateBlock2: (patch) =>
        set((s) => ({
          onboarding: {
            ...s.onboarding,
            block2: { ...s.onboarding.block2, ...patch },
          },
        })),

      updateBlock3: (patch) =>
        set((s) => ({
          onboarding: {
            ...s.onboarding,
            block3: { ...s.onboarding.block3, ...patch },
          },
        })),

      updateBlock4: (patch) =>
        set((s) => ({
          onboarding: {
            ...s.onboarding,
            block4: { ...s.onboarding.block4, ...patch },
          },
        })),

      markLargadaVista: () =>
        set((s) => ({
          onboarding: { ...s.onboarding, largadaVista: true },
        })),

      setSavedGoalId: (index, goalId) =>
        set((s) => ({
          onboarding: {
            ...s.onboarding,
            savedGoalIds: { ...s.onboarding.savedGoalIds, [index]: goalId },
          },
        })),

      resetOnboarding: () => set({ onboarding: emptyOnboarding }),
    }),
    {
      name: "podium-onboarding",
      merge: (persisted, current) => {
        const p = persisted as Partial<OnboardingStoreState> | undefined;
        if (!p?.onboarding) return current;
        const ob = p.onboarding as Partial<OnboardingState> & {
          block4?: { hobbyIds?: string[]; google_agenda_ativo?: boolean; horario_ouro?: string };
        };
        const legacyHorario = ob.block4?.horario_ouro ?? "09:00";
        const goals = (ob.block2?.goals ?? []).map((g) => ({
          ...g,
          categoria: normalizeGoalCategoria(g.categoria),
        }));
        return {
          ...current,
          onboarding: {
            ...emptyOnboarding,
            ...ob,
            block2: {
              ...emptyOnboarding.block2,
              ...ob.block2,
              goals,
            },
            block3: {
              ...emptyOnboarding.block3,
              ...ob.block3,
              horario_ouro: ob.block3?.horario_ouro ?? legacyHorario,
              horario_ouro_inicio: ob.block3?.horario_ouro_inicio ?? legacyHorario,
              horario_ouro_fim: ob.block3?.horario_ouro_fim ?? "12:00",
            },
            block4: {
              ...emptyOnboarding.block4,
              hobbyIds: ob.block4?.hobbyIds ?? [],
              google_agenda_ativo: ob.block4?.google_agenda_ativo ?? false,
            },
            largadaVista: ob.largadaVista ?? false,
            savedGoalIds: ob.savedGoalIds ?? {},
          },
        };
      },
    }
  )
);
