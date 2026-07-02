# PROJECT KNOWLEDGE — App Mundo Pódium (Cockpit de Execução)
### v3 — Onboarding de Qualificação detalhado, gate de acesso, largada gamificada, correção de bug de redirect

> Como usar: cole nas Instruções do Projeto (ou anexe como arquivo). Este documento é a fonte
> única de verdade do produto — visão, design system, arquitetura, módulos, decisões e pendências.
> Nome do app: A DEFINIR. Usuários = "Pilotos". Copiloto de IA = "Agente Pódium". Conceito = "Cockpit".

---

## 0. CHANGELOG v2 → v3 (leia primeiro)

| Item | v2 | v3 | Status |
|---|---|---|---|
| Headline da qualificação | fixa em todas as telas | **muda dinamicamente por pergunta**, sempre no storytelling de "mapear a pista" | novo |
| Tela de entrada da qualificação | não existia (ia direto pro Bloco 1) | **tela de largada gamificada** ("luzes de F1") com CTA único | novo |
| Progresso da qualificação | barra simples "Bloco X de 5" | **traçado de pista em SVG** se preenchendo em dourado | novo |
| Acesso ao Cockpit | ambíguo se pular liberava acesso | **gate obrigatório**: só libera após concluir o Bloco 5, mesmo pulando os outros | novo, crítico |
| Pós-qualificação | não especificado | **entra direto no Cockpit já com dashboards preenchidos**, sem tela intermediária | novo |
| Metas (Bloco 2) | categorias básicas | reformulado por completo — ver seção 2.4 | expandido |
| Data da meta | campo sem contexto | rótulo e microcopy deixam explícito "data para realizar" | corrigido |
| Valor alvo | só sliders/setas, sem digitar | campo digitável, formatação automática R$, aceita zero | corrigido |
| Botão "Adicionar meta" | tom neutro, comportamento não especificado | tom convidativo + abre novo card sem fechar o anterior | corrigido |
| Contas bancárias | Nubank/Itaú + lista Bacen genérica | seleção ampliada (bancos digitais/tradicionais) com copy de LGPD | expandido |
| Custo de vida mensal | só setas | campo digitável | corrigido |
| Horário de ouro | campo discreto | vira bloco de destaque próprio, ligado ao plano de performance | expandido |
| Tela de resultado (Bloco 5) | resumo simples | experiência estruturada de "início de mudança de vida" — ver seção 2.9 | expandido |
| Citações no app | soltas | toda citação precisa de contexto/atribuição — nunca frase solta | regra nova |
| Bug: redirect em loop | não mapeado | causa provável + prompt de correção — ver seção 3.3 | novo |

---

## 1. O QUE É O APP (mantido)

Um **cockpit pessoal de execução**, responsivo (Mobile / Tablet / Desktop), que dá ao Piloto
sensação constante de avanço — atravessar o limbo e subir ao pódium, dia após dia.

- **Núcleo gratuito, genérico:** finanças, hábitos (Treino), tarefas, metas (Chegada ao Pódium), progresso (Corrida) e o copiloto de IA (Agente Pódium).
- **Módulo pago:** Cockpit de Cold Call (prospecção ativa), liberado por flag pra quem está no Acelerador/Plataforma.
- **Diferencial central:** entrada de dados por conversa — o Piloto fala em linguagem natural e o Agente estrutura o registro, sem formulário.
- **Diferencial de entrada:** o app não começa em branco. Começa com a **Qualificação** — o raio-x da vida do Piloto — e só depois disso libera o Cockpit, já povoado.

### Posicionamento no ecossistema
- App standalone que conversa com a casa — não duplica a Plataforma (Circle).
- Cockpit de Cold Call é benefício de quem está no Acelerador/Plataforma, não add-on avulso.

### Fases de negócio
1. **Pessoal (agora):** o Rômulo usando. Valida experiência, qualificação e Agente.
2. **Mundo Pódium:** multiusuário, Cockpit de Cold Call completo, integração leve com a casa.
3. **Escala:** onboarding comercial, planos, captação.

---

## 2. QUALIFICAÇÃO — especificação completa de design (v3)

