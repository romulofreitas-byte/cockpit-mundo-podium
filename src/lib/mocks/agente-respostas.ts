export interface AgentTransactionAction {
  tipo: "saida" | "entrada";
  valor: number;
  descricao: string;
  categoria: string;
  banco_id: string | null;
}

export interface MockAgentResponse {
  content: string;
  toast?: string;
  transaction?: AgentTransactionAction;
}

export function getMockAgentResponse(
  message: string,
  context?: { unconfirmedCount?: number; lastImportSummary?: string }
): MockAgentResponse {
  const lower = message.toLowerCase();

  if (
    lower.includes("extrato") &&
    (lower.includes("caiu") || lower.includes("confirmad") || lower.includes("banco"))
  ) {
    const n = context?.unconfirmedCount ?? 0;
    return {
      content:
        n > 0
          ? `Você tem ${n} registro${n > 1 ? "s" : ""} ainda não confirmado${n > 1 ? "s" : ""} pelo banco. Sobe o extrato pra conciliar.`
          : "Esse gasto ainda não aparece confirmado no extrato. Quando subir o OFX, eu cruzo automaticamente.",
    };
  }

  if (lower.includes("import") && lower.includes("extrato")) {
    return {
      content:
        context?.lastImportSummary ??
        "Importação passa pela conferência. Sobe o arquivo em Finanças → Subir extrato.",
    };
  }

  if (
    lower.includes("mercado") ||
    lower.includes("gastei") ||
    lower.includes("gasto")
  ) {
    const valorMatch = lower.match(/(\d+[\.,]?\d*)/);
    const valor = valorMatch
      ? parseFloat(valorMatch[1].replace(",", "."))
      : 500;
    const banco_id = /nubank/i.test(lower)
      ? "bank-1"
      : /ita[uú]/i.test(lower)
        ? "bank-2"
        : null;

    return {
      content: `Gasto registrado: mercado, R$ ${valor.toLocaleString("pt-BR", { minimumFractionDigits: 2 })} — categoria Alimentação.${banco_id ? " Conta vinculada." : " Sem conta — fica pendente até o extrato."}`,
      toast: "Transação registrada",
      transaction: {
        tipo: "saida",
        valor,
        descricao: lower.includes("mercado") ? "Mercado" : "Gasto",
        categoria: "Alimentação",
        banco_id,
      },
    };
  }

  if (
    lower.includes("salário") ||
    lower.includes("salario") ||
    lower.includes("recebi") ||
    lower.includes("entrada")
  ) {
    return {
      content: "Entrada registrada: Salário — R$ 3.000,00. Volume é rei.",
      toast: "Entrada registrada",
      transaction: {
        tipo: "entrada",
        valor: 3000,
        descricao: "Salário",
        categoria: "Salário",
        banco_id: "bank-1",
      },
    };
  }

  if (
    lower.includes("treinei") ||
    lower.includes("treino") ||
    lower.includes("academia")
  ) {
    return {
      content: "Treino marcado para hoje. Streak na pista.",
      toast: "Hábito concluído",
    };
  }

  if (
    lower.includes("reunião") ||
    lower.includes("reuniao") ||
    lower.includes("agenda")
  ) {
    return {
      content: "Evento criado: Reunião com cliente — sexta às 14h. Na agenda.",
      toast: "Evento criado",
    };
  }

  if (lower.includes("meta") || lower.includes("objetivo")) {
    return {
      content:
        "Meta criada: Reserva de emergência — alvo R$ 15.000,00 até dez/2026.",
      toast: "Meta criada",
    };
  }

  if (
    lower.includes("tarefa") ||
    lower.includes("fazer") ||
    lower.includes("lembrar")
  ) {
    return {
      content:
        'Tarefa criada: "' + message.slice(0, 40) + '" — prioridade média, para hoje.',
      toast: "Tarefa criada",
    };
  }

  if (
    lower.includes("resumo") ||
    lower.includes("como estou") ||
    lower.includes("situação") ||
    lower.includes("situacao")
  ) {
    const n = context?.unconfirmedCount ?? 0;
    return {
      content: `Resumo da pista:
• Finanças: saldo em dia${n > 0 ? ` — ${n} lançamento(s) aguardando extrato` : ""}
• Treino: na pista
• Tarefas: pendentes no Cockpit
• Dica: "gastei 500 no mercado" ou sobe extrato em Finanças`,
    };
  }

  return {
    content:
      'Copiloto ativo. Registro gastos, marco treino, crio tarefas. Ex.: "Gastei R$500 no mercado no Nubank" ou "esse gasto já caiu no extrato?"',
  };
}

export function formatImportSummaryForAgent(summary: {
  novas: number;
  duplicatas: number;
  ignoradas: number;
  total: number;
}): string {
  return `Importei ${summary.novas} lançamentos. ${summary.duplicatas} já batiam com o que você tinha registrado — não dupliquei. Categorizei a maioria.`;
}
