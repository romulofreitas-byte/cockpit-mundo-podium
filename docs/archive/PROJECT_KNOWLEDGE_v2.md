# PROJECT KNOWLEDGE — App Mundo Pódium (Cockpit de Execução)
### v2 — incorpora Onboarding/Qualificação, Metas, Dívidas, Finanças ampliada, Treino redesenhado, Agente, Rotina/Google Agenda

> Como usar: cole nas Instruções do Projeto. Este documento substitui o v1 — leia a seção 0
> (Changelog) antes de tudo, ela marca o que mudou e o que ficou conflitante.
> Nome do app: A DEFINIR. Usuários = "Pilotos". Copiloto de IA = "Agente Pódium". Conceito = "Cockpit".

---

## 0. CHANGELOG v1 → v2 (leia primeiro)

| Item | v1 | v2 | Status |
|---|---|---|---|
| Entrada no app | Login → Cockpit vazio | Login → **Onboarding de Qualificação** → Cockpit já povoado | novo |
| Metas | tela simples de gauges | **Metas Pessoais** com Moodboard, plano de ação, categorias, frase-motivo | expandido |
| Dívidas | não existia | **seção própria**, plano de saída, integrada às metas financeiras | novo |
| Finanças | Nubank + Itaú | catálogo de instituições do Bacen + cartão de crédito dedicado | expandido |
| Treino | grid do mês por intensidade (decisão fechada v1) | **cards por hobby/esporte** selecionado — grid mantido só como visão agregada opcional | **decisão revista — ver 0.1** |
| Agente | tool calling básico | correção de bugs de valor + escopo ampliado (dúvidas de conteúdo) + **resumo geral sob demanda** | corrigido + expandido |
| Tarefas | criação quebrada; "Prospecção" como tarefa | criação corrigida; **link direto pro Cockpit de Vendas** no lugar de "Prospecção" | corrigido |
| Rotina | não existia como conceito | seção de Rotina ligada ao Google Agenda, tarefas do dia sincronizadas | novo |
| Vendas | módulo pago por flag | **sem alteração neste momento** — só o ponto de entrada nas Tarefas muda | congelado |

### 0.1 Conflito resolvido: Treino
A v1 fechou "grid de constância com intensidade" como padrão único de hábito. O Rômulo testou e achou pouco intuitivo marcar quadradinho + valor. **Decisão v2:** a unidade de interação vira o **card por hobby/esporte**, escolhido pelo Piloto no onboarding ou depois. Cada card tem seu próprio formato de registro (ver seção 6). O grid de constância (calendário do mês) continua existindo, mas como **visualização agregada derivada** dos registros dos cards — não como o método de entrada. `habit_logs` continua sendo a fonte única de dado; muda a *interface* de escrita, não o schema.

---

## 1. O QUE É O APP

Um **cockpit pessoal de execução**, responsivo (Mobile / Tablet / Desktop), que dá ao Piloto
sensação constante de avanço — atravessar o limbo e subir ao pódium, dia após dia.

- **Núcleo gratuito, genérico:** finanças, dívidas, treino, tarefas, rotina, metas (Chegada ao Pódium), progresso (Corrida) e o copiloto de IA (Agente Pódium).
- **Módulo pago:** Cockpit de Cold Call (prospecção ativa), liberado por flag pra quem está no Acelerador/Plataforma.
- **Diferencial central:** entrada de dados por conversa — o Piloto fala em linguagem natural e o Agente estrutura o registro, sem formulário.
- **Diferencial de entrada:** o app não começa em branco. Começa com uma **qualificação completa** — o Piloto só chega ao Cockpit depois de mapear metas, dívidas, finanças e rotina de base. Isso é o "raio-x da vida" que dá sentido a cada número que o app vai mostrar depois.
- **Metáfora que organiza tudo:** o app é o cockpit do Piloto. Cada tela responde a "onde estou na pista agora e qual o próximo movimento".

### Regra estrutural principal (nova, v2)
**Tudo é uma malha, não um conjunto de módulos.** Um dado lançado em qualquer ponto de entrada (Agente, quick-add, import de extrato, onboarding) precisa refletir em todas as seções que dependem dele. Exemplos de conexões obrigatórias:
- Uma meta financeira em "Chegada ao Pódium" puxa o saldo real de "Finanças" para calcular % de progresso automaticamente.
- Uma dívida quitada em "Dívidas" gera um evento no Heatmap e pode disparar um card em "Metas" quando bate uma meta de "vida sem dívida".
- Um treino de corrida registrado em "Treino" atualiza o card de Corrida.
- Qualquer registro (gasto, treino, tarefa concluída, dívida paga, meta avançada) acende uma célula no **Heatmap unificado**.
- Uma tarefa criada com data vira candidata a evento de Rotina/Google Agenda.
- O Agente, quando perguntado "como estou", varre metas + finanças + dívidas + treino + tarefas e responde num resumo único (ver seção 7.3).

