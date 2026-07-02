import { buildFingerprint } from "@/lib/finance/fingerprint";
import { suggestCategory } from "@/lib/finance/categorize";
import type {
  DedupeReason,
  ParsedExtratoLine,
  StagingAction,
  StagingGroup,
  StagingLine,
  Transaction,
} from "@/lib/types";

function normalizeDesc(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s]/g, " ");
}

function descSimilarity(a: string, b: string): number {
  const wa = new Set(
    normalizeDesc(a)
      .split(/\s+/)
      .filter((w) => w.length > 2)
  );
  const wb = new Set(
    normalizeDesc(b)
      .split(/\s+/)
      .filter((w) => w.length > 2)
  );
  if (wa.size === 0 || wb.size === 0) return 0;
  let intersect = 0;
  wa.forEach((w) => {
    if (wb.has(w)) intersect++;
  });
  return intersect / Math.max(wa.size, wb.size);
}

function daysBetween(a: string, b: string): number {
  const da = new Date(a + "T12:00:00");
  const db = new Date(b + "T12:00:00");
  return Math.abs(Math.round((da.getTime() - db.getTime()) / 86400000));
}

function isNonTransactionLine(descricao: string): boolean {
  return /saldo anterior|saldo do dia|total de|cabecalho|header|sdo cta/i.test(
    descricao
  );
}

function findMatch(
  line: ParsedExtratoLine,
  existing: Transaction[]
): { id: string; reason: DedupeReason } | null {
  const fp = buildFingerprint(line.data, line.valor, line.tipo);

  if (line.fitid) {
    const fitidMatch = existing.find(
      (t) => t.fitid && t.fitid === line.fitid
    );
    if (fitidMatch) return { id: fitidMatch.id, reason: "fitid" };
  }

  const strong = existing.find(
    (t) =>
      t.fingerprint === fp &&
      (t.origem === "agente" || t.origem === "manual")
  );
  if (strong) return { id: strong.id, reason: "strong" };

  for (const t of existing) {
    if (t.tipo !== line.tipo) continue;
    if (Math.abs(t.valor - line.valor) > 0.01) continue;
    if (daysBetween(t.data, line.data) > 2) continue;
    if (descSimilarity(t.descricao, line.descricao) >= 0.35) {
      return { id: t.id, reason: "fuzzy" };
    }
  }

  return null;
}

export function buildStagingLines(
  parsed: ParsedExtratoLine[],
  existing: Transaction[]
): StagingLine[] {
  return parsed.map((line, i) => {
    const fingerprint = buildFingerprint(line.data, line.valor, line.tipo);

    if (isNonTransactionLine(line.descricao)) {
      return {
        id: `staging-${i}`,
        group: "ignorada" as StagingGroup,
        data: line.data,
        valor: line.valor,
        tipo: line.tipo,
        descricao: line.descricao,
        categoria: suggestCategory(line.descricao),
        fingerprint,
        fitid: line.fitid,
        action: "skip" as StagingAction,
        raw: line.raw,
      };
    }

    const match = findMatch(line, existing);

    if (match?.reason === "fitid") {
      return {
        id: `staging-${i}`,
        group: "ignorada",
        data: line.data,
        valor: line.valor,
        tipo: line.tipo,
        descricao: line.descricao,
        categoria: suggestCategory(line.descricao),
        fingerprint,
        fitid: line.fitid,
        action: "skip",
        matchTransactionId: match.id,
        dedupeReason: "fitid",
        raw: line.raw,
      };
    }

    if (match) {
      return {
        id: `staging-${i}`,
        group: "duplicata",
        data: line.data,
        valor: line.valor,
        tipo: line.tipo,
        descricao: line.descricao,
        categoria: suggestCategory(line.descricao),
        fingerprint,
        fitid: line.fitid,
        action: "merge",
        matchTransactionId: match.id,
        dedupeReason: match.reason,
        raw: line.raw,
      };
    }

    return {
      id: `staging-${i}`,
      group: "nova",
      data: line.data,
      valor: line.valor,
      tipo: line.tipo,
      descricao: line.descricao,
      categoria: suggestCategory(line.descricao),
      fingerprint,
      fitid: line.fitid,
      action: "import",
      raw: line.raw,
    };
  });
}

export function countUnconfirmedByBank(transactions: Transaction[]): number {
  return transactions.filter(
    (t) =>
      t.status_conciliacao === "pendente" &&
      (t.origem === "agente" || t.origem === "manual")
  ).length;
}
