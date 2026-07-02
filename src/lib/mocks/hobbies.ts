import type { HabitTipoRegistro } from "@/lib/types";

export interface HobbyTemplate {
  id: string;
  nome: string;
  tipo_registro: HabitTipoRegistro;
  unidade: string;
  meta_valor: number;
  cor: string;
}

export const hobbyTemplates: HobbyTemplate[] = [
  {
    id: "corrida",
    nome: "Corrida",
    tipo_registro: "distancia_tempo",
    unidade: "km",
    meta_valor: 5,
    cor: "gold",
  },
  {
    id: "musculacao",
    nome: "Musculação",
    tipo_registro: "simples",
    unidade: "sessão",
    meta_valor: 1,
    cor: "gold",
  },
  {
    id: "natacao",
    nome: "Natação",
    tipo_registro: "distancia_tempo",
    unidade: "m",
    meta_valor: 1000,
    cor: "gold",
  },
  {
    id: "ciclismo",
    nome: "Ciclismo",
    tipo_registro: "distancia_tempo",
    unidade: "km",
    meta_valor: 20,
    cor: "gold",
  },
  {
    id: "yoga",
    nome: "Yoga",
    tipo_registro: "simples",
    unidade: "sessão",
    meta_valor: 1,
    cor: "gold",
  },
  {
    id: "jiu-jitsu",
    nome: "Jiu-jitsu",
    tipo_registro: "simples",
    unidade: "sessão",
    meta_valor: 1,
    cor: "gold",
  },
  {
    id: "leitura",
    nome: "Leitura",
    tipo_registro: "paginas_minutos",
    unidade: "páginas",
    meta_valor: 20,
    cor: "gold",
  },
  {
    id: "meditacao",
    nome: "Meditação",
    tipo_registro: "simples",
    unidade: "sessão",
    meta_valor: 1,
    cor: "gold",
  },
];

export function hobbyToHabit(template: HobbyTemplate, ordem: number) {
  return {
    id: `h-${template.id}`,
    nome: template.nome,
    unidade: template.unidade,
    meta_valor: template.meta_valor,
    tipo_registro: template.tipo_registro,
    campos_extra: null,
    cor: template.cor,
    ordem,
    ativo: true,
  };
}