### 2.1 Princípio
A Qualificação é a "pista" que o Piloto percorre antes do Cockpit. Ela grava dado real nas
tabelas do app (nada de tela de demonstração) e termina numa experiência de resultado que marca
o início de uma mudança — não um resumo burocrático.

### 2.2 Tela de largada (nova — antecede o Bloco 1)
Rota própria: `/qualificacao/inicio`, fora da tab bar/sidebar do Cockpit (layout isolado).

- **Metáfora visual:** luzes de largada de F1 — 5 pontos dourados acendendo em sequência
  (opacity 0.2 → 1, 400-500ms de intervalo), apagando juntos ao final (~300ms).
- **Storytelling:** a frase-âncora do produto mora aqui — *"Antes do Cockpit, mapeamos sua
  pista."* — com 1-2 linhas de apoio, tom direto, sem parágrafo explicativo.
- **CTA único, central, grande:** **"Dar a largada"**. Sem CTA secundário de pular tudo nesta
  tela — pular só existe dentro de cada bloco.
- **Transição:** fade+slide (320ms, mesma curva de easing do resto do app) para o Bloco 1.
- Serve também de "reentrada": se o Piloto já começou e voltou depois, esta tela não reaparece —
  ele cai direto na etapa salva (ver 3.1).

### 2.3 Headline dinâmica (nova regra, vale para todos os blocos)
Cada tela de pergunta tem sua própria headline curta, ligada ao conteúdo daquela pergunta
especificamente — nunca um título genérico repetido ("Qualificação", "Etapa 2"). A frase muda
conforme a pergunta muda, mas sempre dentro do mesmo campo semântico de "mapear a pista":
exemplos de tom (não são copy final, são a lógica): ao perguntar metas, a headline fala de
destino; ao perguntar dívidas, fala de "limpar a pista"; ao perguntar rotina, fala de "definir
o ritmo de volta". Isso substitui título estático por um por pergunta — ver Prompt 1 na seção 4.

### 2.4 Bloco 2 — Metas, reformulado
**Categorias:** ao invés de 4 categorias soltas, usar uma lista mais clara e reconhecível,
inspirada no que já é padrão em apps de metas/financeiro do mercado (Mobills, Organizze, YNAB,
apps de vision board):
- Financeira (juntar dinheiro, quitar algo, investir)
- Patrimônio (comprar bem físico: casa, carro, imóvel, equipamento)
- Carreira / Profissional (crescimento, certificação, faturamento do negócio)
- Lazer / Viagem
- Saúde e Bem-estar (corpo, hábito, performance física)
- Relacionamento / Família
- Desenvolvimento pessoal (aprender algo, hábito de mente)
- **Outro** (campo livre — sempre disponível, nunca deixar a pessoa sem opção)

**Clareza de cada campo (rótulo + microcopy abaixo, não só placeholder):**
- *Título da meta* — "Como você chamaria essa meta em uma frase curta?"
- *Detalhe específico* — "Seja específico: qual é a versão exata disso que você quer?"
- *Motivo* — "Por que essa meta importa de verdade pra você?" (é aqui que desejo vira meta)
- *Data* — rótulo passa a ser **"Data para realizar essa meta"**, com microcopy explícita:
  "Até quando você quer ter conquistado isso?" — hoje não havia sinalização nenhuma de que é
  uma data-alvo, e isso confundia com data de criação.
- *Valor alvo* — rótulo **"Quanto isso custa (ou quanto você quer alcançar)?"**, com microcopy
  que varia por categoria (ver 2.5) pra deixar claro se é custo de compra, patrimônio, ou meta
  de faturamento.

**Exemplos contextuais (nova regra):** os textos de exemplo dentro dos campos (placeholder ou
ghost text) mudam conforme a categoria escolhida. Uma meta "Patrimônio" mostra exemplo de
imóvel/carro; uma meta "Financeira" mostra exemplo de reserva/quitação; uma meta "Saúde" mostra
exemplo de peso/performance, não valor em R$. Isso exige um pequeno dicionário de exemplos por
categoria no código (ver Prompt 2, seção 4) — não é texto fixo.

**Valor alvo — comportamento do campo:**
- O campo é **digitável diretamente**, não só por setas/slider.
- Formatação automática em **R$ 0.000,00** enquanto digita (máscara de moeda pt-BR).
- Aceita **zero** — "não sei o valor ainda" é uma resposta válida, e o botão de continuar
  **não pode ficar bloqueado** por isso (esse era o bug: só as setas destravavam o "continuar").
