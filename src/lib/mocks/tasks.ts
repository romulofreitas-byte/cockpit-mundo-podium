import type { Task } from "@/lib/types";

const today = new Date().toISOString().split("T")[0];

export const mockTasks: Task[] = [
  { id: "t1", titulo: "Revisar orçamento do mês", concluida: false, prioridade: 1, data: today },
  { id: "t2", titulo: "Ligar para cliente ABC", concluida: false, prioridade: 1, data: today },
  { id: "t3", titulo: "Preparar proposta comercial", concluida: true, prioridade: 2, data: today },
  { id: "t4", titulo: "Organizar agenda da semana", concluida: false, prioridade: 2, data: today },
  { id: "t5", titulo: "Responder e-mails pendentes", concluida: true, prioridade: 3, data: today },
  { id: "t6", titulo: "Atualizar planilha de metas", concluida: false, prioridade: 3, data: today },
];
