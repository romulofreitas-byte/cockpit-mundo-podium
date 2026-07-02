import { QualificacaoPageClient } from "@/components/onboarding/QualificacaoPageClient";

type PageProps = {
  searchParams: Promise<{ etapa?: string }>;
};

export default async function QualificacaoPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const etapa = params.etapa ? Number.parseInt(params.etapa, 10) : undefined;

  return (
    <QualificacaoPageClient
      initialEtapa={Number.isFinite(etapa) ? etapa : undefined}
    />
  );
}
