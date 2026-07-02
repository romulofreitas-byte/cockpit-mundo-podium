# COMANDO — Revisão de usabilidade, clareza e interatividade (colar no Cursor após o design)

> **Precedência:** em conflito com PRD v2 ou Prompt-Mestre, este documento prevalece (auditoria de UX).
> **Ordem de execução:** rodar por ÚLTIMO — após Comando 1 (design) e Comando 3 (quick-add). Ver [`COMANDOS_CURSOR.md`](COMANDOS_CURSOR.md).

> Rode isto DEPOIS que as telas estiverem construídas. É uma auditoria, não uma construção.
> Vá tela por tela e me devolva uma lista do que corrigiu, com antes/depois.

---

## 1. USABILIDADE (o Piloto consegue usar sem pensar?)

- Toda ação principal de cada tela está a UM toque/clique de distância? Se o Piloto abre o Cockpit, o "próximo movimento" (falar com o Agente) está óbvio e acessível?
- Áreas de toque no mobile têm no mínimo 44×44px. Nada de alvo pequeno demais.
- Navegação: em qualquer tela o Piloto sabe onde está (item ativo destacado) e como voltar. Sem becos sem saída.
- Fluxo de registro rápido (ver comando 3): registrar um gasto/treino/ligação deve levar no máximo 2 toques ou 1 frase pro Agente.
- Scroll: nada de scroll aninhado. Uma rolagem só por tela.
- O app funciona de fato nos 3 breakpoints — teste redimensionando, não só no mobile.

## 2. CLAREZA (a informação se explica sozinha?)

- Cada número na tela tem um label que diz o que é, sem ambiguidade. "R$ 7.816" sozinho não basta — "Saldo do mês".
- Hierarquia visual bate com hierarquia de importância: o dado mais importante é o maior. Se dois elementos competem pela atenção, um perde.
- Copy na voz Pódium, mas SEM sacrificar clareza. Provocação não pode virar confusão. Se um label precisa ser literal ("Entradas", "Saídas"), seja literal.
- Estados vazios explicam o que fazer, não só que está vazio.
- Erros dizem o que aconteceu E o que fazer. Sem "erro inesperado". Sem jargão técnico exposto ao Piloto.
- Datas, moedas e percentuais formatados em pt-BR (R$ 1.234,56 · 01/07/2026 · 61%). Arredondar floats.

## 3. INTERATIVIDADE (o app responde e dá feedback?)

- Todo clique tem feedback visível em <100ms (estado hover/active/loading).
- Ações que gravam mostram confirmação clara (o Agente responde; o item aparece na lista com micro-animação).
- Loading states: nunca tela branca travada. Skeleton ou pulse na voz da marca.
- Transições entre rotas presentes e suaves (não corte seco).
- Nenhum botão "morto" (sem resposta ao clique). Se está desabilitado, o motivo é claro.

## 4. ALINHAMENTO E CONSISTÊNCIA (o texto e os blocos estão no lugar?)

- Alinhamento óptico: números tabulares alinhados à direita em colunas; labels alinhados na mesma baseline; ícones centralizados com o texto que acompanham.
- Grid consistente: mesma margem lateral em todas as telas (a mesma variável de padding).
- Espaçamento vertical segue uma escala (não valores aleatórios). Seções respiram igual.
- Um mesmo componente (stat, feed, gauge) tem exatamente a mesma aparência em todas as telas onde aparece.
- Nada de texto encostando na borda, cortado, ou transbordando o container em nenhum breakpoint.
- Contraste: todo texto passa em legibilidade sobre o navy (WCAG AA). O mute-2 não pode sumir.

## 5. ENTREGA DA AUDITORIA

Para cada tela, liste: (a) problemas encontrados por categoria, (b) o que corrigiu, (c) prints dos 3 breakpoints depois da correção. Priorize por impacto no Piloto: primeiro o que impede uso, depois o que confunde, por último o cosmético.
