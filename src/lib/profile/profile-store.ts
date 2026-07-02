"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Profile } from "@/lib/types";

const defaultProfile: Profile = {
  nome: "",
  apelido: "",
  nicho: "",
  ja_vendeu_cold_call: false,
  acesso_cockpit_vendas: false,
  onboarding_completo: false,
  onboarding_etapa_atual: 1,
  google_agenda_ativo: false,
  horario_ouro: "09:00",
  horario_ouro_inicio: "09:00",
  horario_ouro_fim: "12:00",
};

interface ProfileState {
  profile: Profile;
  updateProfile: (patch: Partial<Profile>) => void;
  setOnboardingEtapa: (etapa: number) => void;
  completeOnboarding: () => void;
  touchVisit: () => void;
}

export const useProfileStore = create<ProfileState>()(
  persist(
    (set) => ({
      profile: defaultProfile,

      updateProfile: (patch) =>
        set((s) => ({ profile: { ...s.profile, ...patch } })),

      setOnboardingEtapa: (etapa) =>
        set((s) => ({
          profile: {
            ...s.profile,
            onboarding_etapa_atual: Math.min(5, Math.max(1, etapa)),
          },
        })),

      completeOnboarding: () =>
        set((s) => ({
          profile: {
            ...s.profile,
            onboarding_completo: true,
            onboarding_etapa_atual: 5,
          },
        })),

      touchVisit: () =>
        set((s) => ({
          profile: {
            ...s.profile,
            ultima_visita: new Date().toISOString(),
          },
        })),
    }),
    { name: "podium-profile" }
  )
);

export function useProfile() {
  return useProfileStore((s) => s.profile);
}
