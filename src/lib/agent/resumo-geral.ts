import { useGoalsStore } from "@/lib/goals/goals-store";
import { useDebtsStore } from "@/lib/debts/debts-store";
import { useTasksStore } from "@/lib/tasks/tasks-store";
import { useHabitsStore } from "@/lib/habits/habits-store";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import { isAtMeta } from "@/lib/habits/intensity";
import { formatCurrency } from "@/lib/utils/format";

export function buildResumoGeral(): string {
  const goals = useGoalsStore.getState().goals;
  const debts = useDebtsStore.getState().debts;
  const tasks = useTasksStore.getState().getTodayTasks();
  const habits = useHabitsStore.getState().habits.filter((h) => h.ativo);
  const logs = useHabitsStore.getState().logs;
  const transactions = useTransactionsStore.getState().transactions;
  const unconfirmed = useTransactionsStore.getState().getUnconfirmedCount();

  const today = new Date().toISOString().split("T")[0];
  const monthPrefix = today.slice(0, 7);

  const entradas = transactions
    .filter((t) => t.tipo === "entrada" && t.data.startsWith(monthPrefix))
    .reduce((s, t) => s + t.valor, 0);
  const saidas = transactions
    .filter((t) => t.tipo === "saida" && t.data.startsWith(monthPrefix))
    .reduce((s, t) => s + t.valor, 0);
  const saldo = entradas - saidas;

  const pendentes = tasks.filter((t) => !t.concluida);
  const concluidas = tasks.filter((t) => t.concluida);

  const atMetaToday = habits.filter((h) => {
    const log = logs.find((l) => l.habit_id === h.id && l.data === today);
    return isAtMeta(h, log);
  }).length;

  const activeDebts = debts.filter((d) => d.status !== "quitada");
  const debtTotal = activeDebts.reduce(
    (s, d) => s + (d.valor_total - d.valor_pago),
    0
  );

  const metasLines = goals.slice(0, 3).map((g) => {
    const pct = g.valor_alvo > 0 ? Math.round((g.valor_atual / g.valor_alvo) * 100) : 0;
    return `  • ${g.titulo}: ${pct}%`;
  });

  const proximos: string[] = [];
  if (pendentes.length > 0) proximos.push(`Concluir "${pendentes[0].titulo}"`);
  if (activeDebts.length > 0) proximos.push("Registrar pagamento de dívida");
  if (atMetaToday < habits.length) proximos.push("Fechar treino de hoje");
  if (proximos.length === 0) proximos.push("Manter a constância — pista limpa");

  return `Resumo da pista:

Finanças (${monthPrefix}):
  • Saldo do período: ${formatCurrency(saldo)}
  • Entradas: ${formatCurrency(entradas)} · Saídas: ${formatCurrency(saidas)}${unconfirmed > 0 ? `\n  • ${unconfirmed} lançamento(s) aguardando extrato` : ""}

Metas:
${metasLines.length > 0 ? metasLines.join("\n") : "  • Nenhuma meta ativa"}

Dívidas:
  • ${activeDebts.length} ativa(s)${debtTotal > 0 ? ` — restante ${formatCurrency(debtTotal)}` : ""}

Treino hoje:
  • ${atMetaToday} de ${habits.length} na meta

Tarefas:
  • ${pendentes.length} pendente(s) · ${concluidas.length} concluída(s)

Próximos passos:
${proximos.map((p) => `  → ${p}`).join("\n")}`;
}
