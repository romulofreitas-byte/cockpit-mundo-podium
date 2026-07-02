# PRD — App de Produtividade (nome a definir)

> Documento de requisitos do produto. Base para o desenvolvimento no Cursor.
> **Usuários são chamados de "Piloto".** Identidade F1, ponte com o Mundo Pódium.
> Versão 1.0 — MVP (fase 1: uso pessoal).

---

## 1. Visão

Um hub pessoal de produtividade e disciplina, **mobile-first**, que dá ao usuário sensação constante de avanço na própria vida. O núcleo é gratuito e atende qualquer pessoa (finanças, hábitos, tarefas e um assistente de IA conversacional). Sobre esse núcleo, um **Módulo de Vendas** liberado por paywall, voltado a prospecção ativa.

O diferencial central é a **entrada de dados por conversa**: o Piloto fala em linguagem natural ("Gastei R$500 no mercado", "Treinei hoje", "Reunião amanhã 15h") e a IA interpreta e registra de forma estruturada, sem formulários.

## 2. Objetivos por fase

- **Fase 1 — Pessoal:** produto funcional para uso próprio. Valida a experiência e o assistente de IA.
- **Fase 2 — Mundo Pódium:** multiusuário real, refino do Módulo de Vendas com métricas de prospecção, ajuste da identidade F1.
- **Fase 3 — SaaS:** planos, cobrança recorrente, onboarding e captação.

## 3. Personas

- **Piloto Geral (núcleo gratuito):** quer organizar dinheiro, criar hábitos e sentir progresso diário.
- **Piloto Vendedor (módulo pago):** o Piloto Geral + metas de prospecção, contador de ligações e cadência de follow-up. É o mesmo usuário fazendo upgrade, não um público separado.

## 4. Identidade visual

- **Base:** navy blue profundo.
  - Fundo: `#0A1628`
  - Superfícies/cards: `#0F1E38` e `#13233F`
  - Bordas sutis: `#1E3255`
- **Acento:** dourado `#F4B71E` (consistente com o Mundo Pódium).
- **Texto:** branco `#F5F7FA` (primário), cinza-azulado `#8A9BB8` (secundário).
- **Estados:** verde `#3ECF8E` (positivo/entrada), vermelho `#F0526B` (negativo/saída).
- **Tipografia:** Montserrat (títulos) + Inter (corpo).
- **Tom de voz:** direto, de comando, motivacional. Saudação: "Fala, Piloto". Assistente de IA com personagem próprio (nome a definir).
- **Estilo:** dark mode, cantos arredondados, micro-interações e feedback visual de progresso (heatmap, %, gráficos) como fonte de dopamina.

## 5. Módulos

### 5.1 Núcleo (MVP — fase 1)

**Dashboard (Home)**
Tela de abertura. Saudação "Fala, Piloto" com data, botão de destaque para o assistente, resumo do dia, lista de tarefas, streak dos últimos 7 dias e progresso de metas.

**Assistente de IA (Claude) — coração do produto**
Caixa de conversa que interpreta linguagem natural e cria registros estruturados via tool calling. Abas: Resumo, Finanças, Agenda. Exemplos:
- "Gastei R$500 no mercado" → registra saída, categoria Alimentação, R$500.
- "Recebi R$3000 de salário" → registra entrada.
- "Treinei hoje" → marca hábito Treinar.
- "Reunião com cliente sexta 14h" → cria evento na agenda.
Mantém histórico de conversa por usuário.

**Financeiro**
Entradas, saídas, saldo, % economizado. Gráfico donut de gastos por categoria, evolução dos últimos 6 meses, orçamento por categoria (Alimentação, Lazer, Assinaturas, Outros — extensível) com barra de progresso. Lista de transações do mês com busca e filtros. Botões Nova Transação e Exportar. Navegação por mês.

**Hábitos**
Grid de hábitos com marcação diária (checkbox) e % de conclusão por hábito. Criação/edição de hábitos. Cálculo de streak.

**Progresso**
Gráfico de linha do mês + heatmap estilo GitHub dos hábitos ao longo dos dias, com o dia atual em destaque. É a tela que materializa a "sensação de avanço".

**Tarefas**
Lista de tarefas diárias, marcação de conclusão, prioridade. Integrada ao Dashboard e criável via IA.

**Metas**
Metas com valor-alvo, valor atual, prazo e % de progresso. Exibidas no Dashboard.

### 5.2 Módulo de Vendas (paywall — placeholder no MVP)

No MVP entra apenas como **arquitetura + placeholder**: rota separada, feature flag `is_premium` no perfil, tela de venda (upgrade) e tela bloqueada com teaser de "metas de ligação".

Especificação futura (fases 2+): contador de ligações diárias, meta semanal/mensal de discagens, taxa de conversão, cadência de follow-up, placar de prospecção.

## 6. Arquitetura técnica

- **Frontend:** Next.js 15 (App Router) + React + TypeScript, mobile-first.
- **UI:** Tailwind CSS + shadcn/ui. Navegação por tab bar inferior no mobile.
- **Backend:** Supabase (Postgres + Auth + Row Level Security). Multiusuário desde o dia 1.
- **IA:** API da Anthropic (Claude) com tool calling. Chamada via route handler no Next (a chave nunca vai ao cliente).
- **Deploy:** Vercel (tier gratuito no MVP).
- **PWA:** instalável no celular já no MVP.
- **Desktop nativo:** empacotamento com Tauri em etapa posterior, reaproveitando o mesmo app web.
- **Paywall:** MVP usa flag `is_premium`. Fase 3 pluga Stripe (ou gateway brasileiro) sem reestruturação.

## 7. Modelo de dados (rascunho)

- `profiles` — id, user_id, nome, is_premium, created_at.
- `transactions` — id, user_id, tipo (entrada/saida), valor, categoria, descricao, data.
- `budgets` — id, user_id, categoria, limite, mes.
- `habits` — id, user_id, nome, meta_frequencia, ativo.
- `habit_logs` — id, habit_id, user_id, data, concluido.
- `tasks` — id, user_id, titulo, concluida, prioridade, data.
- `goals` — id, user_id, titulo, valor_alvo, valor_atual, prazo.
- `events` — id, user_id, titulo, data_hora, descricao.
- `ai_messages` — id, user_id, role, content, created_at.
- (Vendas, futuro) `sales_calls`, `sales_goals`.

Todas as tabelas com RLS por `user_id`.

## 8. Ferramentas do assistente (tool calling)

`registrar_transacao`, `criar_tarefa`, `marcar_habito`, `criar_evento`, `criar_meta`, `consultar_resumo`. Cada uma valida e grava via Supabase.

## 9. Fora de escopo do MVP

Lógica real do Módulo de Vendas, cobrança/planos, onboarding de captação, colaboração multiusuário/times, integrações externas (calendário, banco).

## 10. Métrica de sucesso do MVP

Você (Piloto zero) usando diariamente por 30 dias, registrando gastos/hábitos majoritariamente **pela conversa com a IA**, e sentindo o "avanço" pelo heatmap e pelos KPIs.
