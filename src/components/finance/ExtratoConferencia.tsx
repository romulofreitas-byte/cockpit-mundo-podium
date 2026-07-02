"use client";

import { useMemo } from "react";
import { FeedRow } from "@/components/podium/FeedRow";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import { formatCurrency } from "@/lib/utils/format";
import type { StagingLine, Transaction } from "@/lib/types";
import { cn } from "@/lib/utils";

function groupLabel(group: StagingLine["group"]) {
  if (group === "nova") return "Novas";
  if (group === "duplicata") return "Possíveis duplicatas";
  return "Ignoradas";
}

function StagingRow({
  line,
  match,
  onUpdate,
}: {
  line: StagingLine;
  match?: Transaction;
  onUpdate: (patch: Partial<StagingLine>) => void;
}) {
  const isDup = line.group === "duplicata";

  return (
    <div className="border-t border-line py-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-[13px] text-ink">{line.descricao}</p>
          <p className="mt-1 text-[9.5px] font-medium uppercase tracking-[0.12em] text-mute">
            {new Date(line.data + "T12:00:00").toLocaleDateString("pt-BR")} ·{" "}
            {line.tipo === "entrada" ? "entrada" : "saída"}
            {line.dedupeReason && (
              <> · {line.dedupeReason === "fuzzy" ? "possível duplicata" : "match forte"}</>
            )}
          </p>
          {isDup && match && (
            <p className="mt-2 text-[11px] text-mute">
              Já registrado: <span className="text-ink">{match.descricao}</span> (
              {formatCurrency(match.valor)}) — origem {match.origem}
            </p>
          )}
        </div>
        <span
          className={cn(
            "shrink-0 text-[13px] font-extrabold tabular-nums",
            line.tipo === "entrada" ? "text-green" : "text-red"
          )}
        >
          {line.tipo === "entrada" ? "+" : "−"}
          {formatCurrency(line.valor)}
        </span>
      </div>

      {line.group !== "ignorada" && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <select
            value={line.categoria}
            onChange={(e) => onUpdate({ categoria: e.target.value })}
            className="podium-field max-w-[160px] py-1.5 text-[12px]"
          >
            {[
              "Alimentação",
              "Transporte",
              "Combustível",
              "Saúde",
              "Assinaturas",
              "Contas",
              "Lazer",
              "Salário",
              "Outros",
            ].map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {isDup && (
            <div className="flex gap-1">
              <button
                type="button"
                onClick={() => onUpdate({ action: "merge" })}
                className={cn(
                  "rounded-full border px-3 py-1 text-[11px]",
                  line.action === "merge"
                    ? "border-gold text-gold"
                    : "border-line text-mute"
                )}
              >
                Mesclar
              </button>
              <button
                type="button"
                onClick={() => onUpdate({ action: "import" })}
                className={cn(
                  "rounded-full border px-3 py-1 text-[11px]",
                  line.action === "import"
                    ? "border-gold text-gold"
                    : "border-line text-mute"
                )}
              >
                Importar mesmo assim
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export function ExtratoConferencia({
  bancoId,
  arquivoNome,
  onBack,
}: {
  bancoId: string;
  arquivoNome: string;
  onBack: () => void;
}) {
  const staging = useTransactionsStore((s) => s.staging);
  const transactions = useTransactionsStore((s) => s.transactions);
  const updateStagingLine = useTransactionsStore((s) => s.updateStagingLine);
  const confirmImport = useTransactionsStore((s) => s.confirmImport);

  const groups = useMemo(() => {
    const order: StagingLine["group"][] = ["nova", "duplicata", "ignorada"];
    return order.map((g) => ({
      group: g,
      lines: staging?.filter((l) => l.group === g) ?? [],
    }));
  }, [staging]);

  if (!staging) return null;

  const toImport =
    staging.filter((l) => l.action === "import" && l.group === "nova").length +
    staging.filter((l) => l.action === "merge" && l.group === "duplicata").length;

  return (
    <div className="space-y-10">
      <header>
        <Eyebrow>Conferência do extrato</Eyebrow>
        <p className="mt-4 text-[13px] text-mute">
          {arquivoNome} — revise antes de confirmar. O arquivo cru fica só para
          auditoria; você pode apagar depois.
        </p>
        <div className="mt-4 flex flex-wrap gap-4 text-[11px] text-mute">
          <span>
            <strong className="text-ink">{staging.filter((l) => l.group === "nova").length}</strong>{" "}
            novas
          </span>
          <span>
            <strong className="text-gold">
              {staging.filter((l) => l.group === "duplicata").length}
            </strong>{" "}
            possíveis duplicatas
          </span>
          <span>
            <strong className="text-ink">
              {staging.filter((l) => l.group === "ignorada").length}
            </strong>{" "}
            ignoradas
          </span>
        </div>
      </header>

      {groups.map(
        ({ group, lines }) =>
          lines.length > 0 && (
            <section key={group}>
              <Eyebrow className="mb-2">
                {groupLabel(group)} ({lines.length})
              </Eyebrow>
              <div>
                {lines.map((line) => (
                  <StagingRow
                    key={line.id}
                    line={line}
                    match={transactions.find((t) => t.id === line.matchTransactionId)}
                    onUpdate={(patch) => updateStagingLine(line.id, patch)}
                  />
                ))}
              </div>
            </section>
          )
      )}

      <div className="flex flex-wrap gap-3">
        <PodiumCta
          onClick={() => {
            confirmImport(bancoId, arquivoNome);
            onBack();
          }}
        >
          Confirmar {toImport} lançamentos
        </PodiumCta>
        <button
          type="button"
          onClick={onBack}
          className="text-[12px] text-mute underline-offset-2 hover:text-ink hover:underline"
        >
          Cancelar
        </button>
      </div>
    </div>
  );
}
