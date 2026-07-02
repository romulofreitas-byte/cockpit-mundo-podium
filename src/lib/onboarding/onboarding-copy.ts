import type { OnboardingBlock } from "@/lib/types";

export type OnboardingQuestionKey =
  | "b1-identidade"
  | "b2-metas"
  | "b3-bancos"
  | "b3-financas"
  | "b3-dividas"
  | "b3-ouro"
  | "b4-rotina"
  | "b5-resultado";

export type OnboardingQuestionCopy = {
  headline: string;
  subtexto: string;
};

export const blockToQuestion: Record<OnboardingBlock, OnboardingQuestionKey> = {
  1: "b1-identidade",
  2: "b2-metas",
  3: "b3-bancos",
  4: "b4-rotina",
  5: "b5-resultado",
};

export const onboardingQuestionCopy: Record<
  OnboardingQuestionKey,
  OnboardingQuestionCopy
> = {
  "b1-identidade": {
    headline: "Primeiro, quem está entrando na pista?",
    subtexto: "Seu nome e contexto ajudam o Agente a falar com você do jeito certo.",
  },
  "b2-metas": {
    headline: "Pra onde você quer chegar?",
    subtexto: "Metas com prazo e motivo deixam o destino visível — não só desejo.",
  },
  "b3-bancos": {
    headline: "Quais contas fazem parte da sua vida financeira?",
    subtexto: "Só pra personalizar — não acessamos saldo nem senha.",
  },
  "b3-financas": {
    headline: "Quanto custa manter sua vida por mês?",
    subtexto: "Encarar o número é o primeiro passo pra ele parar de crescer.",
  },
  "b3-dividas": {
    headline: "Tem alguma dívida que precisa sair do caminho?",
    subtexto: "Mapear é diferente de julgar — é limpar a pista.",
  },
  "b3-ouro": {
    headline: "Em que janela do dia você rende melhor?",
    subtexto: "Isso ajuda o app a sugerir os melhores horários pras suas atividades de performance.",
  },
  "b4-rotina": {
    headline: "O que entra na sua rotina de treino e hábitos?",
    subtexto: "Sua rotina é o motor — vamos calibrar o que importa.",
  },
  "b5-resultado": {
    headline: "Sua pista está mapeada.",
    subtexto: "Raio-x pronto — hora de entrar no Cockpit e correr.",
  },
};

/** @deprecated use onboardingQuestionCopy */
export const onboardingBlockHeadlines: Record<OnboardingBlock, string> = {
  1: onboardingQuestionCopy["b1-identidade"].headline,
  2: onboardingQuestionCopy["b2-metas"].headline,
  3: onboardingQuestionCopy["b3-bancos"].headline,
  4: onboardingQuestionCopy["b4-rotina"].headline,
  5: onboardingQuestionCopy["b5-resultado"].headline,
};

export function getQuestionCopy(
  block: OnboardingBlock,
  subStep?: OnboardingQuestionKey
): OnboardingQuestionCopy {
  if (subStep) return onboardingQuestionCopy[subStep];
  return onboardingQuestionCopy[blockToQuestion[block]];
}

export type GoldenHourPeriod = {
  id: string;
  label: string;
  description: string;
  horario: string;
  inicio: string;
  fim: string;
};

export const goldenHourPeriods: GoldenHourPeriod[] = [
  {
    id: "madrugada",
    label: "Madrugada",
    description: "00h – 06h",
    horario: "04:00",
    inicio: "00:00",
    fim: "06:00",
  },
  {
    id: "manha-cedo",
    label: "Manhã cedo",
    description: "06h – 09h",
    horario: "07:00",
    inicio: "06:00",
    fim: "09:00",
  },
  {
    id: "meio-manha",
    label: "Meio da manhã",
    description: "09h – 12h",
    horario: "10:00",
    inicio: "09:00",
    fim: "12:00",
  },
  {
    id: "inicio-tarde",
    label: "Início da tarde",
    description: "12h – 15h",
    horario: "13:00",
    inicio: "12:00",
    fim: "15:00",
  },
  {
    id: "fim-tarde",
    label: "Fim da tarde",
    description: "15h – 18h",
    horario: "16:00",
    inicio: "15:00",
    fim: "18:00",
  },
  {
    id: "noite",
    label: "Noite",
    description: "18h – 00h",
    horario: "20:00",
    inicio: "18:00",
    fim: "23:59",
  },
];

export function goldenHourFromTime(horario: string): string {
  const match = goldenHourPeriods.find((p) => p.horario === horario);
  return match?.label ?? horario;
}

export function periodFromHorario(horario: string): GoldenHourPeriod {
  return (
    goldenHourPeriods.find((p) => p.horario === horario) ?? goldenHourPeriods[2]
  );
}

export function periodIdFromHorario(horario: string): string {
  return periodFromHorario(horario).id;
}
