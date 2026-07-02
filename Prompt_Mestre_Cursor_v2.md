# Prompt-Mestre — Cursor (bootstrap do app Mundo Pódium)

> Cole no chat do Cursor (modo Agent) para iniciar o projeto.
> Usuários = "Pilotos". Copiloto de IA = "Agente Pódium". Conceito = "Cockpit".
> **Comandos de refinamento:** [`COMANDOS_CURSOR.md`](COMANDOS_CURSOR.md) (ordem 1 → 3 → 2).
> Ajuste o nome do app quando definido.

---

## Contexto

Você é um engenheiro sênior full-stack + design lead. Vamos construir um **cockpit pessoal de execução**, **responsivo (Mobile, Tablet e Desktop)**, para o ecossistema Mundo Pódium. Núcleo gratuito (finanças, hábitos/"Treino", tarefas, metas/"Chegada ao Pódium", e o copiloto de IA "Agente Pódium") + um **Cockpit de Cold Call** destravado por flag para quem está no Acelerador/Plataforma.

Estética: **premium, dark, tecnológica e minimalista** — navy noturno + ouro, glassmorfismo disciplinado, layout orgânico (menos caixas), hierarquia tipográfica forte, efeitos equilibrados. Nada de flat lúdico.

Construa incremental, explicando cada passo, e **pare para eu validar ao fim de cada etapa**. Priorize mobile, mas garanta tablet e desktop em cada tela.

## Stack obrigatória

- **Next.js 15** (App Router) + **React** + **TypeScript**.
- **Tailwind CSS** + **shadcn/ui**. Fonte **Sora** (Google Fonts), pesos Regular/Medium/Bold/ExtraBold.
- **Supabase** (Postgres + Auth + Row Level Security).
- **API da Anthropic (Claude)** com tool calling, SÓ via route handler no servidor (`ANTHROPIC_API_KEY` nunca no cliente).
- Deploy alvo **Vercel**; app **PWA instalável**.

## Design system (tokens — configure em tailwind.config + CSS vars)

**Fonte da verdade:** [`1_Comando_Cirurgico_Design.md`](1_Comando_Cirurgico_Design.md) + [`cockpit_agente_v3.html`](cockpit_agente_v3.html).

- Fundo: `#080D1C` (`--navy`); camadas `ambient` + `grid-lines` obrigatórias.
- Acento ouro: `#F4B71E` — REGRA DO AMARELO: só vitória, dado-chave, CTA.
- Texto: `#E7ECF7` (primário), `#586A8C` (secundário), `#31415F` (terciário).
- Hairlines: `rgba(255,255,255,.055)` / `.10` no hover.
- Positivo: `#2FD08A`; negativo: `#E8556E` — uso escasso.
- Tipografia: Sora, base 14px. Dado-herói clamp gigante gold; eyebrows uppercase 9.5–11px.
- Layout orgânico: hairline + respiro, stats inline, feeds leves, gauges radiais — sem grid de cards.
- Gráficos: telemetria SVG + barras editoriais — sem donut genérico.
- Glassmorfismo: `backdrop-filter` em no máximo 1 camada por tela.
- Motion: 150–900ms, `prefers-reduced-motion`. Foco de teclado visível.

## Responsividade (obrigatória em TODA tela)

- Breakpoints: base = mobile, `md` = tablet, `lg`/`xl` = desktop.
- **Mobile:** tab bar inferior; um foco por tela.
- **Tablet:** 2 colunas onde fizer sentido; navegação em rail lateral compacto.
- **Desktop:** sidebar fixa à esquerda + conteúdo em grid fluido; o Cockpit vira painel de instrumentos (dado-herói + módulos ao redor, sem virar planilha).
- Mesmo componente se reorganiza por breakpoint — não crie telas duplicadas.

## Assets de marca (o usuário vai colocar em /public com estes nomes)

`logo_horizontal_claro.png`, `logo_horizontal_escuro.png`, `logo_vertical_claro.png`, `logo_vertical_escuro.png`, `logo_horizontal_mono_branco.png`, `simbolo_cor.png`, `simbolo_branco.png`, `simbolo_preto.png`, `avatar_quadrado_1024.png`, `avatar_capa_1024.png`, `banner_v4.png`.
Em fundo navy escuro, use as versões claras/brancas do logo e `simbolo_cor.png`/`simbolo_branco.png`. Referencie por esses nomes; se um arquivo faltar, use um placeholder com o mesmo nome.

## Estrutura de pastas

```
/app
  /(auth)                -> login, cadastro
  /(app)                 -> área logada (layout responsivo: tab bar mobile / sidebar desktop)
    /cockpit             -> home
    /financeiro
    /treino              -> hábitos
    /corrida             -> progresso (heatmap + telemetria)
    /tarefas
    /metas               -> Chegada ao Pódium
    /agente              -> chat com o Agente Pódium
    /vendas              -> Cockpit de Cold Call (flag de acesso)
  /api
    /agente              -> route handler: Anthropic API + tool calling
/components
  /ui                    -> shadcn
  /charts                -> telemetria (SVG), heatmap, barras editoriais
  /layout                -> nav responsiva (tab bar + sidebar)
/lib
  /supabase
  /anthropic             -> chamada + definição das tools
  /types
/supabase/migrations
/public                  -> assets de marca
```

