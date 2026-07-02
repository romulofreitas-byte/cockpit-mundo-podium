const WORD_NUMBERS: Record<string, number> = {
  um: 1,
  uma: 1,
  dois: 2,
  duas: 2,
  três: 3,
  tres: 3,
  quatro: 4,
  cinco: 5,
  seis: 6,
  sete: 7,
  oito: 8,
  nove: 9,
  dez: 10,
  onze: 11,
  doze: 12,
  quinze: 15,
  vinte: 20,
  trinta: 30,
  cinquenta: 50,
  cem: 100,
  cento: 100,
  duzentos: 200,
  trezentos: 300,
  quinhentos: 500,
  mil: 1000,
};

export interface ParsedValor {
  valor: number | null;
  ambiguo: boolean;
  raw?: string;
}

export function parseValorFromMessage(message: string): ParsedValor {
  const lower = message.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");

  const rsMatch = lower.match(/r\$\s*([\d.,]+)/);
  if (rsMatch) {
    const valor = parseBrNumber(rsMatch[1]);
    return { valor, ambiguo: false, raw: rsMatch[0] };
  }

  const numMatch = lower.match(/(\d{1,3}(?:\.\d{3})*,\d{2}|\d+[\.,]?\d*)/);
  if (numMatch) {
    const valor = parseBrNumber(numMatch[1]);
    if (valor !== null && valor > 0) {
      return { valor, ambiguo: false, raw: numMatch[0] };
    }
  }

  for (const [word, num] of Object.entries(WORD_NUMBERS)) {
    const re = new RegExp(`\\b${word}\\b(?:\\s+reais?)?`);
    if (re.test(lower)) {
      return { valor: num, ambiguo: false, raw: word };
    }
  }

  if (
    lower.includes("gastei") ||
    lower.includes("gasto") ||
    lower.includes("paguei") ||
    lower.includes("comprei")
  ) {
    return { valor: null, ambiguo: true };
  }

  return { valor: null, ambiguo: false };
}

function parseBrNumber(raw: string): number | null {
  const normalized = raw.includes(",")
    ? raw.replace(/\./g, "").replace(",", ".")
    : raw.replace(",", ".");
  const n = parseFloat(normalized);
  return Number.isFinite(n) ? n : null;
}

export function formatValorConfirmacao(valor: number): string {
  return `R$ ${valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`;
}
