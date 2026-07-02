import type { ParsedExtratoLine, TransactionType } from "@/lib/types";

export interface CsvColumnMap {
  data: number;
  valor: number;
  descricao: number;
  tipo?: number;
}

function parseBrDate(raw: string): string {
  const br = raw.match(/(\d{2})\/(\d{2})\/(\d{4})/);
  if (br) return `${br[3]}-${br[2]}-${br[1]}`;
  const iso = raw.match(/(\d{4})-(\d{2})-(\d{2})/);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  return new Date().toISOString().split("T")[0];
}

function parseBrNumber(raw: string): number {
  const cleaned = raw.replace(/[^\d,.-]/g, "").replace(/\./g, "").replace(",", ".");
  return Math.abs(parseFloat(cleaned) || 0);
}

function inferTipo(raw: string, valorCol?: string): TransactionType {
  const text = `${raw} ${valorCol ?? ""}`.toLowerCase();
  if (/credito|crédito|entrada|receb/i.test(text)) return "entrada";
  if (valorCol && valorCol.includes("-")) return "saida";
  return "saida";
}

export function detectCsvColumns(headerLine: string): CsvColumnMap | null {
  const cols = headerLine.split(/[;,]/).map((c) => c.trim().toLowerCase());
  const dataIdx = cols.findIndex((c) => /data|date/.test(c));
  const valorIdx = cols.findIndex((c) => /valor|amount|value/.test(c));
  const descIdx = cols.findIndex((c) => /desc|hist|memo|lancamento|lançamento/.test(c));
  const tipoIdx = cols.findIndex((c) => /tipo|type|deb|cred/.test(c));

  if (dataIdx < 0 || valorIdx < 0 || descIdx < 0) return null;

  return {
    data: dataIdx,
    valor: valorIdx,
    descricao: descIdx,
    tipo: tipoIdx >= 0 ? tipoIdx : undefined,
  };
}

export function parseCsv(
  content: string,
  map: CsvColumnMap
): ParsedExtratoLine[] {
  const lines = content.split(/\r?\n/).filter((l) => l.trim());
  if (lines.length < 2) return [];

  const rows = lines.slice(1);
  const parsed: ParsedExtratoLine[] = [];

  for (const row of rows) {
    const cols = row.split(/[;,]/).map((c) => c.trim());
    const dataRaw = cols[map.data];
    const valorRaw = cols[map.valor];
    const descricao = cols[map.descricao] ?? "Lançamento";
    if (!dataRaw || !valorRaw) continue;

    const valor = parseBrNumber(valorRaw);
    if (valor <= 0) continue;

    const tipo =
      map.tipo !== undefined
        ? inferTipo(cols[map.tipo], valorRaw)
        : inferTipo(descricao, valorRaw);

    parsed.push({
      data: parseBrDate(dataRaw),
      valor,
      tipo,
      descricao,
      raw: { dataRaw, valorRaw, descricao },
    });
  }

  return parsed;
}
