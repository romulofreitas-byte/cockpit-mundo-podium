# COMANDO — Padrão de preenchimento rápido de dados (colar no Cursor)

> **Precedência:** em conflito com PRD v2 ou Prompt-Mestre, este documento prevalece (captura de dados e quick-add).
> **Ordem de execução:** rodar após Comando 1, antes do Comando 2. Ver [`COMANDOS_CURSOR.md`](COMANDOS_CURSOR.md).

> Objetivo: registrar qualquer dado (pessoal ou profissional) com o MÍNIMO de fricção.
> Serve do freelancer que anota "gastei 50 no almoço" ao profissional premium que registra
> "30 discagens, 2 reuniões, R$12k em pipeline". Mesma mecânica, escala diferente.

---

## PRINCÍPIO

Formulário é fricção. O padrão do app é: **fala → registra → confirma**.
Toda entrada tem DOIS caminhos, sempre disponíveis:
1. Conversa com o Agente Pódium (principal).
2. Registro rápido estruturado (fallback de 2 toques).

Nunca obrigar o Piloto a preencher 6 campos. Capture o essencial, infira o resto, deixe editar depois.

---

## CAMINHO 1 — Linguagem natural (Agente)

O Piloto escreve como fala. O Agente interpreta e chama a tool certa (ver PRD: `registrar_transacao`, `marcar_habito`, `criar_tarefa`, `criar_evento`, `criar_meta`, `registrar_prospeccao` — esta última só com `acesso_cockpit_vendas`). Exemplos que DEVEM funcionar:
- "gastei 50 no almoço" → saída, R$50, categoria Alimentação, data hoje.
- "recebi 3200 de salário" → entrada, R$3200, categoria Renda.
- "treinei" / "fiz o treino" → marca hábito Treino hoje.
- "fiz 30 discagens e agendei 2 reuniões" → registra métricas de prospecção do dia.
- "reunião com a ABC sexta 14h" → evento na agenda.
- "quero juntar 10 mil pra reserva" → cria meta.

Regras de inferência:
- Data omitida = hoje. "ontem", "sexta" → resolve a data real.
- Categoria omitida = inferir pela descrição (mercado→Alimentação, uber→Transporte); se ambíguo, o Agente pergunta UMA coisa só, em uma linha.
- Valor "50" / "50 reais" / "R$50" → todos valem R$50,00.
- Sempre confirmar o que gravou em uma frase curta na voz Pódium. Ex.: "Anotado: almoço, R$50. Tá na pista."

---

## CAMINHO 2 — Registro rápido estruturado (quick-add)

Botão "+" flutuante persistente (canto inferior, acima da tab bar no mobile). Abre um quick-add em folha (bottom sheet no mobile, popover no desktop) com:

- **Um seletor de tipo** em pills no topo: Gasto · Entrada · Tarefa · Hábito · Meta · (Ligação, se acesso vendas).
- **UM campo principal em foco automático** que muda conforme o tipo:
  - Gasto/Entrada: valor (teclado numérico no mobile) + descrição em uma linha. Categoria como pills opcionais abaixo (pré-seleção inteligente).
  - Tarefa: título + prioridade (3 pills: baixa/média/alta) + data (chips: hoje/amanhã/escolher).
  - Hábito: só toca no hábito pra marcar hoje (lista dos hábitos ativos com toggle).
  - Meta: nome + valor-alvo + prazo (chips de mês).
- **Enter/botão único confirma.** Nada de "salvar" + "confirmar" + "ok". Um gesto.
- Após confirmar: fecha a folha, o item aparece na lista com micro-animação, toast curto na voz da marca.

Regras:
- Campos secundários têm default inteligente e ficam recolhidos ("mais opções" opcional). O Piloto premium expande se quiser; o freelancer ignora.
- Valores monetários: máscara pt-BR ao digitar. Percentuais e datas idem.
- Tudo editável depois (tap no item → editar), então o registro pode ser "sujo e rápido" na hora.

---

## ESCALA — do freelancer ao premium (mesma UI, densidade adaptável)

- **Freelancer / uso pessoal:** vê só o núcleo (gasto, entrada, tarefa, hábito, meta). Linguagem simples nos placeholders ("gastei quanto?").
- **Profissional premium / vendas:** com `acesso_cockpit_vendas`, o quick-add ganha o tipo "Ligação" e o Agente entende métricas de prospecção (discagens, atendidas, reuniões, pipeline). Os placeholders e sugestões ficam mais densos.
- A troca é por flag/densidade, não por telas diferentes. Um Piloto que faz upgrade vê o mesmo app ganhar profundidade.

---

## ENTREGA

Implemente os dois caminhos. Priorize o Caminho 1 (Agente) como principal e o Caminho 2 (quick-add "+") como fallback sempre presente. Ao terminar, demonstre os dois registrando: um gasto pessoal simples e um registro de ligação profissional — mostrando que a mesma mecânica escala.
