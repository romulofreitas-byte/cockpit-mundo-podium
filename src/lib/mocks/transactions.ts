import type { BankAccount, Transaction } from "@/lib/types";
import { buildFingerprint } from "@/lib/finance/fingerprint";
import { suggestCategory } from "@/lib/finance/categorize";

const today = new Date();
const year = today.getFullYear();
const month = String(today.getMonth() + 1).padStart(2, "0");
const mesAtual = `${year}-${month}`;

// Terça-feira da semana atual (para demo dedupe Agente + OFX)
const tuesday = new Date(today);
const day = tuesday.getDay();
const diff = day >= 2 ? day - 2 : day + 5;
tuesday.setDate(tuesday.getDate() - diff);
const tuesdayStr = tuesday.toISOString().split("T")[0];

export const mockBankAccounts: BankAccount[] = [
  {
    id: "bank-1",
    nome: "Nubank PJ",
    instituicao: "Nubank",
    tipo: "corrente",
    cor: "#8A05BE",
    ativo: true,
  },
  {
    id: "bank-2",
    nome: "Itaú PF",
    instituicao: "Itaú",
    tipo: "corrente",
    cor: "#F4B71E",
    ativo: true,
  },
];

function tx(
  partial: Omit<Transaction, "origem" | "status_conciliacao"> &
    Partial<Pick<Transaction, "origem" | "status_conciliacao">>
): Transaction {
  const origem = partial.origem ?? "manual";
  const status = partial.status_conciliacao ?? "confirmada";
  return {
    ...partial,
    origem,
    status_conciliacao: status,
    fingerprint:
      partial.fingerprint ??
      buildFingerprint(partial.data, partial.valor, partial.tipo),
  };
}

export const mockTransactions: Transaction[] = [
  tx({
    id: "1",
    tipo: "entrada",
    valor: 8500,
    categoria: "Salário",
    descricao: "Salário mensal",
    data: `${mesAtual}-05`,
    banco_id: "bank-1",
    origem: "extrato",
    status_conciliacao: "confirmada",
  }),
  tx({
    id: "2",
    tipo: "entrada",
    valor: 1200,
    categoria: "Freelance",
    descricao: "Projeto design",
    data: `${mesAtual}-12`,
    banco_id: "bank-2",
    origem: "manual",
  }),
  tx({
    id: "agente-mercado-500",
    tipo: "saida",
    valor: 500,
    categoria: "Alimentação",
    descricao: "Mercado",
    data: tuesdayStr,
    origem: "agente",
    banco_id: null,
    status_conciliacao: "pendente",
  }),
  tx({
    id: "3",
    tipo: "saida",
    valor: 89.9,
    categoria: "Alimentação",
    descricao: "Restaurante",
    data: `${mesAtual}-03`,
    banco_id: "bank-1",
    origem: "manual",
  }),
  tx({
    id: "4",
    tipo: "saida",
    valor: 45,
    categoria: "Alimentação",
    descricao: "Padaria",
    data: `${mesAtual}-07`,
    banco_id: "bank-1",
  }),
  tx({
    id: "5",
    tipo: "saida",
    valor: 199,
    categoria: "Assinaturas",
    descricao: "Streaming",
    data: `${mesAtual}-02`,
    banco_id: "bank-2",
    origem: "extrato",
    fitid: "FIT-STREAM-001",
  }),
  tx({
    id: "6",
    tipo: "saida",
    valor: 49.9,
    categoria: "Assinaturas",
    descricao: "Spotify",
    data: `${mesAtual}-02`,
    banco_id: "bank-2",
  }),
  tx({
    id: "7",
    tipo: "saida",
    valor: 350,
    categoria: "Lazer",
    descricao: "Cinema e jantar",
    data: `${mesAtual}-08`,
    banco_id: "bank-1",
  }),
  tx({
    id: "8",
    tipo: "saida",
    valor: 120,
    categoria: "Lazer",
    descricao: "Livros",
    data: `${mesAtual}-10`,
    banco_id: "bank-1",
  }),
  tx({
    id: "9",
    tipo: "saida",
    valor: 280,
    categoria: "Saúde",
    descricao: "Farmácia",
    data: `${mesAtual}-06`,
    banco_id: "bank-2",
  }),
  tx({
    id: "10",
    tipo: "saida",
    valor: 150,
    categoria: "Transporte",
    descricao: "Uber",
    data: `${mesAtual}-09`,
    banco_id: "bank-1",
    origem: "agente",
    status_conciliacao: "confirmada",
  }),
  tx({
    id: "11",
    tipo: "saida",
    valor: 65,
    categoria: "Alimentação",
    descricao: "Delivery",
    data: `${mesAtual}-11`,
    banco_id: "bank-1",
  }),
  tx({
    id: "12",
    tipo: "saida",
    valor: 420,
    categoria: "Contas",
    descricao: "Conta de luz",
    data: `${mesAtual}-04`,
    banco_id: "bank-2",
    origem: "extrato",
  }),
  tx({
    id: "13",
    tipo: "entrada",
    valor: 500,
    categoria: "Outros",
    descricao: "Reembolso",
    data: `${mesAtual}-14`,
    banco_id: "bank-1",
  }),
  tx({
    id: "14",
    tipo: "saida",
    valor: 95,
    categoria: "Saúde",
    descricao: "Academia extra",
    data: `${mesAtual}-13`,
    banco_id: "bank-1",
  }),
];