Essa regra é o critério de aceite de qualquer feature nova: **se um dado novo não conecta em pelo menos uma outra seção, a feature está incompleta.**

### Posicionamento no ecossistema (mantido)
- App standalone que conversa com a casa — não duplica a Plataforma (Circle).
- Cockpit de Cold Call é benefício de quem está no Acelerador/Plataforma, não add-on avulso.

### Fases de negócio (mantido)
1. **Pessoal (agora):** o Rômulo usando. Valida experiência, onboarding e Agente.
2. **Mundo Pódium:** multiusuário, Cockpit de Cold Call completo, integração leve com a casa.
3. **Escala:** onboarding comercial, planos, captação.

---

## 2. ONBOARDING DE QUALIFICAÇÃO (novo — a porta de entrada)

### 2.1 Princípio
Antes de o Piloto ver qualquer dashboard, ele passa por uma conversa estruturada — conduzida pelo próprio Agente Pódium, não por um formulário de 15 telas — que constrói o raio-x da vida dele. O onboarding **escreve direto nas tabelas reais** (`goals`, `debts`, `transactions`, `bank_accounts`, `habits`). Quando o Piloto chega no Cockpit pela primeira vez, os gauges, o heatmap e a telemetria já têm dado — nunca uma tela vazia genérica de "comece a usar".

### 2.2 Estrutura do fluxo (5 blocos, navegáveis, com "pular por agora" em cada um)

**Bloco 1 — Identidade rápida**
Nome, como quer ser chamado, área de atuação/nicho (linkando com o vocabulário do Mundo Pódium), se já vendeu ativamente (Cold Call) alguma vez — isso não libera o módulo pago, só calibra o tom do Agente.

**Bloco 2 — Metas (baseado na planilha "Metas Piloto Pódium")**
Réplica digital do exercício do Módulo 1 do Workshop Destrava Ligações. Ver seção 3 para estrutura completa. Aqui o Piloto sai de "desejo" pra "meta": título → versão específica → motivo real → prazo → valor. No mínimo 1 meta preenchida é obrigatória pra sair do onboarding; o app oferece categorias sugeridas (pessoal, financeira, lazer, patrimônio) pra não travar em página em branco.

**Bloco 3 — Raio-x financeiro**
Pergunta direta e sem julgamento (a mentoria é clara: "encara a dívida, por maior que seja"):
- Tem dívidas? Quais, com quem, quanto. Alimenta `debts` direto.
- Contas bancárias ativas — escolhe da lista Bacen, não digita nome livre.
- Custo de vida mensal aproximado (gera primeiro orçamento em `budgets`).
- Cartão(ões) de crédito em uso.

**Bloco 4 — Rotina e hábitos**
Seleção de hobbies/esportes (ver seção 6) e nível de conexão com Google Agenda (ativa o link rápido desde já). Aqui também se define o "horário de ouro" do Piloto pro Agente saber quando cutucar (a mentoria fala em janelas de produtividade — pode ser reaproveitado futuramente pra lembretes).

**Bloco 5 — Resumo e primeira missão**
O Agente devolve um resumo em voz Pódium ("Aqui está seu raio-x: 3 metas, 1 dívida de R$X, saldo inicial de R$Y") e sugere a primeira ação do dia — geralmente ligada à meta ou dívida mais urgente. Esse resumo é o mesmo formato reutilizado depois no "resumo geral" do Agente (seção 7.3), criando familiaridade desde o primeiro uso.

### 2.3 Regras de UX do onboarding
- Cada bloco é uma conversa curta, não uma lista de campos — mesmo em modo formulário de fallback, uma pergunta por tela (mobile) / grupo pequeno por tela (desktop).
- Nada é definitivo: tudo editável depois nas seções normais. O onboarding é ponto de partida, não contrato.
- Progresso visível (barra ou "5 de 5 blocos"), sem pressão de tempo.
- Se o Piloto abandonar no meio, o app retoma exatamente onde parou na próxima sessão — nunca reinicia.
- Multiusuário desde o dia 1 (RLS): cada onboarding é isolado por `user_id`.

---

## 3. METAS PESSOAIS (expandido — mesa de comando dos sonhos)

### 3.1 O que a planilha ensina sobre a estrutura certa
A planilha usada no Workshop tem duas camadas:

**Camada 1 — "Minhas Metas" (visão geral):** lista de até 10 metas com título curto, prazo (dia/mês) e status em 3 estados mutuamente exclusivos — *já alcançou* / *está alcançando* / *não alcançou*. É o painel de controle.

**Camada 2 — uma aba por meta (detalhe):** para cada meta, 5 campos que transformam desejo em meta:
1. **Título** da meta (ex.: "Comprar um celular novo")
2. **Detalhe específico** (ex.: "iPhone 18 1TB") — obriga a pessoa a sair do vago
3. **Motivo real** (ex.: "Crescimento profissional, meu celular é ultrapassado") — é aqui que "desejo" vira "meta", porque expõe o porquê
4. **Prazo** (data-alvo)
5. **Valor / investimento necessário**
6. **Frase de afirmação pessoal** (ex.: "Eu sou responsável pelo meu sucesso e pelas minhas ações") — mantra ligado à meta
7. **Plano de ação**: lista numerada de passos concretos e mensuráveis (ex.: "Fazer 100 Ligações", "Fechar 2 Contratos") — não é "esforçar-se mais", é ação rastreável

