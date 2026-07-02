import type { Event } from "@/lib/types";

const today = new Date();

function addDays(days: number, hour: number, minute = 0) {
  const d = new Date(today);
  d.setDate(d.getDate() + days);
  d.setHours(hour, minute, 0, 0);
  return d.toISOString();
}

export const mockEvents: Event[] = [
  {
    id: "e1",
    titulo: "Reunião com cliente",
    data_hora: addDays(2, 14),
    descricao: "Apresentação da proposta comercial",
  },
  {
    id: "e2",
    titulo: "Review semanal",
    data_hora: addDays(5, 10),
    descricao: "Revisão de metas e hábitos",
  },
  {
    id: "e3",
    titulo: "Call de prospecção",
    data_hora: addDays(1, 16, 30),
    descricao: "Bloco de ligações ativas",
  },
];
