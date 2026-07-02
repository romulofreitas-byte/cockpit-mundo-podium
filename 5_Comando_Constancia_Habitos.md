# COMANDO — Grid de Constância + reatividade em tempo real (Treino / Corrida / Cockpit) — colar no Cursor

> Objetivo: replicar (na régua Pódium) a mecânica dos prints de referência — grid de hábitos
> por dia do mês onde a MARCAÇÃO recalcula o gráfico/heatmap acima EM TEMPO REAL.
> Formato: grid do mês (1-31). Marcação: POR INTENSIDADE (não binária).
> Segue o design system do comando 1 e o padrão de preenchimento rápido do comando 3.

---

## 1. O CONCEITO

Duas peças acopladas que reagem uma à outra:
- **Grid de constância** (embaixo): linhas = hábitos, colunas = dias do mês. O Piloto marca o dia.
- **Telemetria + heatmap** (em cima): recalcula na hora a cada marcação. Marcou → a linha sobe → sensação de avanço imediata.

O valor está no LOOP DE FEEDBACK: a ação embaixo muda a visualização em cima instantaneamente. É a materialização do "não quebra a linha hoje" e do "dias na pista".

---

## 2. MARCAÇÃO POR INTENSIDADE (não binária)

Cada hábito tem uma META NUMÉRICA diária (`meta_valor`) e uma UNIDADE (`unidade`). O Piloto registra QUANTO fez, não só "fez/não fez".

Exemplos:
- "Beber água" → meta 4, unidade "litros". Registrou 2 → 50% do dia.
- "Discar" → meta 30, unidade "ligações". Registrou 18 → 60%.
- "Treinar" → meta 1, unidade "sessão". Registrou 1 → 100% (hábito efetivamente binário, caso particular de meta=1).

A intensidade (0 a 100%+) controla:
- A OPACIDADE da célula no grid (0% = vazia; 100% = ouro cheio; acima de 100% = ouro cheio + micro-indicador de "superou").
- O cálculo do progresso do mês, do streak e do "dias na pista".

Interação de marcação:
- Tap na célula do dia → abre um mini-stepper inline (− valor +) OU um input rápido, na régua do preenchimento rápido (comando 3). Confirmar em 1 gesto.
- Default do tap simples: se meta=1, marca 100% direto. Se meta>1, abre o stepper.
- Long-press/duplo-tap: marca 100% direto (atalho pra "bati a meta").
- Tudo editável depois. Registro rápido e sujo é OK.

---

## 3. MODELAGEM (Supabase, RLS por user_id)

Estenda `habits`:
- `id, user_id, nome, unidade text, meta_valor numeric default 1, cor text default 'gold', ativo bool, ordem int, created_at`

`habit_logs` vira quantitativo:
- `id, habit_id, user_id, data date, valor numeric` (quanto fez naquele dia)
- Índice único (habit_id, data) — um registro por hábito por dia; re-marcar faz upsert.
- Intensidade calculada = min(valor / meta_valor, ...). Não gravar a intensidade; derivar na leitura.

---

## 4. REATIVIDADE EM TEMPO REAL (o pulo do gato)

O grid (Treino), o heatmap+telemetria (Corrida) e o "dias na pista" (Cockpit) LEEM o mesmo estado de `habit_logs`. Marcar em qualquer lugar atualiza todos.

Implementação:
- **Optimistic update:** a UI reage ANTES do banco confirmar (marca a célula, sobe a linha), e reconcilia quando o Supabase responde. Se falhar, reverte com aviso curto. Nunca deixar o Piloto esperando o round-trip pra ver o feedback.
- Estado compartilhado no client (ex.: React Query / SWR com cache por mês, ou Zustand) invalidado/atualizado na marcação.
- Recalcular na hora, no client: progresso do mês (média das intensidades diárias), streak (dias consecutivos com ≥1 hábito na meta, ou regra a definir), "dias na pista" do Cockpit.
- Ao marcar: micro-animação na célula (pulse + fade da cor), e a telemetria re-anima o trecho afetado.

---

## 5. VISUAL (régua Pódium — ver comando 1)

**Grid (Treino):**
- Linhas = hábitos (nome à esquerda, unidade/meta em mute embaixo do nome). Colunas = dias 1–31.
- Célula: quadrado com raio 3px. Vazia = rgba(255,255,255,.05). Preenchida = ouro (#F4B71E) com opacity = intensidade (mín 0.25 pra ser visível, até 1.0). >100% = ouro cheio + ponto/anel sutil.
- Dia de hoje: anel ouro fino ao redor da coluna/célula.
- Dias futuros: levemente esmaecidos, não clicáveis.
- Sem linhas de grade pesadas; separar por respiro e hairline. Nada de tabela com bordas grossas (proibição do comando 1).
- Streak de cada hábito: número pequeno em ouro à direita da linha (ex.: "12🔥" sem emoji — usar um traço/ícone sóbrio).
- Scroll horizontal no mobile (dias) com o nome do hábito fixo à esquerda (sticky).

**Telemetria + heatmap (Corrida):**
- Em cima: traçado de telemetria do mês (mesma estética da home) — sobe/desce conforme as intensidades.
- Heatmap: releitura do grid em visão de intensidade agregada por dia (todas as linhas somadas), estilo GitHub mas em ouro proporcional, dia atual com anel.
- Ao marcar no Treino e voltar pra Corrida (ou se lado a lado), tudo já reflete.

**Cockpit:**
- O "dias na pista" (dado-herói) e o "Treino de hoje %" leem esse mesmo estado. Marcou no Treino → herói do Cockpit sobe.

---

## 6. COPY (voz Pódium)

- Título da tela: "Treino" / "Constância".
- Hábito batido no dia: micro-confirmação seca ("Na meta.").
- Streak em risco (não marcou hoje e já é fim do dia): aviso na voz Pódium sem culpa exagerada ("Não quebra a linha. Ainda dá tempo.").
- Estado vazio: "Sem hábito na pista ainda. Cria o primeiro movimento." + CTA.
- Nada de superlativo vago. Sem "incrível".

---

## 7. PROIBIÇÕES ESPECÍFICAS

- NÃO fazer tabela com bordas grossas tipo planilha Excel.
- NÃO usar verde/cores aleatórias nas células — a intensidade é OURO (Regra do Amarelo: constância é vitória diária).
- NÃO travar a UI esperando o banco — optimistic update obrigatório.
- NÃO transformar a marcação num formulário. Máx 1 gesto (comando 3).

---

## 8. ENTREGA

1. Migration estendendo `habits` e `habit_logs` (seção 3).
2. Grid de constância do mês (Treino) com marcação por intensidade em 1 gesto.
3. Reatividade em tempo real: marcar no Treino atualiza Corrida e Cockpit (optimistic).
4. Heatmap + telemetria (Corrida) relendo o mesmo estado.
Demonstre: registrar "2 de 4 litros" num dia e mostrar a célula preencher pela metade E a telemetria/heatmap/dado-herói reagirem na hora — nos 3 breakpoints.
