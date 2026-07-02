"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { OnboardingStart } from "@/components/onboarding/OnboardingStart";
import { useOnboardingStore } from "@/lib/onboarding/onboarding-store";
import { useProfileStore } from "@/lib/profile/profile-store";
import { qualificacaoEtapaPath } from "@/lib/qualificacao/paths";

export function QualificacaoInicioClient() {
  const router = useRouter();
  const largadaVista = useOnboardingStore((s) => s.onboarding.largadaVista);
  const etapa = useProfileStore((s) => s.profile.onboarding_etapa_atual);
  const onboardingCompleto = useProfileStore((s) => s.profile.onboarding_completo);

  useEffect(() => {
    if (onboardingCompleto) {
      router.replace("/cockpit");
      return;
    }
    if (largadaVista || etapa > 1) {
      router.replace(qualificacaoEtapaPath(etapa));
    }
  }, [largadaVista, etapa, onboardingCompleto, router]);

  if (largadaVista || etapa > 1 || onboardingCompleto) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-[13px] text-mute">
        Preparando sua pista…
      </div>
    );
  }

  return <OnboardingStart />;
}
