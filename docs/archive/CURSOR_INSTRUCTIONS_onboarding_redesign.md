# CURSOR INSTRUCTIONS — Redesenho da Qualificação (Onboarding)
### Addendum ao PROJECT_KNOWLEDGE v2 — cole este arquivo junto no projeto, ele referencia o documento principal

> Este documento assume que o Onboarding de Qualificação (seção 2 do Project Knowledge v2) já existe
> ou está em construção. Aqui está o redesenho fino de UX + os 3 componentes reutilizáveis que
> resolvem a maioria dos problemas relatados de uma vez, em vez de corrigir tela por tela.

---

## 0. ORDEM DE EXECUÇÃO

Construir PRIMEIRO os 3 componentes reutilizáveis (seção 1), DEPOIS aplicar nos blocos da
Qualificação (seção 2), DEPOIS o Bloco 5 (Resultado, seção 3). Cada componente, ao terminar,
mostrar em mobile E desktop antes de seguir — sem exceção a partir de agora.

---

## 1. COMPONENTES REUTILIZÁVEIS (construir uma vez, usar em todo o app)

### 1.1 `<CurrencyInput />`
Resolve: valor só ajustável por setas, campo trava o botão Continuar quando digitado, impossibilidade de deixar zerado.

**Comportamento:**
- Campo de texto SEMPRE digitável (nunca readonly). Steppers (+/-) aparecem como botões
  auxiliares ao lado, incrementando/decrementando por um passo configurável (ex.: R$50, R$500,
  R$5.000 dependendo do contexto) — mas nunca são o único jeito de mudar o valor.
- Máscara em tempo real, padrão BRL, preenchimento da direita pra esquerda: usuário digita
  "800000" e o campo mostra "R$ 8.000,00" progressivamente enquanto digita.
- Valor vazio ou zero é um estado VÁLIDO — nunca bloqueia o botão de continuar. Nesse caso,
  mostrar helper text leve: "Sem problema, você define isso depois."
- Props: `value`, `onChange`, `placeholder` (contextual, ver 1.2), `allowZero=true` (default),
  `stepSize` (opcional).
- Usar em: Qualificação (valor alvo da meta, custo de vida mensal, valor de dívida), e depois
  em Metas, Dívidas e Finanças normais — é o MESMO componente em todo lugar.

### 1.2 Motor de contexto por categoria (`goalCategoryConfig`)
Resolve: exemplos fixos, rótulo de valor ambíguo, falta de clareza no "pra que serve cada campo".

Criar um arquivo de configuração único (`lib/goal-categories.ts`) mapeando cada categoria a:
```ts
{
  id: "financeira",
  label: "Financeira",
  icone: "...",
  corTint: "...", // variação sutil dentro da paleta ouro, nunca cor nova
  helpTitulo: "Ex: Quitar meu carro, juntar reserva de emergência",
  helpDetalhe: "Seja específico: qual valor, qual conta, qual objetivo exato?",
  helpMotivo: "O que muda na sua vida quando isso acontecer?",
  labelValor: "Quanto você quer atingir", // financeira = meta de valor a alcançar
  helpValor: "É o valor que você quer ter guardado, investido ou quitado — não é faturamento.",
  labelData: "Até quando você quer atingir isso",
  exemploTitulo: "Juntar R$ 20 mil de reserva",
  exemploDetalhe: "Reserva de emergência equivalente a 6 meses de custo de vida",
  exemploMotivo: "Nunca mais entrar em pânico se perder um cliente grande",
}
```
Repetir para `pessoal`, `lazer`, `patrimonio`, e adicionar `profissional` (opcional, cresce o
leque sem sair do universo Pódium) e **`outro`** (campos livres, sem exemplo pré-definido, ícone
neutro). Categorias inspiradas na Roda da Vida (framework consagrado em coaching) adaptada ao
universo Pódium — evita reinventar taxonomia e cobre os casos reais de meta pessoal.

Regra de rótulo de valor por categoria (resolve a ambiguidade "é meta ou é faturamento"):
- `financeira` → "Quanto você quer atingir" (é o alvo em si)
- `pessoal`, `lazer`, `patrimonio`, `profissional` → "Quanto custa realizar essa meta"
  (é o investimento necessário)
- `outro` → "Valor relacionado a essa meta (se houver)"

