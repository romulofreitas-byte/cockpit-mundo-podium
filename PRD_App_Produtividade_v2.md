# PRD — App de Produtividade Mundo Pódium (nome a definir)

> Documento de requisitos do produto. Base para o desenvolvimento no Cursor.
> **Usuários = "Pilotos".** Copiloto de IA = **"Agente Pódium".** Conceito central = **Cockpit**.
> Identidade: navy noturno + ouro, premium, dark, tecnológico e minimalista.
> Versão 2.1 — MVP (fase 1: uso pessoal), já responsivo Mobile / Tablet / Desktop.
> **Comandos Cursor (design/UX):** ver [`COMANDOS_CURSOR.md`](COMANDOS_CURSOR.md) — ordem 1 → 3 → 2.

---

## 1. Visão

Um **cockpit pessoal de execução**, responsivo (Mobile, Tablet e Desktop), que dá ao Piloto a sensação constante de estar atravessando o limbo e subindo ao pódium — dia após dia. O núcleo é gratuito e genérico (finanças, hábitos, tarefas, metas e o copiloto de IA). Sobre ele, um **Cockpit de Cold Call** liberado para quem está no Acelerador/Plataforma.

O diferencial central é a **entrada por conversa**: o Piloto fala em linguagem natural com o Agente Pódium ("Gastei R$500 no mercado", "Treinei hoje", "Reunião sexta 14h") e o sistema estrutura o registro, sem formulário.

A metáfora que organiza tudo: **o app é o cockpit do Piloto.** Cada tela responde a "onde estou na pista agora e qual o próximo movimento".

## 2. Posicionamento no ecossistema

- **App standalone que conversa com a casa.** Não duplica a Plataforma (Circle). Ele é a ferramenta de execução diária; a Plataforma segue sendo comunidade, conteúdo e lives. O app puxa o Piloto para a casa e vice-versa.
- **O Cockpit de Cold Call é benefício de quem já está no Acelerador/Plataforma** — não um add-on avulso. No app, ele é destravado por um flag de acesso (ver seção 6).

## 3. Objetivos por fase

- **Fase 1 — Pessoal:** produto funcional para uso próprio. Valida a experiência e o copiloto.
- **Fase 2 — Mundo Pódium:** multiusuário real, Cockpit de Cold Call completo, integração leve com a casa.
- **Fase 3 — Escala:** onboarding, planos e captação.

## 4. Personas

- **Piloto (núcleo):** quer organizar dinheiro, criar hábitos e sentir avanço diário.
- **Piloto do Acelerador/Plataforma:** o mesmo Piloto + o Cockpit de Cold Call (metas de discagem, pipeline, follow-up).

## 5. Identidade visual — "Território Pódium Premium"

**Fonte da verdade para tokens e componentes:** [`1_Comando_Cirurgico_Design.md`](1_Comando_Cirurgico_Design.md) e referência [`cockpit_agente_v3.html`](cockpit_agente_v3.html).

**Fim do flat lúdico.** A régua é performance: dark, sóbrio, tecnológico, minimalista.

- **Base cromática — navy noturno** (`#080D1C`), com camadas `ambient` + `grid-lines` (não navy chapado).
- **Acento — ouro `#F4B71E`** obedecendo à **Regra do Amarelo**: só destaque — vitória, dado-chave, CTA. Nunca enfeite.
- **Texto:** `#E7ECF7` (primário), `#586A8C` (secundário), `#31415F` (terciário).
- **Estados:** verde `#2FD08A` (dinheiro/positivo), vermelho `#E8556E` (negativo/prioridade alta). Uso escasso.
- **Tipografia — Sora**, base 14px. Dado-herói gigante em gold; eyebrows 9.5–11px uppercase; dois pesos de destaque: 500 e 800.
- **Layout orgânico (menos caixas):** hairline + respiro, não grid de cards. Stats inline, feeds leves, gauges radiais.
- **Gráficos:** telemetria SVG (traçado de pista), barras editoriais por categoria — **sem donut genérico**.
- **Glassmorfismo disciplinado:** `backdrop-filter` em no máximo uma camada por tela (tab bar, composer).
- **Motion:** transições 150–900ms, `prefers-reduced-motion` respeitado.

## 6. Módulos

### 6.1 Núcleo (MVP)

**Cockpit (Home)** — abertura com saudação na voz Pódium, dado-herói do dia, próximo movimento, streak ("dias na pista"), progresso de metas. Botão de destaque para o Agente Pódium.

**Agente Pódium (copiloto de IA)** — presença conversacional minimalista (sem moldura de chat, sem abas). Interpreta linguagem natural e cria registros via tool calling. Mantém histórico por Piloto. Ver [`3_Padrao_Preenchimento_Rapido.md`](3_Padrao_Preenchimento_Rapido.md).

**Financeiro** — entradas, saídas, saldo, % economizado, **barras editoriais por categoria**, evolução de 6 meses como **telemetria**, orçamento por categoria, lista de transações (feed leve) com busca/filtro, navegação por mês.

**Treino (Hábitos)** — grid de marcação diária, % de conclusão, streak.

**Corrida (Progresso)** — gráfico do mês como telemetria + heatmap estilo GitHub, dia atual em destaque ouro.

**Tarefas** — lista diária, conclusão, prioridade. Integrada ao Cockpit e ao copiloto. Micro-ritual opcional (contagem 5→1) antes de iniciar uma tarefa travada.