Essa estrutura vira 1:1 o modelo de dados da seção — ver 3.4.

### 3.2 Telas
- **Chegada ao Pódium (visão geral):** grid de gauges radiais (um por meta ativa), cada um com % de progresso, cor por status (dourado = em andamento saudável, verde = alcançada, vermelho/mute = atrasada). Toque no gauge abre o detalhe.
- **Detalhe da meta:** cabeçalho com foto/moodboard da meta, frase de afirmação em destaque tipográfico, os 5 campos da planilha, sparkline de evolução (se a meta for financeira, puxa saldo real de Finanças), checklist do plano de ação (concluir um passo = evento no Heatmap).
- **Moodboard dos Sonhos:** quadro visual pessoal e privado — o Piloto sobe imagens (upload) ou escolhe entre imagens buscadas, posiciona livremente (drag), pode anexar imagens a metas específicas ou deixar soltas como inspiração geral. Sensação de mural fechado, não de rede social — sem compartilhamento, sem feed de outros Pilotos.
- **Categorias de meta:** pessoal, financeira, lazer, patrimônio — filtráveis na visão geral, cada categoria com um tom de cor sutil dentro da paleta (variação de saturação do dourado, nunca cor nova fora do design system).

### 3.3 Quando a seção aparece "por iniciativa própria" (gatilho de reconexão)
Esta seção deve interromper o fluxo normal em três momentos, sempre puxando a meta mais relevante ao contexto, nunca a lista inteira:
1. **Baixa performance detectada** (sem registro de treino/finanças há N dias, ou tarefas acumuladas sem conclusão) → Agente ou notificação in-app pergunta "Lembra por que você começou?" e mostra a meta + motivo + moodboard.
2. **Sucesso detectado** (meta batendo % alto, sequência boa no heatmap) → reforço positivo explícito ligando o resultado ao motivo registrado ("Isso é o [motivo] se tornando real").
3. **Silêncio prolongado** (dias sem abrir o app) → primeira tela ao retornar não é o Cockpit genérico, é a meta mais próxima do prazo.

### 3.4 Modelo de dados
```
goals
  id, user_id, categoria (pessoal|financeira|lazer|patrimonio),
  titulo, detalhe_especifico, motivo, frase_afirmacao,
  prazo, valor_alvo, valor_atual, status (nao_iniciada|em_andamento|alcancada|atrasada),
  imagem_capa_url, ordem, created_at, updated_at

goal_action_steps
  id, goal_id, descricao, concluido, ordem, created_at

moodboard_items
  id, user_id, goal_id (nullable), imagem_url, texto_legenda,
  posicao_x, posicao_y, largura, created_at
```
`valor_atual` de metas financeiras não é editado manualmente — é **calculado** a partir de `transactions` filtradas por categoria/tag vinculada à meta, reforçando a regra de malha conectada.

---

## 4. DÍVIDAS PESSOAIS (novo)

### 4.1 Princípio (da aula de rotina e finanças)
"Antes de ter sucesso, é preciso organizar a casa." A mentoria é direta: dívida somada a rotina desorganizada trava o resultado. A seção não é sobre culpa — é sobre encarar o número e transformar em plano, no espírito de *O Homem Mais Rico da Babilônia*: pagar-se primeiro, viver abaixo da renda, atacar a dívida com método.

### 4.2 O que a seção faz
- **Cadastro de dívidas** por tipo: bancária, cartão, pessoal (com pessoa física).
- **Estratégia sugerida por tipo**, na voz Pódium e alinhada ao conteúdo da aula:
  - Dívida bancária → orientação sobre rating bancário vs. Serasa, evitar rotativo do cartão, considerar negociação/feirão.
  - Dívida pessoal → orientação de encarar e propor parcela simbólica ao credor ("10 reais é melhor que nada"), nunca sumir.
- **Plano de saída**: valor total, número de parcelas, quanto já foi pago, meta de quitação com data — mesma lógica de meta com prazo usada em `goals`, mas em tabela própria porque tem campos específicos (credor, tipo, parcela).
- **Indicador de "casa organizada"**: um score visual simples (não é score de crédito real) que sobe conforme dívidas são quitadas — vira gatilho de celebração no Heatmap e pode desbloquear uma mensagem de reforço do Agente.
- **Ponte com Finanças**: pagamento de dívida registrado aqui gera uma transação em `transactions` (categoria "Dívida"), e uma transação categorizada como "Dívida" no extrato pode sugerir baixa aqui — deduplicação segue a mesma lógica da seção 8 (Finanças).

