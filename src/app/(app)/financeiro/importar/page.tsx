"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { ExtratoConferencia } from "@/components/finance/ExtratoConferencia";
import {
  useBankAccounts,
  useTransactionsStore,
} from "@/lib/finance/transactions-store";
import { buildDemoOfxContent } from "@/lib/mocks/transactions";
import type { ExtratoFormato } from "@/lib/types";
import { cn } from "@/lib/utils";

export default function ImportarExtratoPage() {
  const router = useRouter();
  const banks = useBankAccounts();
  const transactions = useTransactionsStore((s) => s.transactions);
  const setStaging = useTransactionsStore((s) => s.setStaging);
  const staging = useTransactionsStore((s) => s.staging);

  const [bancoId, setBancoId] = useState(banks[0]?.id ?? "");
  const [formato, setFormato] = useState<ExtratoFormato>("ofx");
  const [arquivoNome, setArquivoNome] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function processFile(file: File) {
    setLoading(true);
    setError("");
    setArquivoNome(file.name);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("formato", formato);
    formData.append("existing", JSON.stringify(transactions));

    try {
      const res = await fetch("/api/finance/import", {
        method: "POST",
        body: formData,
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error ?? "Erro ao processar");
      setStaging(data.staging);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Falha no parse");
      setStaging(null);
    } finally {
      setLoading(false);
    }
  }

  async function loadDemoOfx() {
    setLoading(true);
    setError("");
    setArquivoNome("demo-extrato.ofx");
    setFormato("ofx");

    const blob = new Blob([buildDemoOfxContent()], { type: "application/x-ofx" });
    await processFile(new File([blob], "demo-extrato.ofx"));
  }

  if (staging) {
    return (
      <ExtratoConferencia
        bancoId={bancoId}
        arquivoNome={arquivoNome}
        onBack={() => router.push("/financeiro")}
      />
    );
  }

  return (
    <div className="space-y-10">
      <header>
        <Eyebrow>Subir extrato</Eyebrow>
        <p className="mt-4 max-w-lg text-[13px] leading-relaxed text-mute">
          O arquivo é processado no servidor. Nada é gravado sem sua conferência.
          Dados sensíveis não vão para log.
        </p>
      </header>

      <section className="space-y-4">
        <label className="block text-[11px] uppercase tracking-wider text-mute">
          Conta bancária
        </label>
        <select
          value={bancoId}
          onChange={(e) => setBancoId(e.target.value)}
          className="podium-field w-full max-w-sm"
        >
          {banks.map((b) => (
            <option key={b.id} value={b.id}>
              {b.nome} · {b.instituicao}
            </option>
          ))}
        </select>
      </section>

      <section className="space-y-3">
        <label className="block text-[11px] uppercase tracking-wider text-mute">
          Formato
        </label>
        <div className="flex flex-wrap gap-2">
          {(["ofx", "csv", "pdf"] as const).map((f) => (
            <button
              key={f}
              type="button"
              disabled={f === "pdf"}
              onClick={() => setFormato(f)}
              className={cn(
                "rounded-full border px-4 py-2 text-[12px] uppercase",
                formato === f
                  ? "border-gold text-gold"
                  : "border-line text-mute",
                f === "pdf" && "opacity-40"
              )}
            >
              {f}
              {f === "pdf" && " · em breve"}
            </button>
          ))}
        </div>
      </section>

      <section className="space-y-4">
        <label className="block text-[11px] uppercase tracking-wider text-mute">
          Arquivo
        </label>
        <input
          type="file"
          accept={formato === "ofx" ? ".ofx,.xml" : ".csv"}
          disabled={loading}
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void processFile(f);
          }}
          className="block w-full max-w-sm text-[13px] text-mute file:mr-4 file:rounded-md file:border-0 file:bg-gold/15 file:px-4 file:py-2 file:text-[12px] file:font-extrabold file:text-gold"
        />

        {loading && (
          <div className="space-y-2">
            <div className="h-2 w-full animate-pulse rounded bg-white/[0.06]" />
            <p className="text-[12px] text-mute">Lendo extrato na pista…</p>
          </div>
        )}

        {error && <p className="text-[13px] text-red">{error}</p>}
      </section>

      <div className="space-y-3 border-t border-line pt-8">
        <p className="text-[12px] text-mute">
          Demo: registre &quot;gastei 500 no mercado&quot; no Agente e suba o OFX
          de exemplo — o app reconhece e não duplica.
        </p>
        <PodiumCta onClick={() => void loadDemoOfx()} disabled={loading}>
          Carregar OFX de demonstração
        </PodiumCta>
      </div>
    </div>
  );
}
