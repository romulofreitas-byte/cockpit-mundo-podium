"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { QualificacaoFlow } from "@/components/onboarding/QualificacaoFlow";
import { useOnboardingStore } from "@/lib/onboarding/onboarding-store";
import { useProfileStore } from "@/lib/profile/profile-store";
import { QUALIFICACAO_INICIO } from "@/lib/qualificacao/paths";

type Props = {
  initialEtapa?: number;
};

export function QualificacaoPageClient({ initialEtapa }: Props) {
  const router = useRouter();
  const largadaVista = useOnboardingStore((s) => s.onboarding.largadaVista);
  const onboardingCompleto = useProfileStore((s) => s.profile.onboarding_completo);

  useEffect(() => {
    if (onboardingCompleto) {
      router.replace("/cockpit");
      return;
    }
    if (!largadaVista && (initialEtapa ?? 1) === 1) {
      router.replace(QUALIFICACAO_INICIO);
    }
  }, [largadaVista, initialEtapa, onboardingCompleto, router]);

  if (onboardingCompleto || (!largadaVista && (initialEtapa ?? 1) === 1)) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center text-[13px] text-mute">
        Preparando sua pista…
      </div>
    );
  }

  return <QualificacaoFlow initialEtapa={initialEtapa} />;
}
