"use client";

import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useProfileStore } from "@/lib/profile/profile-store";
import { useOnboardingStore } from "@/lib/onboarding/onboarding-store";
import {
  isQualificacaoPath,
  QUALIFICACAO_INICIO,
  qualificacaoEtapaPath,
} from "@/lib/qualificacao/paths";

export function OnboardingGate({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const onboardingCompleto = useProfileStore(
    (s) => s.profile.onboarding_completo
  );
  const onboardingEtapa = useProfileStore(
    (s) => s.profile.onboarding_etapa_atual
  );
  const touchVisit = useProfileStore((s) => s.touchVisit);
  const largadaVista = useOnboardingStore((s) => s.onboarding.largadaVista);

  useEffect(() => {
    touchVisit();
  }, [touchVisit]);

  useEffect(() => {
    if (onboardingCompleto) return;
    if (isQualificacaoPath(pathname) || pathname === "/onboarding") return;

    const fresh = useProfileStore.getState().profile;
    if (!fresh.onboarding_completo) {
      const etapa = fresh.onboarding_etapa_atual || 1;
      const dest =
        !largadaVista && etapa === 1
          ? QUALIFICACAO_INICIO
          : qualificacaoEtapaPath(etapa);
      router.replace(dest);
    }
  }, [onboardingCompleto, pathname, router, largadaVista, onboardingEtapa]);

  if (
    !onboardingCompleto &&
    !isQualificacaoPath(pathname) &&
    pathname !== "/onboarding"
  ) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-[13px] text-mute">
        Preparando sua pista…
      </div>
    );
  }

  return <>{children}</>;
}