### 4.3 Modelo de dados
```
debts
  id, user_id, tipo (bancaria|cartao|pessoal),
  credor_nome, valor_total, valor_pago, numero_parcelas, parcelas_pagas,
  valor_parcela, status (ativa|negociada|quitada), estrategia_nota,
  data_inicio, meta_quitacao, created_at, updated_at
```

---

## 5. FINANÇAS — MÓDULO AMPLIADO

Mantém a arquitetura v1 (três formas de registro convergindo em `transactions`: Agente, manual rápido, import de extrato — ver v1 §6 para deduplicação, que não muda). O que muda em v2:

### 5.1 Cobertura bancária
- Hoje só Nubank e Itaú. **v2 exige catálogo completo de instituições registradas no Banco Central** — tabela de referência `bacen_bancos` (código + nome), populável via lista pública do Bacen, usada em qualquer lugar que hoje é campo de texto livre de banco (onboarding, cadastro de conta, cadastro de cartão).
- Isso não significa integração automática (open finance) nesta fase — significa que o Piloto **escolhe seu banco de uma lista completa** em vez de digitar ou ficar restrito a dois. Import de extrato continua sendo por arquivo (OFX/CSV), não por conexão direta ao banco.

### 5.2 Lançamento direto (gasto/ganho)
Fluxo de quick-add revisado para ser mais direto: valor em foco imediato (teclado numérico já aberto), tipo (gasto/ganho) como toggle visual simples, categoria com sugestão inteligente baseada em histórico, 1 gesto para confirmar. Sem passos extras.

### 5.3 Cartões de crédito (nova subseção)
- Cadastro de cartão vinculado a uma conta/instituição: apelido, limite, dia de fechamento, dia de vencimento, cor de identificação.
- Lançamentos feitos "no cartão" entram em `transactions` com `cartao_id`, permitindo ver fatura projetada antes do fechamento.
- Reforça a orientação da aula: evitar rotativo — se o app detectar padrão de pagamento mínimo/rotativo (fase futura, quando houver dado suficiente), pode gerar um alerta na voz Pódium.

### 5.4 Modelo de dados (adições)
```
bank_accounts  (ajuste: instituicao passa a referenciar bacen_bancos.codigo)
bacen_bancos
  codigo, nome
credit_cards
  id, user_id, bank_account_id, apelido, limite, dia_fechamento, dia_vencimento, cor
transactions (adição)
  cartao_id (nullable, fk credit_cards)
```

---

## 6. TREINO — REDESENHO (cards por hobby/esporte)

### 6.1 Por que mudou
O grid de constância (linha=hábito, coluna=dia, preenchimento por intensidade) ficou pouco intuitivo pra marcar e editar — usuário real teve dificuldade. A decisão v2 é: **a entrada de dado se adapta ao tipo de atividade**, não o contrário.

### 6.2 Como funciona
1. No onboarding (ou depois, a qualquer momento em Treino), o Piloto **seleciona hobbies e esportes** de uma lista (corrida, musculação, natação, ciclismo, yoga, jiu-jitsu, leitura, etc. — lista extensível).
2. Cada seleção gera um **card individual**, com o formato de registro adequado à prática, seguindo boas práticas de performance/saúde pra cada modalidade (ex.: corrida = distância + tempo + ritmo; musculação = séries/carga ou simplesmente "treinei hoje" pra quem não quer detalhar; leitura = páginas ou minutos).
3. Registro dentro do card é de 1 toque pra ação simples ("fiz hoje") e expansível pra quem quer detalhar (distância, carga, tempo) — nunca obrigando o nível de detalhe.
4. O card mostra o próprio histórico curto (últimos 7 dias) sem precisar abrir outra tela.
5. **Visão agregada (grid do mês)** continua existindo, mas como leitura, não escrita — todas as marcações dos cards aparecem lá automaticamente, coloridas por hábito, exatamente como hoje, só que ninguém marca direto ali.

### 6.3 Conexão obrigatória
- Registro em card de corrida → atualiza automaticamente a seção Corrida (heatmap de corrida + telemetria do mês).
- Qualquer registro em qualquer card → acende o Heatmap unificado (seção 10).
- Registro pode vir do Agente ("corri 5km hoje") e cai no card certo sem o Piloto abrir a tela.

### 6.4 Modelo de dados
Mantém `habits` e `habit_logs` do v1 (schema não muda — muda a UI de escrita). Adição:
```
habits (adição)
  tipo_registro (simples|distancia_tempo|series_carga|paginas_minutos|customizado)
  campos_extra (jsonb — define os campos específicos do card quando tipo_registro = customizado)
```

---

## 7. AGENTE PÓDIUM — CORREÇÃO E EXPANSÃO

