const CONCEITOS: { keywords: string[]; resposta: string }[] = [
  {
    keywords: ["nichagem", "nicho", "segmento"],
    resposta:
      "Nichagem é escolher um recorte de mercado onde você fala a língua do cliente. Sem nicho, você vira ruído na ligação.",
  },
  {
    keywords: ["2 minutos", "dois minutos", "regra dos 2"],
    resposta:
      "Regra dos 2 minutos: se dá pra fazer em menos de 2 minutos, faz agora. Não empilha micro-tarefa — isso vira montanha.",
  },
  {
    keywords: ["eisenhower", "urgente", "importante", "matriz"],
    resposta:
      "Matriz de Eisenhower: urgente+importante faz agora; importante sem urgente agenda; urgente sem importante delega ou corta; o resto elimina.",
  },
  {
    keywords: ["rating", "serasa", "score"],
    resposta:
      "Rating bancário é a visão do banco sobre você. Serasa é o histórico público. Os dois importam — mas organizar a casa vem antes de qualquer negociação.",
  },
  {
    keywords: ["follow-up", "follow up", "acompanhamento"],
    resposta:
      "O ouro está no follow-up. Ligação sem retorno é volume jogado fora. Agenda o próximo toque antes de desligar.",
  },
  {
    keywords: ["volume", "ligações", "ligacoes"],
    resposta:
      "Volume é rei — mas volume sem método é só barulho. Registra, mede, ajusta.",
  },
];

export function responderDuvidaConceitual(message: string): string | null {
  const lower = message.toLowerCase();
  for (const item of CONCEITOS) {
    if (item.keywords.some((k) => lower.includes(k))) {
      return item.resposta;
    }
  }
  if (lower.includes("como funciona") && lower.includes("app")) {
    return "O Cockpit conecta finanças, metas, treino e tarefas numa malha só. Você registra por conversa comigo ou pelo quick-add. Tudo reflete no heatmap e nos gauges.";
  }
  return null;
}