- Setas continuam existindo como atalho, mas não são o único caminho.

**Botão "Adicionar meta":** copy muda de comando técnico para convite — algo como
**"Quero registrar outra meta"** (tom leve, sem pressa, sem "adicionar item"). Comportamento:
- Ao clicar, abre um **novo card de meta abaixo do atual**, sem fechar/esconder o anterior —
  a pessoa vê as metas já preenchidas empilhadas, pode voltar e editar qualquer uma.
- Cada card salva individualmente (não depende de "enviar tudo junto" no final).
- Todas as metas registradas aqui já aparecem depois na seção Chegada ao Pódium, sem
  reimportação — é a mesma escrita em `goals`.

### 2.5 Exemplos de dicionário de exemplos contextuais (para o Cursor implementar)
```
financeira      → detalhe: "Juntar R$ 20.000 de reserva de emergência"
patrimonio      → detalhe: "Comprar um Fiat Toro 2025"
carreira        → detalhe: "Faturar R$ 30.000/mês na assessoria"
lazer           → detalhe: "Viajar para a Itália em dezembro"
saude           → detalhe: "Correr 10km sem parar" (valor alvo pode ficar oculto/opcional aqui)
relacionamento  → detalhe: "Jantar em família toda sexta-feira"
desenvolvimento → detalhe: "Concluir a formação em vendas consultivas"
outro           → detalhe: campo livre, sem exemplo fixo
```

