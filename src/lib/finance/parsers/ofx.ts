import type { ParsedExtratoLine, TransactionType } from "@/lib/types";

function extractTag(block: string, tag: string): string | undefined {
  const re = new RegExp(`<${tag}>([^<\\n]+)`, "i");
  const m = block.match(re);
  return m?.[1]?.trim();
}

function parseOfxDate(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 8);
  if (digits.length < 8) return new Date().toISOString().split("T")[0];
  return `${digits.slice(0, 4)}-${digits.slice(4, 6)}-${digits.slice(6, 8)}`;
}

function parseAmount(raw: string): { valor: number; tipo: TransactionType } {
  const n = parseFloat(raw.replace(",", "."));
  if (Number.isNaN(n)) return { valor: 0, tipo: "saida" };
  if (n >= 0) return { valor: n, tipo: "entrada" };
  return { valor: Math.abs(n), tipo: "saida" };
}

export function parseOfx(content: string): ParsedExtratoLine[] {
  const normalized = content.replace(/\r\n/g, "\n");
  const blocks = normalized.split(/<STMTTRN>/i).slice(1);
  const lines: ParsedExtratoLine[] = [];

  for (const block of blocks) {
    const end = block.indexOf("</STMTTRN>");
    const chunk = end >= 0 ? block.slice(0, end) : block;
    const amountRaw = extractTag(chunk, "TRNAMT");
    const dateRaw = extractTag(chunk, "DTPOSTED") ?? extractTag(chunk, "DTUSER");
    const memo =
      extractTag(chunk, "MEMO") ??
      extractTag(chunk, "NAME") ??
      extractTag(chunk, "PAYEE") ??
      "Lançamento";
    const fitid = extractTag(chunk, "FITID");

    if (!amountRaw || !dateRaw) continue;

    const { valor, tipo } = parseAmount(amountRaw);
    if (valor <= 0) continue;

    lines.push({
      data: parseOfxDate(dateRaw),
      valor,
      tipo,
      descricao: memo,
      fitid,
      raw: { fitid, memo, amountRaw, dateRaw },
    });
  }

  return lines;
}