Cada tela que usa metas (Qualificação Bloco 2 E a seção normal de Metas Pessoais) importa esse
mesmo arquivo. Trocar um texto aqui muda em todos os lugares — nunca duplicar a config.

### 1.3 `<PodiumQuote text attribution context />`
Resolve: citações soltas sem explicação, tom pesado demais.

**Visual:** tipografia leve (peso 500, não 800), tamanho menor que o dado-herói, cor `--mute`
levemente mais clara, SEM aspas gigantes decorativas, SEM fundo em caixa. A citação e a
atribuição vêm juntas sempre, atribuição em itálico/menor, cor `--mute`.

**Uso:**
```tsx
<PodiumQuote
  text="Tinha desejos, não metas."
  attribution="— frase de um Piloto no Workshop Destrava Ligações"
  context="É o que esse exercício resolve: transformar desejo vago em meta com prazo e plano."
/>
```
Aparece no início do Bloco 2 (Metas) da Qualificação, como abertura do bloco — não como
decoração solta. A segunda citação ("Encara o número — ele não cresce se você não olhar")
aparece como abertura do Bloco 3 (Financeiro/Dívidas), com atribuição: `"— princípio Pódium
sobre finanças pessoais"`. Qualquer citação nova no app daqui pra frente usa esse componente,
sem exceção — é o critério de aceite pra copy com citação.

### 1.4 `<ExpandableList />` (accordion que nunca esconde o anterior)
Resolve: "Adicionar meta" some com a meta anterior; mesmo padrão serve pra Dívidas e Contas
bancárias.

**Comportamento:** cada item novo abre expandido; itens anteriores colapsam para um resumo de
1 linha (título + status), mas continuam visíveis e clicáveis pra reabrir/editar. Nada
desaparece da tela. Ao adicionar item N, o item N-1 anima para o estado colapsado — não some.
Cada item salvo grava imediatamente (autosave), independente de o Piloto continuar adicionando
mais.

---

## 2. AJUSTES POR BLOCO DA QUALIFICAÇÃO

### 2.0 Intro geral — "Antes do Cockpit, mapeamos sua pista"
Essa headline deixa de ser estática. Criar um pequeno array de variações por bloco, trocada
conforme o bloco ativo muda (mobile: no topo fixo; desktop: na coluna lateral fixa junto com o
indicador de progresso):
- Bloco 1: "Antes do Cockpit, mapeamos sua pista."
- Bloco 2: "Todo grande resultado começa sabendo pra onde ir."
- Bloco 3: "Encarar o número é o primeiro passo pra ele parar de crescer."
- Bloco 4: "Sua rotina é o motor — vamos calibrar."
- Bloco 5: "Sua pista está desenhada."

### 2.1 Bloco 2 — Metas
- Abrir o bloco com o `<PodiumQuote>` "Tinha desejos, não metas" (seção 1.3).
- Categorias: usar `goalCategoryConfig` (seção 1.2) — chips/cards de seleção com ícone,
  incluindo **"Outro"** como última opção sempre visível.
- Ao trocar de categoria, TODOS os textos de apoio e exemplos trocam junto (título, detalhe,
  motivo, rótulo e ajuda do valor) — nunca reaproveitar texto de outra categoria.
- Campo Data: label explícito "Até quando você quer atingir isso" + helper abaixo do campo:
  "Essa é a data-alvo pra você chegar lá — não precisa ser exata, é um norte." Ícone de
  calendário/bandeira de chegada ao lado, reforçando "prazo pra realizar", não "hoje".
- Campo Valor: usar `<CurrencyInput>` com `labelValor`/`helpValor` vindos da config da
  categoria selecionada. `allowZero=true` sempre — nunca bloquear "Continuar" por valor vazio.
- Botão "Adicionar meta": copy leve, sem tom de compromisso pesado — ex.: "+ Quer mapear mais
  um sonho? Fica à vontade." Ao clicar, usa `<ExpandableList>` (seção 1.4): abre nova meta em
  branco, meta(s) anterior(es) colapsam em resumo mas continuam visíveis/editáveis. Cada meta
  salva grava direto em `goals` (mesma tabela usada depois na seção normal de Metas Pessoais —
  nunca uma tabela temporária de onboarding).

