"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { TelemetryChart } from "@/components/podium/TelemetryChart";
import { mockPiloto } from "@/lib/mocks/piloto";

const GHOST_TELEMETRY = [
  { value: 2, label: "seg" },
  { value: 5, label: "ter" },
  { value: 8, label: "qua" },
  { value: 12, label: "qui" },
  { value: 18, label: "sex" },
  { value: 24, label: "sáb" },
  { value: 30, label: "dom", isPeak: true },
];

const PREVIEW_INSTRUMENTS = [
  { label: "Discagens hoje", value: "—" },
  { label: "Reuniões agendadas", value: "—" },
  { label: "Pipeline", value: "—" },
];

export default function VendasPage() {
  const [hasAccess, setHasAccess] = useState(mockPiloto.acesso_cockpit_vendas);

  if (hasAccess) {
    return (
      <div className="space-y-14">
        <header>
          <Eyebrow>Cold Call · cockpit</Eyebrow>
          <h1 className="podium-greeting mt-3 text-ink">Em breve.</h1>
          <p className="mt-4 max-w-md text-[13px] text-mute">
            Contador de discagens, placar de pipeline e follow-up — chegando na pista.
          </p>
        </header>

        <div className="grid gap-px border border-line md:grid-cols-3">
          {PREVIEW_INSTRUMENTS.map((item) => (
            <div
              key={item.label}
              className="bg-gradient-to-b from-white/[0.02] to-transparent px-6 py-8"
            >
              <p className="text-[10px] uppercase tracking-[0.14em] text-mute">
                {item.label}
              </p>
              <p className="mt-2 font-extrabold text-[27px] tabular-nums text-mute-2">
                {item.value}
              </p>
              <p className="mt-2 text-[9.5px] uppercase tracking-[0.12em] text-mute">
                em breve
              </p>
            </div>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setHasAccess(false)}
          className="text-[11px] text-mute underline"
        >
          [Dev] Remover acesso
        </button>
      </div>
    );
  }

  return (
    <div className="relative space-y-14 overflow-hidden">
      <div className="pointer-events-none absolute inset-x-0 top-24 -z-10 opacity-30">
        <TelemetryChart data={GHOST_TELEMETRY} ghost />
      </div>

      <header className="relative">
        <Eyebrow>Cold Call · Acelerador</Eyebrow>
        <h1 className="podium-greeting mt-6 max-w-xl text-ink">
          Se você vive de marcar reunião, seu lugar é aqui.
        </h1>
        <p className="mt-6 max-w-md text-[13px] leading-relaxed text-mute">
          Cockpit de prospecção destravado para quem está no Acelerador/Plataforma.
          Discagens, pipeline e follow-up na mesma pista.
        </p>
      </header>

      <PodiumCta href="https://mundopodium.com.br" className="relative">
        Entrar na casa
      </PodiumCta>

      <button
        type="button"
        onClick={() => setHasAccess(true)}
        className="text-[11px] text-mute underline"
      >
        [Dev] Simular acesso
      </button>
    </div>
  );
}
