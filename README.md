# App Pódium — Cockpit de Execução

Hub pessoal de produtividade mobile-first para Pilotos. **Fase 1: preview local com persistência no navegador.**

## Fonte de verdade do produto

| Doc | Uso |
|-----|-----|
| [`.cursor/rules/product.mdc`](.cursor/rules/product.mdc) | **Spec + estado real do código (v4)** — única fonte de verdade |
| [`PRD_App_Produtividade_v2.md`](PRD_App_Produtividade_v2.md) | Requisitos de produto (referência histórica) |
| [`1_Comando_Cirurgico_Design.md`](1_Comando_Cirurgico_Design.md) | Tokens e componentes visuais |
| [`cockpit_agente_v3.html`](cockpit_agente_v3.html) | Referência visual Cockpit + Agente |

Documentos antigos (`PROJECT_KNOWLEDGE_v2/v3`) foram arquivados em [`docs/archive/`](docs/archive/).

## Rodar localmente

```bash
npm install
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000)

### Demo rápida (cockpit pré-preenchido)

```bash
npm run demo
npm run demo:onboarding   # qualificação pré-preenchida
```

Ou acesse [http://localhost:3000/seed](http://localhost:3000/seed)

## Rotas principais

| Rota | Descrição |
|------|-----------|
| `/cockpit` | Home |
| `/qualificacao/inicio` | Largada (onboarding) |
| `/financeiro` | Finanças |
| `/treino` | Hábitos (cards por hobby) |
| `/agente` | Chat IA (mock) |
| `/corrida` | Heatmap e progresso |
| `/tarefas` | Tarefas do dia |
| `/metas` | Chegada ao Pódium |
| `/metas/[id]` | Detalhe da meta |
| `/metas/moodboard` | Moodboard |
| `/dividas` | Dívidas |
| `/rotina` | Rotina + Google Agenda |
| `/vendas` | Cold Call (placeholder) |
| `/login` | Login (mock) |

Redirects legados: `/dashboard`→`/cockpit`, `/habitos`→`/treino`, `/progresso`→`/corrida`, `/assistente`→`/agente`

## Próximos passos (Fase 2)

Ver seção 8.1 de [`.cursor/rules/product.mdc`](.cursor/rules/product.mdc):

- Supabase (Auth + Postgres + RLS)
- Agente Claude com tool calling
- Deploy Vercel + PWA (service worker)

## Variáveis de ambiente (Fase 2)

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_ANON_KEY=
ANTHROPIC_API_KEY=
```
