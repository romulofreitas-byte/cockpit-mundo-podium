"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { useOnboardingStore } from "@/lib/onboarding/onboarding-store";
import { qualificacaoEtapaPath } from "@/lib/qualificacao/paths";

const LIGHT_COUNT = 5;
const LIGHT_ON_MS = 450;
const ALL_OFF_MS = 300;

export function OnboardingStart() {
  const router = useRouter();
  const markLargadaVista = useOnboardingStore((s) => s.markLargadaVista);
  const [activeLights, setActiveLights] = useState(0);
  const [sequenceDone, setSequenceDone] = useState(false);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    if (activeLights >= LIGHT_COUNT) {
      const offTimer = setTimeout(() => {
        setActiveLights(0);
        setSequenceDone(true);
      }, ALL_OFF_MS);
      return () => clearTimeout(offTimer);
    }

    const timer = setTimeout(() => {
      setActiveLights((n) => n + 1);
    }, LIGHT_ON_MS);

    return () => clearTimeout(timer);
  }, [activeLights]);

  function handleStart() {
    markLargadaVista();
    setExiting(true);
    setTimeout(() => {
      router.push(qualificacaoEtapaPath(1));
    }, 320);
  }

  return (
    <div
      className={`flex min-h-[70vh] flex-col items-center justify-center px-6 text-center transition-all duration-320 ease-out ${
        exiting ? "translate-y-2 opacity-0" : "translate-y-0 opacity-100"
      }`}
    >
      <div className="mb-10 flex items-center gap-3 sm:gap-4">
        {Array.from({ length: LIGHT_COUNT }).map((_, i) => (
          <span
            key={i}
            className="h-4 w-4 rounded-full border border-gold/40 bg-gold/20 transition-opacity duration-300 sm:h-5 sm:w-5"
            style={{
              opacity: !sequenceDone && i < activeLights ? 1 : 0.2,
            }}
            aria-hidden
          />
        ))}
      </div>

      <h1 className="max-w-md text-[clamp(24px,5vw,36px)] font-extrabold leading-tight tracking-tight text-ink">
        Antes do Cockpit, mapeamos sua pista.
      </h1>
      <p className="mt-4 max-w-sm text-[14px] leading-relaxed text-mute">
        Cinco blocos rápidos — identidade, metas, finanças, rotina e seu raio-x final.
        Depois disso, o Cockpit já abre com seus dados.
      </p>

      <div className="mt-10">
        <PodiumCta onClick={handleStart} disabled={!sequenceDone}>
          Dar a largada
        </PodiumCta>
      </div>
    </div>
  );
}
