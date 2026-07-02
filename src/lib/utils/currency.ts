/** BRL helpers — digits typed right-to-left as centavos (800000 → R$ 8.000,00). */

export function reaisToCents(reais: number): number {
  return Math.round(reais * 100);
}

export function centsToReais(cents: number): number {
  return cents / 100;
}

export function formatBRL(reais: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(reais);
}

export function formatBRLFromCents(cents: number): string {
  return formatBRL(centsToReais(cents));
}

export function digitsToCents(digits: string): number {
  const cleaned = digits.replace(/\D/g, "");
  if (!cleaned) return 0;
  return parseInt(cleaned, 10);
}

export function centsToDisplayDigits(cents: number): string {
  if (cents <= 0) return "";
  return String(cents);
}