export const mockBudgets = [
  { id: "b1", categoria: "Alimentação", limite: 800, mes: mesAtual },
  { id: "b2", categoria: "Lazer", limite: 500, mes: mesAtual },
  { id: "b3", categoria: "Assinaturas", limite: 300, mes: mesAtual },
  { id: "b4", categoria: "Outros", limite: 600, mes: mesAtual },
];

export const mockMonthlyEvolution = [
  { mes: "Jan", entradas: 8200, saidas: 5400 },
  { mes: "Fev", entradas: 8500, saidas: 5100 },
  { mes: "Mar", entradas: 8700, saidas: 5800 },
  { mes: "Abr", entradas: 8500, saidas: 4900 },
  { mes: "Mai", entradas: 9200, saidas: 6200 },
  { mes: "Jun", entradas: 9700, saidas: 5500 },
];

export function getMesAtual() {
  return mesAtual;
}

export function getDemoTuesdayDate() {
  return tuesdayStr;
}

export function buildDemoOfxContent(): string {
  return `OFXHEADER:100
DATA:OFXSGML
VERSION:102
<OFX>
<BANKMSGSRSV1>
<STMTTRNRS>
<STMTRS>
<BANKTRANLIST>
<STMTTRN>
<TRNTYPE>DEBIT</TRNTYPE>
<DTPOSTED>${tuesdayStr.replace(/-/g, "")}000000</DTPOSTED>
<TRNAMT>-500.00</TRNAMT>
<FITID>DEMO-MERCADO-500</FITID>
<MEMO>COMPRA DEBITO MERCADO XYZ</MEMO>
</STMTTRN>
<STMTTRN>
<TRNTYPE>DEBIT</TRNTYPE>
<DTPOSTED>${mesAtual.replace(/-/g, "")}15000000</DTPOSTED>
<TRNAMT>-89.90</TRNAMT>
<FITID>DEMO-REST-8990</FITID>
<MEMO>RESTAURANTE CENTRO</MEMO>
</STMTTRN>
<STMTTRN>
<TRNTYPE>CREDIT</TRNTYPE>
<DTPOSTED>${mesAtual.replace(/-/g, "")}20000000</DTPOSTED>
<TRNAMT>300.00</TRNAMT>
<FITID>DEMO-PIX-300</FITID>
<MEMO>PIX RECEBIDO CLIENTE</MEMO>
</STMTTRN>
</BANKTRANLIST>
</STMTRS>
</STMTTRNRS>
</BANKMSGSRSV1>
</OFX>`;
}

export function parseAgentExpense(message: string) {
  const lower = message.toLowerCase();
  const valorMatch = lower.match(/(\d+[\.,]?\d*)/);
  const valor = valorMatch
    ? parseFloat(valorMatch[1].replace(",", "."))
    : 500;

  let descricao = "Gasto";
  if (lower.includes("mercado")) descricao = "Mercado";
  else if (lower.includes("uber")) descricao = "Uber";
  else if (lower.includes("almoço") || lower.includes("almoco"))
    descricao = "Almoço";

  const bancoMatch = lower.match(/nubank|ita[uú]/i);
  const banco_id = /nubank/i.test(lower)
    ? "bank-1"
    : /ita[uú]/i.test(lower)
      ? "bank-2"
      : null;

  return {
    tipo: "saida" as const,
    valor,
    descricao,
    categoria: suggestCategory(descricao),
    banco_id,
  };
}
