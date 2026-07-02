# Prompt-Mestre — Cursor (bootstrap do projeto)

> Cole este conteúdo no chat do Cursor (modo Agent) para iniciar o projeto.
> Ajuste o nome do app quando definido. Usuários = "Piloto".

---

## Contexto do projeto

Você é um engenheiro sênior full-stack. Vamos construir um **app de produtividade pessoal mobile-first**, com um núcleo gratuito (finanças, hábitos, tarefas, metas e um assistente de IA conversacional) e um módulo de vendas atrás de paywall (placeholder por enquanto). Usuários são chamados de **"Piloto"**. Identidade visual **navy blue + dourado**.

Construa de forma incremental, explicando cada passo, e pare para eu validar ao fim de cada fase.

## Stack obrigatória

- **Next.js 15** (App Router) + **React** + **TypeScript**.
- **Tailwind CSS** + **shadcn/ui**.
- **Supabase** (Postgres + Auth + Row Level Security).
- **API da Anthropic (Claude)** com tool calling, chamada exclusivamente por route handler no servidor (a chave `ANTHROPIC_API_KEY` nunca deve ir ao cliente).
- Deploy alvo: **Vercel**. App deve ser **PWA instalável**.
- Mobile-first, com **tab bar de navegação inferior** no mobile.

## Design system (tokens)

- Fundo: `#0A1628`; superfícies: `#0F1E38` e `#13233F`; bordas: `#1E3255`.
- Acento (dourado): `#F4B71E`.
- Texto: `#F5F7FA` (primário), `#8A9BB8` (secundário).
- Positivo/entrada: `#3ECF8E`; negativo/saída: `#F0526B`.
- Fontes: **Montserrat** (títulos) e **Inter** (corpo).
- Dark mode, cantos arredondados, micro-interações, foco em feedback visual de progresso.
- Configure esses tokens no `tailwind.config` e em CSS variables.

## Estrutura de pastas sugerida

```
/app
  /(auth)            -> login, cadastro
  /(app)             -> área logada (layout com tab bar)
    /dashboard
    /financeiro
    /habitos
    /progresso
    /tarefas
    /metas
    /assistente      -> chat com Claude
    /vendas          -> placeholder atrás de paywall
  /api
    /assistente      -> route handler que chama a Anthropic API + tool calling
/components
  /ui                -> shadcn
  /charts            -> donut, linha, heatmap
/lib
  /supabase          -> client + server helpers
  /anthropic         -> chamada à API e definição das tools
  /types
/supabase
  /migrations        -> SQL do schema
```

## Modelo de dados (crie as migrations SQL, com RLS por user_id)

- `profiles(id, user_id, nome, is_premium bool default false, created_at)`
- `transactions(id, user_id, tipo enum('entrada','saida'), valor numeric, categoria text, descricao text, data date, created_at)`
- `budgets(id, user_id, categoria text, limite numeric, mes text)`
- `habits(id, user_id, nome text, meta_frequencia int, ativo bool, created_at)`
- `habit_logs(id, habit_id, user_id, data date, concluido bool)`
- `tasks(id, user_id, titulo text, concluida bool, prioridade int, data date)`
- `goals(id, user_id, titulo text, valor_alvo numeric, valor_atual numeric, prazo date)`
- `events(id, user_id, titulo text, data_hora timestamptz, descricao text)`
- `ai_messages(id, user_id, role text, content text, created_at)`

Habilite RLS em todas e crie policies que restringem cada linha ao `auth.uid()`.

## Assistente de IA (tool calling)

Implemente um route handler `/api/assistente` que:
1. Recebe a mensagem do Piloto + histórico.
2. Chama a Anthropic API com estas tools:
   - `registrar_transacao(tipo, valor, categoria, descricao, data)`
   - `criar_tarefa(titulo, prioridade, data)`
   - `marcar_habito(nome_habito, data)`
   - `criar_evento(titulo, data_hora, descricao)`
   - `criar_meta(titulo, valor_alvo, prazo)`
   - `consultar_resumo(periodo)`
3. Executa a tool chamada gravando no Supabase e devolve confirmação em linguagem natural (ex.: "Gasto registrado: Compras no mercado R$ 500,00.").
Mantenha o histórico em `ai_messages`.

## Módulo de Vendas (apenas placeholder agora)

- Rota `/vendas` protegida por `is_premium`.
- Se `is_premium = false`: tela de venda (upgrade) com teaser de "metas de ligação".
- Se `true`: tela placeholder "Em breve". Sem lógica real ainda.

## Ordem de construção (pare para validação ao fim de cada etapa)

1. **Setup:** Next 15 + TS + Tailwind + shadcn + tokens do design system + PWA.
2. **Auth + Supabase:** cliente/servidor, tabela `profiles`, login/cadastro, layout logado com tab bar.
3. **Migrations:** todo o schema com RLS.
4. **Financeiro:** CRUD de transações, KPIs, donut, orçamento, lista com filtros.
5. **Hábitos + Progresso:** grid de marcação, streak, heatmap, gráfico do mês.
6. **Tarefas + Metas + Dashboard:** integração das telas no Dashboard.
7. **Assistente Claude:** route handler + tool calling + UI de chat com abas.
8. **Vendas (placeholder):** paywall por `is_premium`.

## Regras

- Não exponha a `ANTHROPIC_API_KEY` no cliente em nenhuma hipótese.
- Comente decisões importantes e mantenha os componentes pequenos e reutilizáveis.
- Priorize a experiência mobile em cada tela antes de pensar no desktop.

Comece pela etapa 1 e me mostre o resultado antes de seguir.