### 7.1 Bugs a corrigir (prioridade alta, antes de qualquer feature nova)
- **Quick-select inserindo valores não solicitados** e **erro de valor (100 registrado como 500)** — indica falha na extração/validação do valor antes da tool call. Corrigir com: (a) parsing determinístico do valor numérico antes de qualquer chamada de tool, nunca delegado só ao modelo; (b) confirmação em 1 linha mostrando o valor exato interpretado antes de gravar, com opção de correção rápida (não um novo formulário); (c) testes de regressão com casos como "gastei 100", "gastei cem reais", "100,50", "R$ 100" — todos devem bater.
- Botões de seleção rápida devem sempre representar uma ação com valor **explícito e visível antes do toque**, nunca um valor default escondido.

### 7.2 Expansão de escopo
O Agente deixa de ser só "registrador" e passa a responder **dúvidas de contexto e conceito do Mundo Pódium** — técnicas de vendas, conceitos da mentoria (nichagem, regra dos 2 minutos, matriz de Eisenhower, rating bancário etc.), e dúvidas sobre o funcionamento do próprio app. Isso exige uma base de conhecimento (RAG leve ou system prompt bem construído com os materiais da casa) além das tools de registro.

### 7.3 Resumo geral (nova capacidade, pedida explicitamente)
O Agente precisa responder, sob pedido ("como estou", "me dá um resumo", "resumo da semana"), com uma síntese que atravesse **todas** as seções: tarefas pendentes/feitas, metas e % de progresso, situação financeira do período (saldo, gasto x meta de orçamento), dívidas e evolução, ajustes recomendados, e sugestão de próximos passos priorizados. Mesmo formato do resumo final do onboarding (seção 2.2, Bloco 5) — cria uma "assinatura" reconhecível do Agente.

### 7.4 Destaque no menu
Continua como presença conversacional sem moldura de chat (v1 mantido), mas ganha **indicador de "ao vivo"** no menu — um ponto pulsante sutil (dourado, discreto, dentro da Regra do Amarelo) sinalizando que é uma superfície ativa/inteligente, não uma aba estática.

### 7.5 Tools do Agente (atualizado)
`registrar_transacao`, `criar_tarefa`, `marcar_habito` (agora ciente do `tipo_registro` do hábito), `criar_evento`, `criar_meta`, `atualizar_step_meta`, `registrar_divida`, `atualizar_divida`, `consultar_resumo_geral`, `responder_duvida_conceitual` (sem grava dado, só consulta base de conhecimento). Cada tool de escrita valida e grava no Supabase; nenhuma tool infere valor numérico sem confirmação textual explícita do usuário na própria mensagem.

---

## 8. TAREFAS (correção + rotina)

### 8.1 Correção
Hoje não é possível adicionar tarefa nova — bug bloqueante, prioridade máxima antes de qualquer redesenho visual da seção.

### 8.2 Substituição de "Prospecção" por link ao módulo de Vendas
A tarefa fixa de "Prospecção" (hoje aparecendo como Cold Call no menu) some da lista de tarefas genéricas e vira um **atalho direto para o Cockpit de Vendas** — evita redundância entre um item de tarefa genérico e o módulo dedicado que já existe (e que segue sem alterações nesta fase, ver seção 12).

### 8.3 Feed de tarefas (mantido do v1)
Continua feed leve — barra de prioridade colorida, texto pequeno, seta no hover — não checkbox grande.

---

## 9. ROTINA E GOOGLE AGENDA (novo conceito, integra tarefas)

### 9.1 Por que entra agora
A mentoria de rotina e finanças volta o tempo todo ao mesmo ponto: rotina organizada é pré-condição de resultado (dias de prospecção vs. operação, regra dos 2/5 minutos, rotina matinal como ato simbólico de controle). O app precisa ter um espaço que trate rotina como conceito — não só uma lista de tarefas soltas.

### 9.2 Como funciona
- Fase 1 (mantida do v1 §7): link rápido — o app monta URL do Google Calendar já preenchida, botão "Adicionar ao Google Agenda". Sem OAuth ainda.
- **Novo em v2:** as tarefas do dia dentro do app passam a ser tratadas como a mesma entidade de "evento de rotina" — uma tarefa com data/hora pode virar evento de agenda com 1 toque, e a seção de Rotina mostra o dia do Piloto junto (tarefas do app + o que foi exportado pro Google).
- Fase 2 (arquitetura já pronta, v1 mantido): OAuth completo + Calendar API + webhooks = sync bidirecional real. `events.google_event_id` e `events.google_sync_status` já existem no schema pra isso.

### 9.3 Conexão obrigatória
Tarefa criada pelo Agente com menção a hora/dia ("me lembra de ligar pro cliente às 10h") já nasce candidata a evento de Rotina, sem retrabalho do Piloto.

---

## 10. CORRIDA (progresso) — mais interativa

- Mantém o conceito de heatmap estilo Pódium (ouro proporcional) + telemetria do mês (v1).
- **Novo:** puxa automaticamente do Agente (quando o Piloto relata treino em conversa) e de extratos bancários importados (quando uma transação sugere gasto ligado a treino — ex.: mensalidade de academia, inscrição de corrida — a IA sugere onde guardar essa informação, orientando o Piloto: "isso parece uma mensalidade de academia, quer vincular ao seu hábito de musculação?").
- Reduz o trabalho manual de registro duplicado entre Finanças e Treino.

