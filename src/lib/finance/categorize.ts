const DEFAULT_RULES: [RegExp, string][] = [
  [/mercado|supermercado|padaria|restaurante|ifood|delivery|alimenta/i, "Alimentação"],
  [/uber|99\s*pop|99app|transporte|metro|onibus|ônibus|taxi|táxi/i, "Transporte"],
  [/posto|combust|gasolina|etanol/i, "Combustível"],
  [/academia|fitness|saude|saúde|farmacia|farmácia|drogaria/i, "Saúde"],
  [/netflix|spotify|streaming|assinatura/i, "Assinaturas"],
  [/salario|salário|freelance|pix recebido|credito em conta/i, "Salário"],
  [/luz|energia|agua|água|internet|telefone|conta de/i, "Contas"],
  [/cinema|lazer|livro|show/i, "Lazer"],
];

let customRules: [RegExp, string][] = [];

export function addCategorizationRule(keyword: string, categoria: string) {
  customRules = [
    [new RegExp(keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "i"), categoria],
    ...customRules,
  ];
}

export function suggestCategory(descricao: string): string {
  for (const [pattern, cat] of [...customRules, ...DEFAULT_RULES]) {
    if (pattern.test(descricao)) return cat;
  }
  return "Outros";
}
