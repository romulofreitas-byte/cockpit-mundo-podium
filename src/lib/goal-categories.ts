import type { GoalCategoria } from "@/lib/types";

export type GoalCategoryConfig = {
  id: GoalCategoria;
  label: string;
  icone: string;
  corTint: string;
  helpTitulo: string;
  helpDetalhe: string;
  helpMotivo: string;
  labelValor: string;
  helpValor: string;
  labelData: string;
  helpData: string;
  exemploTitulo: string;
  exemploDetalhe: string;
  exemploMotivo: string;
  hideValorAlvo?: boolean;
};

export const goalCategoryConfig: Record<GoalCategoria, GoalCategoryConfig> = {
  financeira: {
    id: "financeira",
    label: "Financeira",
    icone: "💰",
    corTint: "rgba(244, 183, 30, 0.12)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor:
      "É o valor que você quer ter guardado, investido ou quitado — pode ser zero se ainda não souber.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "Reserva de emergência",
    exemploDetalhe: "Juntar R$ 20.000 de reserva de emergência",
    exemploMotivo: "Nunca mais entrar em pânico se perder um cliente grande",
  },
  patrimonio: {
    id: "patrimonio",
    label: "Patrimônio",
    icone: "🏠",
    corTint: "rgba(244, 183, 30, 0.14)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor: "Valor total do bem, entrada ou reforma — o número real.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "Meu próximo carro",
    exemploDetalhe: "Comprar um Fiat Toro 2025",
    exemploMotivo: "Parar de depender de carro alugado nas viagens de trabalho",
  },
  carreira: {
    id: "carreira",
    label: "Carreira / Profissional",
    icone: "🚀",
    corTint: "rgba(244, 183, 30, 0.11)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor:
      "Pode ser faturamento alvo, investimento em ferramentas ou formação — zero se ainda não souber.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "Escalar a assessoria",
    exemploDetalhe: "Faturar R$ 30.000/mês na assessoria",
    exemploMotivo: "Previsibilidade pra contratar e crescer sem depender de sorte",
  },
  lazer: {
    id: "lazer",
    label: "Lazer / Viagem",
    icone: "✈️",
    corTint: "rgba(244, 183, 30, 0.10)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor: "Passagens, hospedagem, ingressos — tudo que precisa reservar.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "Viagem dos sonhos",
    exemploDetalhe: "Viajar para a Itália em dezembro",
    exemploMotivo: "Criar memórias que a gente vai contar por anos",
  },
  saude: {
    id: "saude",
    label: "Saúde e Bem-estar",
    icone: "💪",
    corTint: "rgba(244, 183, 30, 0.08)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor: "Opcional — curso, equipamento ou consulta, se fizer sentido.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "Performance física",
    exemploDetalhe: "Correr 10km sem parar",
    exemploMotivo: "Provar pra mim que consigo ir além do que imagino",
    hideValorAlvo: true,
  },
  relacionamento: {
    id: "relacionamento",
    label: "Relacionamento / Família",
    icone: "❤️",
    corTint: "rgba(244, 183, 30, 0.09)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor: "Opcional — jantar, viagem ou presente, se houver custo.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "Tempo de qualidade",
    exemploDetalhe: "Jantar em família toda sexta-feira",
    exemploMotivo: "Estar presente de verdade, não só no mesmo cômodo",
  },
  desenvolvimento: {
    id: "desenvolvimento",
    label: "Desenvolvimento pessoal",
    icone: "🌱",
    corTint: "rgba(244, 183, 30, 0.08)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor: "Curso, livro, mentoria — o investimento total estimado.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "Formação em vendas",
    exemploDetalhe: "Concluir a formação em vendas consultivas",
    exemploMotivo: "Fechar com mais confiança e menos improviso",
  },
  outro: {
    id: "outro",
    label: "Outro",
    icone: "◎",
    corTint: "rgba(88, 106, 140, 0.12)",
    helpTitulo: "Como você chamaria essa meta em uma frase curta?",
    helpDetalhe: "Seja específico: qual é a versão exata disso que você quer?",
    helpMotivo: "Por que essa meta importa de verdade pra você?",
    labelValor: "Quanto isso custa (ou quanto você quer alcançar)?",
    helpValor: "Opcional — coloque um valor de referência se fizer sentido.",
    labelData: "Data para realizar essa meta",
    helpData: "Até quando você quer ter conquistado isso?",
    exemploTitulo: "",
    exemploDetalhe: "",
    exemploMotivo: "",
  },
};

export const goalCategoryList: GoalCategoryConfig[] = [
  goalCategoryConfig.financeira,
  goalCategoryConfig.patrimonio,
  goalCategoryConfig.carreira,
  goalCategoryConfig.lazer,
  goalCategoryConfig.saude,
  goalCategoryConfig.relacionamento,
  goalCategoryConfig.desenvolvimento,
  goalCategoryConfig.outro,
];

export function getGoalCategoryConfig(categoria: GoalCategoria | string): GoalCategoryConfig {
  return goalCategoryConfig[normalizeGoalCategoria(categoria)];
}

/** Migra categorias legadas do v2. */
export function normalizeGoalCategoria(
  categoria: string
): GoalCategoria {
  if (categoria === "pessoal") return "desenvolvimento";
  if (categoria === "profissional") return "carreira";
  if (categoria in goalCategoryConfig) return categoria as GoalCategoria;
  return "outro";
}