---

## 11. HEATMAP UNIFICADO (novo requisito)

O heatmap deixa de representar só um tipo de ação (ex.: só corrida ou só hábito) e passa a ser o **mapa-mãe de tudo que aconteceu no dia**: treino, gasto/ganho registrado, tarefa concluída, passo de meta concluído, dívida paga. Cada tipo de ação pode ter uma leitura visual (intensidade/cor) dentro da mesma grade dourada, sem virar "gráfico genérico de SaaS" (proibição do design system se mantém — nada de legenda tipo dashboard admin). O heatmap é acessado a partir do Cockpit (home) e da Corrida, sempre lendo a mesma fonte de verdade.

---

## 12. VENDAS (Cold Call) — sem alteração nesta fase

Mantido exatamente como no v1 (placeholder por flag `acesso_cockpit_vendas`, preview "em breve" para quem tem acesso, convite para quem não tem). Único ponto de contato com o resto do app nesta fase: o link vindo de Tarefas (seção 8.2). Qualquer evolução funcional do módulo de vendas fica para "segundo momento", por decisão explícita do Rômulo.

---

## 13. STACK TÉCNICA (mantido do v1)

- **Frontend:** Next.js 15 (App Router) + React + TypeScript.
- **UI:** Tailwind CSS + shadcn/ui. Fonte **Sora**.
- **Backend:** Supabase (Postgres + Auth + RLS). Multiusuário desde o dia 1.
- **IA:** API da Anthropic (Claude), tool calling, só via route handler no servidor. `ANTHROPIC_API_KEY` nunca no cliente.
- **Deploy:** Vercel. PWA instalável. Desktop nativo via Tauri em fase posterior.
- **Ferramenta de construção:** Cursor.

### Responsividade (obrigatória em toda tela)
Base=mobile (tab bar inferior, um foco por tela), `md`=tablet (2 colunas/rail lateral), `lg`/`xl`=desktop (sidebar fixa + grid). Mesmo componente se reorganiza por breakpoint.

---

## 14. DESIGN SYSTEM — "Território Pódium Premium" (mantido do v1, ver referência `cockpit_agente_v3.html`)

Régua: cockpit de performance — dark, editorial, técnico, minimalista. Nunca dashboard admin.

**Tokens:** `--navy` #080D1C · `--gold` #F4B71E · `--gold-deep` #C8930F · `--ink` #E7ECF7 · `--mute` #586A8C · `--mute-2` #31415F · `--line` rgba(255,255,255,.055) · `--line-2` rgba(255,255,255,.10) · `--green` #2FD08A · `--red` #E8556E.

**Regras de ouro:** ouro só em vitória/dado-chave/CTA; separar por respiro (52-72px) e hairline, não moldura fechada; glass só em 1 camada por tela; verde/vermelho só pra dinheiro e prioridade.

**Componentes-assinatura:** telemetria em SVG (traçado de pista, nunca lib genérica) · CTA dimensional (gradiente + sombra tripla + ponto pulsando) · metas em gauges radiais (nunca barra horizontal) · tarefas em feed leve (nunca checkbox grande) · Agente como presença conversacional (nunca aba emoldurada).

**Novos usos dentro das regras existentes, v2:**
- Moodboard: mural com fotos em cards leves, sombra sutil, sem moldura pesada — usa o mesmo princípio de "respiro, não caixa".
- Cards de Treino: um componente por tipo de atividade, mas todos compartilham a mesma linguagem de hairline + tipografia — não viram card-soup.
- Indicador "ao vivo" do Agente: ponto pulsante dourado, pequeno, dentro da Regra do Amarelo (é vitória/estado-chave: "estou ativo").

**Proibições (mantidas):** card-soup · botão flat sólido · gráfico genérico de SaaS · ouro decorativo · fonte pesada em texto corrido · verde/vermelho decorativo · navy chapado · Agente emoldurado como aba.

---

## 15. MODELO DE DADOS COMPLETO (v2, Supabase, RLS por user_id em tudo)