### 2.6 Citações no app — regra geral (não só na Qualificação)
Toda citação usada como copy (ex.: *"Tinha desejos, não metas"*, *"Encara o número — ele não
cresce se você não olhar"*) precisa:
1. Ter **peso visual leve** — nunca em caixa alta gritada ou como headline principal; é apoio,
   não comando.
2. Ter **contexto/atribuição visível perto dela** (ex.: "— frase de um Piloto no Workshop
   Destrava Ligações" ou nota equivalente), nunca aparecer solta sem explicar de onde vem.
3. Isso vale para qualquer citação usada em qualquer parte do app daqui pra frente — é regra de
   design system, não só da Qualificação.

Aplicação específica:
- *"Tinha desejos, não metas"* — usada como elemento de storytelling dentro do Bloco 2
  (Metas), com atribuição ao Workshop, reforçando por que a tela pede detalhe/motivo/prazo.
- *"Encara o número — ele não cresce se você não olhar"* — usada no Bloco 3 (Dívidas/Finanças),
  leve, com contexto de que é um princípio ensinado na mentoria de rotina e finanças.

### 2.7 Bloco 3 — Contas bancárias
- Lista ampliada além de Nubank/Itaú: incluir bancos digitais e tradicionais de uso comum —
  Nubank, Itaú, Bradesco, Banco do Brasil, Caixa, Santander, Inter, C6 Bank, BTG Pactual, XP,
  PicPay, PayPal, Mercado Pago, Efí, Asaas, Will Bank, Neon, entre outros — usando o catálogo
  `bacen_bancos` já previsto (não lista hardcoded; ver v2 §5.1/§15).
- Apresentação em **grid de logos/ícones selecionáveis** (toque para marcar), não dropdown — fica
  "legal" e rápido de usar, como pedido.
- Copy de transparência, tom leve, dentro da LGPD, algo como: **"Isso é só pra personalizar sua
  experiência no app — a gente não acessa saldo nem senha de banco nenhum."** Deixar isso visível
  perto da pergunta, não escondido em termos de uso.

### 2.8 Bloco 3 (continuação) — Custo de vida mensal e Horário de ouro
- **Custo de vida mensal:** mesmo padrão do valor alvo — campo digitável com máscara de moeda,
  não só setas. Regra vale pra **toda caixa de valor no onboarding**, sem exceção.
- **Horário de ouro (janela de produtividade):** ganha um bloco de destaque próprio dentro do
  fluxo, não uma pergunta discreta perdida entre outras. Explicar o motivo com uma linha de
  contexto: **"Isso ajuda o app a sugerir os melhores horários pra suas atividades de
  performance."** Componente visual: seleção de faixa de horário (manhã/tarde/noite ou slider de
  intervalo), com feedback visual imediato (ex.: pequeno trecho de "linha do dia" destacando a
  faixa escolhida em dourado). Esse dado alimenta futuramente sugestões do Agente e do plano de
  performance — deixar isso registrado no schema (`profiles.horario_ouro_inicio`,
  `profiles.horario_ouro_fim`).

### 2.9 Bloco 5 — Resultado (experiência estruturada, não resumo simples)
Este bloco precisa ser tratado como uma peça de produto própria — é o momento de virada entre
"preenchendo dados" e "começando a usar o app de verdade". Estrutura sugerida:

1. **Abertura de impacto:** animação curta (reaproveitar o traçado de pista chegando ao fim, ou
   um "check" dourado de largada concluída) com uma frase de fechamento na voz Pódium — não
   "Onboarding concluído", algo que marque a virada (ex.: tom de "sua pista está mapeada").
2. **Raio-x em cards curtos**, não parágrafo de texto corrido: número de metas registradas,
   situação de dívida (se houver), primeiro orçamento estimado, hobby(s)/rotina selecionados —
   cada um em um card visual pequeno, no mesmo padrão de "dado-herói" do design system.
3. **Primeira missão sugerida:** uma ação clara e única, ligada ao dado mais urgente (meta mais
   próxima do prazo, ou dívida mais pesada) — não uma lista de tarefas genéricas.
4. **CTA único e final:** leva direto ao Cockpit — ver seção 3.2 (não existe tela intermediária
   entre esse resultado e o Cockpit real).

### 2.10 Responsividade
Todas as telas da Qualificação — incluindo a tela de largada e o Bloco 5 — seguem a mesma regra
do resto do app: mobile-first, mas **desenhadas e validadas também em tablet e desktop antes de
seguir para a próxima tela**. Não existe tela de qualificação "só mobile".

### 2.11 Tour guiado (adiado)
Fica para depois de o app estar mais estruturado. Por ora, a transição da Qualificação pro
Cockpit é direta, sem tour sobreposto — mas a decisão de fazer um tour futuro já fica registrada
como próximo passo (seção 6, Pendentes).

---

## 3. GATE DE ACESSO, LARGADA E ENTRADA NO COCKPIT

### 3.1 Regra de gate (obrigatória)
"Pular" um bloco pula **o conteúdo daquele bloco**, nunca a jornada inteira.

- `profiles.onboarding_completo` só vira `true` em **um único ponto**: a ação de conclusão na
  tela de Resultado (Bloco 5, seção 2.9). Nenhuma outra tela escreve nesse campo.
- `profiles.onboarding_etapa_atual` (int, 1 a 5) guarda o checkpoint. "Pular" avança esse
  número sem tocar em `onboarding_completo`.
- Layout-guard (server-side) em todas as rotas autenticadas fora de `/qualificacao`: se
  `onboarding_completo = false`, redireciona sempre para `/qualificacao?etapa={etapa_atual}` —
  independente da URL que o Piloto tentou abrir.
- A tab bar / sidebar do Cockpit **não renderiza** dentro do fluxo de qualificação — layout
  isolado, sem chance de navegar pra fora sem querer.

### 3.2 Pós-qualificação: direto ao Cockpit, já com dashboards
Ao concluir o Bloco 5, o clique final:
1. Grava `onboarding_completo = true`.
2. Redireciona **diretamente para o Cockpit (home)** — sem tela de boas-vindas extra, sem
   tour (adiado, ver 2.11).
3. O Cockpit já carrega com os dashboards reais preenchidos pelos dados da Qualificação: gauges
   de metas, situação financeira inicial, heatmap já com o primeiro dia marcado, card de rotina
   com o hobby selecionado. **Não existe estado vazio genérico de primeiro uso** — o raio-x virou
   o próprio conteúdo do Cockpit desde o primeiro segundo.

### 3.3 Bug conhecido: sempre retorna para a tela de finalização
Sintoma: depois de concluir a Qualificação, clicar em qualquer seção do Cockpit redireciona de
volta para a tela final da Qualificação. Causas prováveis, em ordem de probabilidade:

1. **Race condition:** o redirect para o Cockpit dispara antes do `UPDATE` de
   `onboarding_completo` confirmar no Supabase — a nova página relê o profile ainda como `false`.
2. **Leitura de estado em cache/client-state desatualizado** no lugar da fonte viva (o guard
   confia em um valor local que não foi invalidado após a conclusão).
3. **RLS bloqueando o UPDATE silenciosamente** — a escrita falha por policy, o erro não é
   tratado, e o flag nunca vira `true` de fato.

Correção — ver prompt pronto na seção 4 (Prompt 3).

---

## 4. PROMPTS PRONTOS PARA O CURSOR

### Prompt 1 — Headline dinâmica por pergunta
```
Na Qualificação, remova qualquer título fixo repetido entre as telas ("Qualificação",
"Etapa X"). Cada tela de pergunta deve ter sua própria headline curta e específica ao
conteúdo daquela pergunta, dentro do mesmo campo semântico de "mapear a pista" do Piloto.
Implemente como um objeto de configuração por etapa/pergunta (headline + subtexto curto),
não como string fixa no componente. Mostre em mobile e desktop antes de seguir.
```

### Prompt 2 — Bloco de Metas reformulado
```
Reformule o Bloco 2 (Metas) da Qualificação:

1. Categorias: financeira, patrimonio, carreira, lazer, saude, relacionamento,
   desenvolvimento, outro. "Outro" sempre visível como opção final.
2. Cada campo (título, detalhe, motivo, data, valor alvo) recebe rótulo claro + uma linha
   de microcopy abaixo explicando o que preencher (textos conforme especificado no
   documento de produto, seção 2.4).
3. O rótulo da data deve deixar explícito que é "Data para realizar essa meta" — não uma
   data solta.
4. O campo de valor alvo deve: (a) ser digitável diretamente, com máscara de moeda
   R$ 0.000,00 aplicada enquanto o usuário digita; (b) aceitar zero sem bloquear o botão de
   continuar; (c) manter as setas como atalho opcional, não único caminho.
5. Crie um dicionário de exemplos de "detalhe específico" por categoria (ver seção 2.5 do
   documento de produto) e troque o texto de exemplo/placeholder dinamicamente conforme a
   categoria selecionada.
6. O botão de adicionar nova meta deve ter copy leve e convidativa (ex.: "Quero registrar
   outra meta"), e ao ser clicado deve abrir um novo card de meta ABAIXO do atual, sem
   esconder ou fechar os cards já preenchidos. Cada card salva individualmente em `goals`
   assim que preenchido, sem depender de um envio único no final do bloco.
7. Teste em mobile, tablet e desktop antes de seguir.
```

### Prompt 3 — Corrigir o loop de redirect
```
Investigue e corrija o bug: ao concluir a Qualificação e navegar para qualquer seção do
Cockpit, o app sempre redireciona de volta para a tela final da Qualificação.

1. Confirme que o UPDATE de profiles.onboarding_completo = true acontece via server action
   ou route handler, e que o redirect para o Cockpit só ocorre DEPOIS do await dessa
   escrita confirmar sucesso.
2. Verifique se o UPDATE realmente persiste (consulta direta ao Supabase). Se não
   persistir, revise a RLS policy de UPDATE em profiles, garantindo auth.uid() = user_id.
3. Encontre o layout-guard que decide o redirect para /qualificacao e garanta que ele lê o
   profile fresco a cada navegação (nova query), nunca um valor de client state/cache
   salvo antes da conclusão do onboarding.
4. Após a escrita confirmada, force router.refresh() (ou equivalente) antes de redirecionar
   ao Cockpit, para invalidar qualquer cache de layout.
5. Teste o fluxo completo: Qualificação → clique final no Bloco 5 → Cockpit → clicar em
   Metas, Finanças, Treino, Agente — nenhuma dessas rotas pode redirecionar de volta.
```

### Prompt 4 — Gate de acesso obrigatório
```
Implemente o gate de acesso da Qualificação:

1. Adicione a profiles: onboarding_etapa_atual (int, default 1).
2. Pular ou concluir um bloco atualiza onboarding_etapa_atual para o próximo número —
   nunca escreve em onboarding_completo.
3. Só a ação de conclusão no Bloco 5 (Resultado) escreve onboarding_completo = true.
4. No layout de todas as rotas autenticadas (exceto /qualificacao e /auth), adicione um
   guard: se onboarding_completo = false, redireciona sempre para
   /qualificacao?etapa={onboarding_etapa_atual}, independente da rota tentada.
5. A tab bar/sidebar do Cockpit não deve renderizar dentro de /qualificacao — layout
   isolado, sem navegação para fora do fluxo.
6. Ao concluir o Bloco 5, o redirect vai direto para o Cockpit (home) — sem tela
   intermediária — e o Cockpit deve carregar os dashboards já com os dados gravados
   durante a Qualificação (metas, situação financeira inicial, hobby/rotina selecionado).
7. Teste: pule os blocos 1 a 4, feche o app no meio do bloco 5, reabra — deve retomar no
   bloco 5, sem reiniciar, e sem permitir acesso ao Cockpit antes de completá-lo.
```

### Prompt 5 — Tela de largada gamificada
```
Crie a tela /qualificacao/inicio, que antecede o Bloco 1:

1. Fundo navy com as camadas ambient + grid-lines do design system (reaproveitar tokens
   existentes).
2. Animação de "luzes de largada": 5 círculos dourados em linha horizontal, acendendo em
   sequência (opacity 0.2 → 1, 400-500ms de intervalo), apagando juntos ao final (~300ms).
3. Storytelling curto: frase-âncora "Antes do Cockpit, mapeamos sua pista." + 1-2 linhas de
   apoio, tom direto.
4. CTA único e central: "Dar a largada". Sem CTA secundário de pular tudo nesta tela.
5. Transição fade+slide (320ms) para o Bloco 1 ao clicar.
6. Substitua a barra de progresso "Bloco X de 5" por um traçado de pista em SVG que se
   preenche em dourado conforme os blocos avançam, reaproveitando a técnica de
   stroke-dashoffset já usada na telemetria do Cockpit.
7. Se o usuário já iniciou a Qualificação antes, esta tela não deve reaparecer — o app
   retoma direto na etapa salva em onboarding_etapa_atual.
8. Mostrar em mobile, tablet e desktop antes de seguir.
```

### Prompt 6 — Bloco de contas bancárias, custo de vida e horário de ouro
```
Ajuste o Bloco 3 da Qualificação:

1. Contas bancárias: grid de logos/ícones selecionáveis (não dropdown), usando o catálogo
   de instituições (bacen_bancos) incluindo bancos digitais comuns (Nubank, Inter, C6,
   PicPay, PayPal, Mercado Pago, Efí, Asaas, Neon, Will Bank) e tradicionais (Itaú,
   Bradesco, Banco do Brasil, Caixa, Santander, BTG, XP). Adicione texto de transparência
   leve acima da seleção: "Isso é só pra personalizar sua experiência no app — a gente não
   acessa saldo nem senha de banco nenhum."
2. Custo de vida mensal: campo digitável com máscara de moeda R$ 0.000,00, não apenas
   setas — mesma regra do valor alvo de metas.
3. Horário de ouro: transforme em um bloco de destaque próprio (não uma pergunta
   discreta), com um seletor de faixa de horário e uma linha de contexto explicando o
   motivo: "Isso ajuda o app a sugerir os melhores horários pras suas atividades de
   performance." Salve em profiles.horario_ouro_inicio e profiles.horario_ouro_fim.
4. Regra geral: toda caixa de valor numérico em qualquer tela da Qualificação deve ser
   digitável diretamente, nunca só por setas/slider.
5. Mostrar em mobile, tablet e desktop antes de seguir.
```

### Prompt 7 — Bloco 5, experiência de resultado estruturada
```
Redesenhe o Bloco 5 (Resultado) da Qualificação como uma experiência de virada, não um
resumo de texto corrido:

1. Abertura de impacto: reaproveite o traçado de pista chegando ao fim (ou um "check"
   dourado), com uma frase de fechamento na voz Pódium marcando a virada de "mapeando" para
   "pronto pra correr".
2. Raio-x em cards curtos e visuais (padrão dado-herói do design system): número de metas
   registradas, situação de dívida (se houver), orçamento estimado, hobby/rotina
   selecionados. Não usar parágrafo de texto.
3. Primeira missão sugerida: uma única ação clara, ligada ao dado mais urgente (meta mais
   próxima do prazo ou dívida mais pesada) — nunca uma lista genérica.
4. CTA único e final que leva direto ao Cockpit (home), já carregando os dashboards com os
   dados reais gravados na Qualificação — sem tela intermediária.
5. Mostrar em mobile, tablet e desktop antes de seguir.
```

---

## 5. REGRA GERAL DE CITAÇÕES NO APP (design system, vale para todo o produto)

Qualquer citação usada como copy em qualquer parte do app — não só na Qualificação — deve:
1. Ter peso visual leve (nunca headline principal, nunca caixa alta gritada).
2. Vir acompanhada de contexto/atribuição visível (de onde ela vem, quem disse).
3. Nunca aparecer solta, sem explicação, mesmo que o Piloto já conheça a frase.

Isso vira critério de revisão de qualquer nova tela que use frases proprietárias da casa
("Volume é rei", "O ouro está no follow-up", "Tinha desejos, não metas", "Encara o número —
ele não cresce se você não olhar").

---

## 6. DECISÕES FECHADAS × PENDENTES (atualizado v3)

**Fechadas (novas em v3):** gate de acesso obrigatório até o fim da Qualificação, mesmo pulando
blocos · tela de largada gamificada como entrada única · headline dinâmica por pergunta ·
progresso em traçado de pista SVG · Bloco 2 de Metas reformulado (categorias, microcopy, campo
de valor digitável e com máscara, exemplos contextuais, botão convidativo com cards empilháveis)
· Bloco 3 com seleção ampliada de bancos + copy de LGPD · custo de vida mensal digitável ·
horário de ouro como bloco de destaque · Bloco 5 como experiência estruturada de resultado ·
pós-qualificação vai direto ao Cockpit já com dashboards preenchidos, sem tela intermediária ·
regra geral de citações com contexto obrigatório.

**Pendentes:** nome do app · cor de fundo definitiva do desktop · regra de streak com intensidade
parcial no Treino · alerta de registro sem correspondência no extrato · preços do Acelerador ·
início do processo de verificação Google (Fase 2 do Agenda) · lista final de hobbies/esportes no
onboarding (curadoria vs. campo livre) · profundidade da base de conhecimento do Agente para
dúvidas conceituais · **Tour guiado pós-qualificação — adiado para quando o app estiver mais
estruturado.**

---

## 7. ORDEM DE CONSTRUÇÃO NO CURSOR (atualizado v3)

1. Setup (Next+TS+Tailwind+shadcn+Sora+tokens+PWA+layout responsivo).
2. Auth + Supabase + `profiles` (incluindo `onboarding_completo`, `onboarding_etapa_atual`,
   `horario_ouro_inicio`, `horario_ouro_fim`).
3. Migrations completas (todas as tabelas do produto, catálogo `bacen_bancos` seed).
4. **Tela de largada** (`/qualificacao/inicio`) — Prompt 5.
5. **Blocos 1-5 da Qualificação**, nesta ordem de prioridade de correção/design:
   a. Gate de acesso (Prompt 4) — antes de qualquer polish visual, porque é regra de negócio.
   b. Correção do bug de redirect (Prompt 3) — bloqueante, testar antes de seguir.
   c. Headline dinâmica (Prompt 1).
   d. Bloco de Metas reformulado (Prompt 2).
   e. Bloco de contas/custo de vida/horário de ouro (Prompt 6).
   f. Bloco 5 — experiência de resultado (Prompt 7).
6. Cockpit (home) — validar que carrega já povoado pelos dados da Qualificação.
7. Agente Pódium (tool calling, correção de bugs de valor antes de expandir escopo).
8. Metas Pessoais (tela completa, Moodboard).
9. Dívidas Pessoais.
10. Finanças (base → catálogo Bacen → cartões → extrato/dedupe).
11. Treino (cards por hobby/esporte).
12. Corrida.
13. Heatmap unificado.
14. Tarefas (correção de criação + link Vendas).
15. Rotina + Google Agenda (link rápido).
16. Cold Call (placeholder, sem mudança de funcionalidade).
17. Revisão de usabilidade completa (auditoria, todos os breakpoints).

Ao fim de CADA tela: mostrar nos 3 breakpoints antes de seguir. Se o Cursor engasgar, quebrar o
comando em pedaços menores.
