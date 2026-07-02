"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import {
  applyDemoPilot,
  type DemoSeedMode,
} from "@/lib/seed/apply-demo-pilot";

export default function SeedPage() {
  const router = useRouter();

  useEffect(() => {
    const mode = new URLSearchParams(window.location.search).get("mode");
    const seedMode: DemoSeedMode = mode === "onboarding" ? "onboarding" : "cockpit";
    applyDemoPilot(seedMode);
    router.replace(seedMode === "onboarding" ? "/qualificacao/inicio" : "/cockpit");
  }, [router]);

  return (
    <div className="flex min-h-screen items-center justify-center p-6 text-center text-sm text-mute">
      Preparando pista demo…
    </div>
  );
}