```
profiles            (id, user_id, nome, acesso_cockpit_vendas, onboarding_completo, created_at)

goals               (id, user_id, categoria, titulo, detalhe_especifico, motivo,
                      frase_afirmacao, prazo, valor_alvo, valor_atual, status,
                      imagem_capa_url, ordem, created_at, updated_at)
goal_action_steps    (id, goal_id, descricao, concluido, ordem, created_at)
moodboard_items      (id, user_id, goal_id, imagem_url, texto_legenda, posicao_x, posicao_y, largura, created_at)

debts                (id, user_id, tipo, credor_nome, valor_total, valor_pago,
                      numero_parcelas, parcelas_pagas, valor_parcela, status,
                      estrategia_nota, data_inicio, meta_quitacao, created_at, updated_at)

transactions         (id, user_id, tipo, valor, categoria, descricao, data, origem,
                      banco_id, cartao_id, fingerprint, status_conciliacao, raw_extrato, created_at)
bank_accounts        (id, user_id, nome, instituicao_codigo -> bacen_bancos, tipo, cor, ativo)
bacen_bancos          (codigo, nome)
credit_cards         (id, user_id, bank_account_id, apelido, limite, dia_fechamento, dia_vencimento, cor)
extrato_imports      (id, user_id, banco_id, arquivo_nome, formato, periodo, totais, status)
budgets              (id, user_id, categoria, limite, mes)

habits               (id, user_id, nome, tipo_registro, unidade, meta_valor, campos_extra, cor, ativo, ordem)
habit_logs           (id, habit_id, data, valor, detalhes jsonb) — único (habit_id, data)

tasks                (id, user_id, titulo, concluida, prioridade, data, evento_id)
events               (id, user_id, titulo, descricao, local, inicio, fim, origem,
                      google_event_id, google_sync_status)

ai_messages          (id, user_id, role, content, created_at)
```

### Tools do Agente (atualizado)
`registrar_transacao`, `criar_tarefa`, `marcar_habito`, `criar_evento`, `criar_meta`, `atualizar_step_meta`, `registrar_divida`, `atualizar_divida`, `consultar_resumo_geral`, `responder_duvida_conceitual`.

---

## 16. VOZ DA INTERFACE (copy) — mantido do v1

Tom Pódium: direto, de comando, sem guru. Vocabulário F1 (Cockpit, Treino, Corrida, Pit Stop, Chegada ao Pódium, Pista). Empty states convidam à ação; erros diretos e claros. Frases proprietárias possíveis ("Volume é rei", "O ouro está no follow-up", e agora também "Tinha desejos, não metas" como frase-âncora da seção de Metas). Formatação pt-BR. Clareza acima de esperteza — "possível duplicata", "não confirmado pelo banco".

Novo, do material da aula: microcopy de Dívidas e Rotina pode citar diretamente princípios da mentoria (ex.: "encare o número, ele não cresce se você não olhar" / "segunda e sexta são pra organizar, não pra empurrar venda") — sempre traduzido pra 2ª pessoa, tom de comando, nunca citação literal longa.

NÃO usar: superlativos vagos, jargão técnico exposto ao Piloto, tom de culpa nas seções de dívida.

---

## 17. ASSETS DE MARCA (mantido do v1)

`logo_horizontal_claro.png`, `logo_horizontal_escuro.png`, `logo_vertical_claro.png`, `logo_vertical_escuro.png`, `logo_horizontal_mono_branco.png`, `simbolo_cor.png`, `simbolo_branco.png`, `simbolo_preto.png`, `avatar_quadrado_1024.png`, `avatar_capa_1024.png`, `banner_v4.png`.

---

## 18. DECISÕES FECHADAS × PENDENTES (atualizado)

**Fechadas (v1, mantidas):** stack (Next+Supabase+Anthropic+Vercel) · navy+ouro · Sora · conceito Cockpit · Agente Pódium · standalone que conversa com a casa · Cold Call por flag, sem mudança funcional agora · Google Agenda por link rápido na fase 1 · design premium sem blocos (v3).

**Fechadas (novas em v2):** onboarding de qualificação obrigatório antes do Cockpit · estrutura de Metas Pessoais 1:1 com a planilha do Workshop · seção de Dívidas própria, conectada a Finanças · catálogo Bacen de bancos · Treino por cards de hobby/esporte (substitui grid como método de entrada, mantém grid como leitura) · Heatmap unificado · resumo geral do Agente sob demanda · Tarefas "Prospecção" vira link para Vendas.

**Pendentes:** nome do app · cor de fundo definitiva do desktop (validar contraste) · regra de streak com intensidade parcial (agora mais simples de decidir por tipo de card, mas ainda em aberto) · alerta de registro sem correspondência no extrato · preços do Acelerador (impacta módulo de vendas, "a validar") · início do processo de verificação Google (fase 2) · lista definitiva de hobbies/esportes disponíveis no onboarding (curadoria inicial vs. campo livre) · profundidade da base de conhecimento do Agente para dúvidas conceituais (RAG vs. system prompt estático).

---

## 19. ORDEM DE CONSTRUÇÃO NO CURSOR (atualizado)

Cole os prompts um bloco por vez. Ao fim de CADA tela: mostrar nos 3 breakpoints antes de seguir. Se o Cursor engasgar, quebrar o comando em pedaços menores.