### 2.2 Bloco 3 — Financeiro (contas, custo de vida, dívidas)
- Abrir com `<PodiumQuote>` "Encara o número — ele não cresce se você não olhar" (seção 1.3).
- **Contas bancárias:** expandir grade de seleção além de Nubank/Itaú/Bacen genérico —
  destacar como chips de acesso rápido: Nubank, Itaú, Bradesco, Santander, Banco do Brasil,
  Caixa, Banco Inter, C6 Bank, BTG Pactual, XP, PicPay, PayPal, Mercado Pago, Asaas, Efí,
  Neon, Next — com busca abaixo puxando o catálogo completo do Bacen pra quem não achar o seu.
  Selecionável em múltipla escolha, visual de chips coloridos leves (dentro da paleta, sem
  virar bandeira de banco). Texto de apoio fixo no topo da seção, tom leve:
  *"Isso é só pra personalizar sua experiência no app — não conectamos sua conta, não vemos
  senha nem saldo real aqui. Você decide o que compartilhar depois, quando quiser."*
- **Custo de vida mensal:** usar `<CurrencyInput>` (seção 1.1) — resolve o bug de campo só
  por setas.
- **Dívidas:** usar `<ExpandableList>` do mesmo jeito que Metas — cada dívida cadastrada
  colapsa e permanece visível ao adicionar a próxima.

### 2.3 Bloco 4 — Rotina, hábitos e Horário de Ouro
- Elevar o "Horário de Ouro" de campo secundário pra momento de destaque próprio dentro do
  bloco (não uma linha a mais no formulário). Pergunta direta: **"Em que janela do dia você
  rende melhor?"** com seletor visual de períodos (madrugada / manhã cedo / meio da manhã /
  início da tarde / fim de tarde / noite) — não texto livre, pra manter consistência de dado.
- Texto de apoio explicando o propósito, sem jargão técnico:
  *"Isso ajuda o Agente a sugerir os melhores horários pra suas atividades mais importantes —
  ligações, treino, o que exigir mais foco seu."*
- Seleção de hobbies/esportes segue o padrão já definido no Project Knowledge v2 (cards por
  tipo de atividade).

### 2.4 Bloco 5 — Resultado (a "experiência de virada de chave")
Reconstruir como sequência, não como tela única estática:
1. **Tela de transição:** navy full-screen, sem UI, só uma frase curta aparecendo
   ("Sua pista está pronta.") com fade — 1-2s, sem esperar clique.
2. **Revelação em sequência (stagger):** cada card de resumo entra um de cada vez (metas
   mapeadas, situação financeira, dívidas, hábito escolhido, horário de ouro), com pequena
   pausa entre eles — não tudo de uma vez. Usa `<PodiumQuote>` de fechamento se fizer sentido
   contextualmente (ex.: reforçando a meta principal identificada).
3. **CTA final:** "Entrar no Cockpit" — dimensional, único, sem alternativa concorrente na
   tela.
4. Esse MESMO formato de sequência é reaproveitado depois pelo `consultar_resumo_geral` do
   Agente (Project Knowledge v2, seção 7.3) — cria familiaridade: o resumo do Agente lembra
   visualmente o resultado do onboarding.

---

## 3. TRANSIÇÃO PARA O COCKPIT (sem estado vazio)

- Ao concluir o Bloco 5, o app já deve ter os dados gravados nas tabelas reais (não staging).
- Antes de navegar pro Cockpit, pré-carregar (prefetch/hydrate) os dados recém-criados no
  estado do Cockpit — para que a primeira renderização já mostre os gauges de meta, saldo
  inicial e telemetria preenchidos, sem flash de tela vazia ou loading perceptível.
- Tour guiado fica para depois (não construir agora) — apenas deixar o Cockpit funcional e já
  populado.

---

## 4. CHECKLIST DE ACEITE (aplicar em toda tela desta lista)

- [ ] Campo de valor é digitável, com máscara R$, aceita zero, não trava "Continuar".
- [ ] Exemplos e rótulos mudam conforme a categoria selecionada.
- [ ] Nenhuma citação aparece sem atribuição + contexto (`<PodiumQuote>`).
- [ ] "Adicionar" empilha, nunca substitui o item anterior.
- [ ] Layout mobile E desktop entregues e mostrados antes de seguir para a próxima tela.
- [ ] Dado gravado direto na tabela definitiva (`goals`, `debts`, `bank_accounts` etc.), nunca
      em staging temporário do onboarding.
