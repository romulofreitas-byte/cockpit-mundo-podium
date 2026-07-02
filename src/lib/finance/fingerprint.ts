import type { TransactionType } from "@/lib/types";

export function buildFingerprint(
  data: string,
  valor: number,
  tipo: TransactionType
): string {
  const abs = Math.abs(valor).toFixed(2);
  return `${data}|${abs}|${tipo}`;
}