1. **Setup** — Next+TS+Tailwind+shadcn+Sora+tokens do design system+PWA+layout responsivo base.
2. **Auth + Supabase + profiles** (com campo `onboarding_completo`).
3. **Migrations completas** (todas as tabelas da seção 15, incluindo `bacen_bancos` seed).
4. **Onboarding de Qualificação** (seção 2) — os 5 blocos, gravando direto nas tabelas reais. Construir ANTES do Cockpit, porque o Cockpit depende de ter dado pra mostrar em tela de demonstração.
5. **Cockpit (home)** — dado-herói + telemetria + stats inline + CTA Agente + gauges de metas + feed de tarefas.
6. **Agente Pódium** — corrigir bugs de valor primeiro (seção 7.1) antes de expandir escopo; depois tool calling completo + resumo geral.
7. **Metas Pessoais** (seção 3) — visão geral (gauges) → detalhe da meta → Moodboard.
8. **Dívidas Pessoais** (seção 4).
9. **Finanças** — base (seção 5.2) → catálogo Bacen (5.1) → cartões (5.3) → depois extrato/dedupe (mantido do v1).
10. **Treino** — cards por hobby/esporte (seção 6) → grid do mês como leitura agregada.
11. **Corrida** — heatmap + telemetria, com ganchos pro Agente e pro extrato (seção 10).
12. **Heatmap unificado** (seção 11) — última peça de conexão, porque depende de todos os módulos anteriores já escreverem no mesmo padrão de evento.
13. **Tarefas** — corrigir criação → substituir Prospecção por link Vendas → ligação com Rotina.
14. **Rotina + Google Agenda link rápido** (seção 9).
15. **Cold Call** (placeholder, sem mudança de funcionalidade).
16. **Revisão de usabilidade** (auditoria completa, ver seção 20 como checklist).

---

## 20. ANÁLISE CRÍTICA — UX E BOAS PRÁTICAS DE ALAVANCAGEM (2026)

### 20.1 O que está certo na direção proposta
- **Onboarding que grava dado real** é a decisão de maior alavancagem do pacote inteiro. Apps que abrem em estado vazio perdem o usuário antes de mostrar valor; começar com o raio-x já preenchido é o equivalente a um produto físico que já vem montado.
- **Metas com motivo explícito** ataca diretamente o principal motivo de abandono de apps de produtividade/finanças pessoais: a pessoa registra dado sem saber por que está registrando. Reconectar ação a motivo em momentos de baixa e de alta performance é o mecanismo certo — outros apps de hábito (Duolingo, Strava) vivem disso, mas raramente amarram ao "porquê" pessoal, só à sequência.
- **Malha conectada em vez de módulos isolados** é a diferença entre um app que parece "vários mini-apps colados" e um que parece um sistema — e é isso que justifica preço premium e retenção de longo prazo.

### 20.2 Riscos a vigiar
- **Onboarding longo demais mata conversão.** 5 blocos com metas + dívida + finanças + rotina é pesado. Recomendação: cada bloco precisa ter uma saída honrosa ("pular por agora, volto depois") sem culpa — e o app precisa lembrar de retomar isso de forma leve, não com notificação insistente.
- **Pedir dado de dívida logo na entrada é delicado.** É informação emocionalmente carregada. A copy e o tom (já bem calibrados na "voz Pódium") precisam continuar sem julgamento — um único deslize de tom aqui pode fazer a pessoa abandonar o onboarding inteiro.
- **Cards de hobby sem curadoria viram um formulário disfarçado.** Se a lista de esportes for grande demais ou o campo for muito livre, volta o mesmo problema do grid antigo — só que fatiado. Vale curar poucas modalidades bem feitas no lançamento e expandir por demanda.
- **Bug de valor no Agente é crítico de confiança, não só funcional.** Um app financeiro que registra R$500 quando o usuário disse R$100 quebra a credibilidade do produto inteiro, não só daquela tela — corrigir isso tem prioridade sobre qualquer feature nova, como já está na ordem de construção.
- **Heatmap unificado pode virar poluição visual** se tentar representar categorias demais na mesma célula. Melhor: uma célula = presença/ausência de "dia na pista" (visão macro), com detalhe por tipo acessível ao toque — não uma legenda de 6 cores dentro do calendário.

### 20.3 Práticas atuais de alavancagem de app que valem aplicar aqui
- **Fricção mínima com reforço imediato**: cada registro (mesmo pequeno) deve gerar uma resposta visual/sensorial curta (o ponto acendendo no heatmap, o gauge se movendo) — reforço de variável imediata é o que mantém uso diário, mais do que gamificação pesada.
- **Retomada inteligente, não notificação genérica**: em vez de "você não abre o app há 3 dias", usar o gancho já desenhado na seção 3.3 — mostrar a meta e o motivo, não um lembrete vazio.
- **Resumo sob demanda do Agente (seção 7.3)** é hoje um padrão forte em produtos de IA pessoal (assistentes financeiros, coaches) — a chave é manter consistente no formato pra virar "ritual" reconhecível, não resposta genérica toda vez.
- **Onboarding conversacional em vez de formulário** reduz abandono mensurável em produtos que pedem dado sensível (financeiro, saúde) — é a escolha certa aqui, só exige que o fallback em formulário (para quem prefere) exista sem ser a via principal.
