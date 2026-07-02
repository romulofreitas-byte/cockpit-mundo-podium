"use client";

import { usePathname } from "next/navigation";
import { PageTransition } from "@/components/podium/PageTransition";
import { FinanceQuickAdd } from "@/components/finance/FinanceQuickAdd";
import { OnboardingGate } from "@/components/onboarding/OnboardingGate";
import { Sidebar } from "@/components/layout/Sidebar";
import { TabBar } from "@/components/layout/TabBar";
import { isQualificacaoPath } from "@/lib/qualificacao/paths";

export function ClientAppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isQualificacao =
    isQualificacaoPath(pathname) || pathname === "/onboarding";

  if (isQualificacao) {
    return (
      <main className="mx-auto min-h-screen max-w-lg px-5 pb-10 pt-8 md:max-w-2xl lg:max-w-5xl lg:px-14 lg:pt-12">
        <PageTransition>
          <OnboardingGate>{children}</OnboardingGate>
        </PageTransition>
      </main>
    );
  }

  return (
    <>
      <Sidebar />
      <div className="lg:pl-[228px]">
        <main className="mx-auto min-h-screen max-w-lg px-5 pb-28 pt-8 md:max-w-2xl lg:max-w-5xl lg:px-14 lg:pb-10 lg:pt-12">
          <PageTransition>
            <OnboardingGate>{children}</OnboardingGate>
          </PageTransition>
        </main>
        <TabBar />
        <FinanceQuickAdd />
      </div>
    </>
  );
}
