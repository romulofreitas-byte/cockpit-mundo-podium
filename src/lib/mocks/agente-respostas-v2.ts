import type { MockAgentResponse } from "@/lib/mocks/agente-respostas";
import {
  formatValorConfirmacao,
  parseValorFromMessage,
} from "@/lib/agent/parse-valor";
import { responderDuvidaConceitual } from "@/lib/agent/conhecimento-podium";
import { buildResumoGeral } from "@/lib/agent/resumo-geral";
import { useGoalsStore } from "@/lib/goals/goals-store";
import { useDebtsStore } from "@/lib/debts/debts-store";
import { useTasksStore } from "@/lib/tasks/tasks-store";
import { useHabitsStore } from "@/lib/habits/habits-store";

export function getMockAgentResponseV2(
  message: string,
  context?: { unconfirmedCount?: number; lastImportSummary?: string }
): MockAgentResponse {
  const lower = message.toLowerCase();

  const conceito = responderDuvidaConceitual(message);
  if (conceito) {
    return { content: conceito };
  }

  if (
    lower.includes("resumo") ||
    lower.includes("como estou") ||
    lower.includes("situação") ||
    lower.includes("situacao") ||
    lower.includes("semana")
  ) {
    return { content: buildResumoGeral() };
  }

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
    lower.includes("gasto") ||
    lower.includes("paguei") ||
    lower.includes("comprei")
  ) {
    const parsed = parseValorFromMessage(message);
    if (parsed.valor === null) {
      return {
        content: parsed.ambiguo
          ? "Qual o valor exato? Me diz o número — ex.: R$ 100 ou 100 reais."
          : "Não identifiquei valor na mensagem. Informe o valor para registrar.",
      };
    }

    const valor = parsed.valor;
    const banco_id = /nubank/i.test(lower)
      ? "bank-1"
      : /ita[uú]/i.test(lower)
        ? "bank-2"
        : null;

    return {
      content: `Confirmo: gasto de ${formatValorConfirmacao(valor)} — categoria Alimentação.${banco_id ? " Conta vinculada." : " Sem conta — fica pendente até o extrato."}`,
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
    const parsed = parseValorFromMessage(message);
    const valor = parsed.valor ?? 3000;
    return {
      content: `Entrada registrada: Salário — ${formatValorConfirmacao(valor)}. Volume é rei.`,
      toast: "Entrada registrada",
      transaction: {
        tipo: "entrada",
        valor,
        descricao: "Salário",
        categoria: "Salário",
        banco_id: "bank-1",
      },
    };
  }

  if (
    lower.includes("treinei") ||
    lower.includes("treino") ||
    lower.includes("academia") ||
    lower.includes("corri")
  ) {
    const habits = useHabitsStore.getState().habits;
    const target =
      habits.find((h) =>
        lower.includes("corr")
          ? h.nome.toLowerCase().includes("corr")
          : h.nome.toLowerCase().includes("muscul") ||
            h.nome.toLowerCase().includes("trein")
      ) ?? habits[0];

    if (target) {
      const today = new Date().toISOString().split("T")[0];
      const kmMatch = lower.match(/(\d+[\.,]?\d*)\s*km/);
      const valor = kmMatch
        ? parseFloat(kmMatch[1].replace(",", "."))
        : target.meta_valor;
      useHabitsStore.getState().setLogValor(target.id, today, valor);
    }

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

  if (lower.includes("meta") || lower.includes("objetivo") || lower.includes("juntar")) {
    const parsed = parseValorFromMessage(message);
    const valor = parsed.valor ?? 15000;
    useGoalsStore.getState().addGoal({
      categoria: "financeira",
      titulo: "Nova meta",
      detalhe_especifico: message.slice(0, 60),
      motivo: "Definido via Agente",
      frase_afirmacao: "Eu sou responsável pelo meu sucesso e pelas minhas ações.",
      prazo: new Date(Date.now() + 365 * 86400000).toISOString().split("T")[0],
      valor_alvo: valor,
      valor_atual: 0,
      status: "em_andamento",
      imagem_capa_url: null,
    });
    return {
      content: `Meta criada — alvo ${formatValorConfirmacao(valor)}.`,
      toast: "Meta criada",
    };
  }

  if (
    lower.includes("dívida") ||
    lower.includes("divida") ||
    lower.includes("devo")
  ) {
    const parsed = parseValorFromMessage(message);
    if (parsed.valor) {
      useDebtsStore.getState().addDebt({
        tipo: "pessoal",
        credor_nome: "Credor",
        valor_total: parsed.valor,
        numero_parcelas: 12,
        valor_parcela: parsed.valor / 12,
        data_inicio: new Date().toISOString().split("T")[0],
        meta_quitacao: new Date(Date.now() + 365 * 86400000)
          .toISOString()
          .split("T")[0],
      });
      return {
        content: `Dívida registrada: ${formatValorConfirmacao(parsed.valor)}.`,
        toast: "Dívida registrada",
      };
    }
    return {
      content: "Qual o valor da dívida? Me diz o número pra eu registrar.",
    };
  }

  if (
    lower.includes("tarefa") ||
    lower.includes("fazer") ||
    lower.includes("lembrar")
  ) {
    const titulo = message.replace(/^(cria|criar|nova)\s+tarefa[:\s]*/i, "").trim();
    useTasksStore.getState().addTask({ titulo: titulo || message.slice(0, 40) });
    return {
      content: `Tarefa criada: "${titulo || message.slice(0, 40)}" — prioridade média, para hoje.`,
      toast: "Tarefa criada",
    };
  }

  return {
    content:
      'Copiloto ativo. Registro gastos, marco treino, crio tarefas. Ex.: "Gastei R$ 100 no mercado" ou "como estou?"',
  };
}