**Metas (Chegada ao Pódium)** — valor-alvo, atual, prazo, % de progresso.

### 6.2 Cockpit de Cold Call (acesso Acelerador/Plataforma)

No MVP entra como **estrutura + placeholder** destravado por flag `acesso_cockpit_vendas`:
- Se sem acesso: tela explicando que o Cockpit é benefício do Acelerador/Plataforma, com teaser.
- Se com acesso: placeholder "Em breve" + registro de métricas diárias via Agente/quick-add (`registrar_prospeccao`: discagens, atendidas, reuniões, pipeline).

Especificação futura (mapeada do método, tudo **configurável** — nada cravado): contador de discagens do dia com meta; placar do pipeline (discagens → atendidas → reuniões → R1 → R2 → fechado) com taxa de conversão; CRM leve com próxima atividade obrigatória (mata o "limbo do esquecimento"); follow-up tracker (primeiro follow-up por telefone); reset de frustração pós-não (micro-ritual de 5s); qualificação de leads em 3 níveis como checklist antes de discar.

### 6.3 Entrada de dados (padrão transversal)

Dois caminhos sempre disponíveis — ver [`3_Padrao_Preenchimento_Rapido.md`](3_Padrao_Preenchimento_Rapido.md):
1. **Conversa com o Agente** (principal): linguagem natural → tool calling → confirmação curta na voz Pódium.
2. **Quick-add "+"** (fallback): FAB persistente, bottom sheet/popover, um gesto para confirmar.

Com `acesso_cockpit_vendas`, o quick-add e o Agente ganham o tipo **Ligação** / tool `registrar_prospeccao`.

## 7. Responsividade (Mobile / Tablet / Desktop) — obrigatória

- **Mobile-first.** Breakpoints Tailwind: base (mobile), `md` (tablet), `lg`/`xl` (desktop).
- **Mobile:** navegação por **tab bar inferior**; um foco por tela; dado-herói ocupa o topo.
- **Tablet:** layout de 2 colunas onde fizer sentido; tab bar pode virar rail lateral compacto.
- **Desktop:** **sidebar de navegação** fixa à esquerda + área de conteúdo em grid fluido; o Cockpit vira um painel de instrumentos com o dado-herói e módulos secundários ao redor (aproveitando a largura sem virar planilha).
- O mesmo componente se reorganiza por breakpoint — não são telas separadas.

## 8. Arquitetura técnica

- **Frontend:** Next.js 15 (App Router) + React + TypeScript.
- **UI:** Tailwind CSS + shadcn/ui; fonte Sora.
- **Backend:** Supabase (Postgres + Auth + RLS). Multiusuário desde o dia 1.
- **IA:** API da Anthropic (Claude) com tool calling, via route handler (chave nunca no cliente).
- **Deploy:** Vercel (gratuito no MVP). **PWA instalável.**
- **Desktop nativo:** Tauri em etapa posterior, reaproveitando o mesmo app.
- **Acesso ao Cockpit de Vendas:** flag `acesso_cockpit_vendas` no perfil (fase futura pode sincronizar com a Plataforma).

## 9. Assets de marca (mesmos nomes do projeto)

O app deve consumir os arquivos pelos nomes já usados: `logo_horizontal_claro.png`, `logo_horizontal_escuro.png`, `logo_vertical_claro.png`, `logo_vertical_escuro.png`, `logo_horizontal_mono_branco.png`, `simbolo_cor.png`, `simbolo_branco.png`, `simbolo_preto.png`, `avatar_quadrado_1024.png`, `avatar_capa_1024.png`, `banner_v4.png`. Em fundo navy escuro, usar as versões claras/brancas do logo e `simbolo_cor.png` ou `simbolo_branco.png` conforme o contexto.

## 10. Voz da interface (copy)

Tom Pódium: direto, de comando, sem clichê de guru. Vocabulário de F1 aplicado às telas — Largada, Treino, Corrida, Pit Stop (revisão), Chegada ao Pódium (metas), Pista. Empty states como convite à ação, erros diretos e sem desculpa. **Não usar** "venda não é dom" nem superlativos vagos. Frases proprietárias já existentes podem aparecer como microcopy ("Volume é rei", "O ouro está no follow-up") — sem inventar novas atribuídas ao Rômulo.

## 11. Modelo de dados — prospecção (MVP)

Tabela `prospecting_daily` — uma linha por Piloto por dia (`user_id`, `data` unique):
- `discagens`, `atendidas`, `reunioes` (int, default 0)
- `valor_pipeline` (numeric, default 0)
- `observacao` (text, opcional)

Tool do Agente: `registrar_prospeccao(discagens?, atendidas?, reunioes?, valor_pipeline?, data?, observacao?)` — incrementa ou define campos informados no dia. Requer `acesso_cockpit_vendas`. Migration: [`supabase/migrations/001_schema.sql`](supabase/migrations/001_schema.sql).

## 12. Fora de escopo do MVP

Lógica real do Cockpit de Cold Call, cobrança/planos, onboarding de captação, integração profunda com o Circle, times/colaboração.

## 13. Métrica de sucesso do MVP

Você (Piloto zero) usando diariamente por 30 dias, registrando majoritariamente **pela conversa com o Agente Pódium**, sentindo o avanço pela Corrida (heatmap/telemetria) e pelos KPIs — nas três telas (mobile, tablet, desktop).