## Modelo de dados (migrations SQL, RLS por user_id em todas)

- `profiles(id, user_id, nome, acesso_cockpit_vendas bool default false, created_at)`
- `transactions(id, user_id, tipo enum('entrada','saida'), valor numeric, categoria text, descricao text, data date, created_at)`
- `budgets(id, user_id, categoria text, limite numeric, mes text)`
- `habits(id, user_id, nome text, meta_frequencia int, ativo bool, created_at)`
- `habit_logs(id, habit_id, user_id, data date, concluido bool)`
- `tasks(id, user_id, titulo text, concluida bool, prioridade int, data date)`
- `goals(id, user_id, titulo text, valor_alvo numeric, valor_atual numeric, prazo date)`
- `events(id, user_id, titulo text, data_hora timestamptz, descricao text)`
- `prospecting_daily(id, user_id, data date, discagens int, atendidas int, reunioes int, valor_pipeline numeric, observacao text, updated_at)` — unique `(user_id, data)`
- `ai_messages(id, user_id, role text, content text, created_at)`

Migration completa: [`supabase/migrations/001_schema.sql`](supabase/migrations/001_schema.sql). Habilite RLS e policies restringindo cada linha a `auth.uid()`.

## Agente Pódium (tool calling)

Route handler `/api/agente` que:
1. Recebe mensagem do Piloto + histórico.
2. Chama a Anthropic API com as tools:
   - `registrar_transacao(tipo, valor, categoria, descricao, data)`
   - `criar_tarefa(titulo, prioridade, data)`
   - `marcar_habito(nome_habito, data)`
   - `criar_evento(titulo, data_hora, descricao)`
   - `criar_meta(titulo, valor_alvo, prazo)`
   - `registrar_prospeccao(discagens?, atendidas?, reunioes?, valor_pipeline?, data?, observacao?)` — só se `acesso_cockpit_vendas`; upsert em `prospecting_daily`
   - `consultar_resumo(periodo)`
3. Executa a tool gravando no Supabase e devolve confirmação em linguagem natural, na voz Pódium (direta, sem clichê). Ex.: "Anotado: almoço, R$50. Tá na pista."
4. Salva histórico em `ai_messages`.

## Cockpit de Cold Call (placeholder no MVP)

Rota `/vendas` protegida por `acesso_cockpit_vendas`. Sem acesso → tela editorial + teaser. Com acesso → placeholder "Em breve" + registro de métricas via `registrar_prospeccao` e quick-add tipo "Ligação".

## Entrada de dados (quick-add)

Implementar conforme [`3_Padrao_Preenchimento_Rapido.md`](3_Padrao_Preenchimento_Rapido.md): FAB "+" persistente, bottom sheet/popover, um gesto para confirmar.

## Voz da interface (copy)

Tom Pódium: direto, de comando, sem guru. Vocabulário F1 nas telas (Cockpit, Treino, Corrida, Pit Stop, Chegada ao Pódium, Pista). Empty states convidam à ação; erros diretos, sem desculpa. NÃO usar "venda não é dom" nem superlativos vagos. Microcopy pode usar frases já existentes ("Volume é rei", "O ouro está no follow-up") — não invente frases atribuídas a pessoas reais.

## Ordem de construção (pare para validação ao fim de cada etapa)

1. **Setup:** Next 15 + TS + Tailwind + shadcn + Sora + tokens + PWA + layout responsivo base (tab bar mobile / sidebar desktop).
2. **Auth + Supabase:** cliente/servidor, `profiles`, login/cadastro, área logada responsiva.
3. **Migrations:** schema completo com RLS.
4. **Financeiro:** CRUD, KPIs, barras editoriais por categoria, telemetria 6 meses, orçamento, feed de transações com filtros — mobile/tablet/desktop.
5. **Treino + Corrida:** feed de hábitos com toggle, streak, heatmap, telemetria do mês.
6. **Tarefas + Metas + Cockpit (home):** integração no Cockpit responsivo.
7. **Agente Pódium:** route handler + tool calling + UI conversacional (sem abas, sem balões pesados).
8. **Quick-add "+"** + `registrar_prospeccao` (flag vendas).
9. **Cockpit de Cold Call:** placeholder por flag.
10. **Auditoria UX:** [`2_Comando_Revisao_Usabilidade.md`](2_Comando_Revisao_Usabilidade.md) — por último.

## Regras

- `ANTHROPIC_API_KEY` jamais no cliente.
- Toda tela precisa passar por mobile, tablet e desktop antes de considerar pronta.
- Componentes pequenos e reutilizáveis; comente decisões importantes.
- Gaste a ousadia visual num só lugar por tela (o dado-herói / a telemetria); mantenha o resto quieto e disciplinado.

Comece pela etapa 1 e me mostre o resultado (com prints/descrição dos 3 breakpoints) antes de seguir.
