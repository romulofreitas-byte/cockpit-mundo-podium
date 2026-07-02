import type { BacenBanco } from "@/lib/types";

export const mockBacenBancos: BacenBanco[] = [
  { codigo: "260", nome: "Nu Pagamentos S.A. (Nubank)" },
  { codigo: "341", nome: "Itaú Unibanco S.A." },
  { codigo: "001", nome: "Banco do Brasil S.A." },
  { codigo: "033", nome: "Banco Santander (Brasil) S.A." },
  { codigo: "104", nome: "Caixa Econômica Federal" },
  { codigo: "237", nome: "Banco Bradesco S.A." },
  { codigo: "077", nome: "Banco Inter S.A." },
  { codigo: "336", nome: "Banco C6 S.A." },
  { codigo: "212", nome: "Banco Original S.A." },
  { codigo: "422", nome: "Banco Safra S.A." },
  { codigo: "655", nome: "Banco Votorantim S.A." },
  { codigo: "380", nome: "PicPay Serviços S.A." },
  { codigo: "290", nome: "PagSeguro Internet S.A." },
  { codigo: "323", nome: "Mercado Pago" },
  { codigo: "748", nome: "Sicredi" },
  { codigo: "756", nome: "Sicoob" },
  { codigo: "070", nome: "BRB - Banco de Brasília" },
  { codigo: "208", nome: "BTG Pactual S.A." },
  { codigo: "623", nome: "Banco Pan S.A." },
  { codigo: "746", nome: "Banco Modal S.A." },
  { codigo: "102", nome: "XP Investimentos CCTVM S.A." },
  { codigo: "364", nome: "Efí S.A. - Instituição de Pagamento" },
  { codigo: "461", nome: "Asaas Gestão Financeira S.A." },
  { codigo: "735", nome: "Neon Pagamentos S.A." },
  { codigo: "999", nome: "PayPal do Brasil Serviços de Pagamentos Ltda." },
];

/** Quick-access chips — label overrides for display when needed. */
export const quickAccessBanks: { codigo: string; label: string }[] = [
  { codigo: "260", label: "Nubank" },
  { codigo: "341", label: "Itaú" },
  { codigo: "237", label: "Bradesco" },
  { codigo: "033", label: "Santander" },
  { codigo: "001", label: "Banco do Brasil" },
  { codigo: "104", label: "Caixa" },
  { codigo: "077", label: "Inter" },
  { codigo: "336", label: "C6 Bank" },
  { codigo: "208", label: "BTG Pactual" },
  { codigo: "102", label: "XP" },
  { codigo: "380", label: "PicPay" },
  { codigo: "999", label: "PayPal" },
  { codigo: "323", label: "Mercado Pago" },
  { codigo: "461", label: "Asaas" },
  { codigo: "364", label: "Efí" },
  { codigo: "735", label: "Neon" },
  { codigo: "280", label: "Will Bank" },
  { codigo: "237", label: "Next" },
];

export function searchBacenBancos(query: string): BacenBanco[] {
  const q = query.trim().toLowerCase();
  if (!q) return mockBacenBancos;
  return mockBacenBancos.filter(
    (b) =>
      b.nome.toLowerCase().includes(q) ||
      b.codigo.includes(q)
  );
}

export function getBacenNome(codigo: string): string {
  return mockBacenBancos.find((b) => b.codigo === codigo)?.nome ?? codigo;
}
