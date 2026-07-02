# COMANDO — Módulo Financeiro completo: registro, import de extrato, origem por banco, dedupe com Agente — colar no Cursor

> Amplia o módulo Finanças. Três formas de registrar alimentam a MESMA base de transações:
> (1) Agente Pódium (dia a dia), (2) registro manual rápido, (3) import de extrato bancário em lote.
> Mais uma camada de inteligência: de qual BANCO vem cada gasto, e DEDUPLICAÇÃO — o extrato
> reconhece registros já feitos pelo Agente e não duplica.
> Segue o design system (comando 1) e o padrão de preenchimento rápido (comando 3).

---

## 1. VISÃO DA SEÇÃO

A tela Finanças ganha três entradas de dado convergindo num só lugar (tabela `transactions`):
- **Agente** → registro conversacional do dia a dia ("gastei 500 no mercado").
- **Registro manual** → formulário rápido de 1 gesto (fallback do comando 3).
- **Import de extrato** → sobe o arquivo do banco, o app parseia e cria as transações em lote, DEPOIS de uma tela de conferência.

E uma visão nova: **Origem por banco** — quanto sai de cada conta/banco.

Princípio-chave: **fonte única de verdade**. Não importa por onde entrou, tudo vira `transaction`. O que muda é o campo `origem` e o vínculo com a conta bancária.

---

## 2. MODELAGEM (Supabase, RLS por user_id)

Estenda `transactions`:
- `id, user_id, tipo ('entrada'|'saida'), valor numeric, categoria, descricao, data date`
- `origem text` — 'agente' | 'manual' | 'extrato'
- `banco_id uuid null` — FK pra contas do usuário (abaixo)
- `fingerprint text null` — hash pra dedupe (ver seção 5)
- `status_conciliacao text default 'confirmada'` — 'confirmada' | 'pendente' | 'possivel_duplicata'
- `raw_extrato jsonb null` — linha crua do extrato (auditoria), só quando origem='extrato'
- `created_at`

Nova tabela `bank_accounts`:
- `id, user_id, nome text (ex: "Nubank PJ"), instituicao text, tipo ('corrente'|'poupanca'|'cartao'|'outro'), cor text, ativo bool, created_at`

Nova tabela `extrato_imports` (histórico de importações):
- `id, user_id, banco_id, arquivo_nome, formato ('ofx'|'csv'|'pdf'), periodo_inicio, periodo_fim, total_linhas int, importadas int, duplicatas int, status, created_at`

---

## 3. IMPORT DE EXTRATO — formatos e parsing

Suporte, em ordem de prioridade:
1. **OFX** (Open Financial Exchange) — formato padrão de extrato bancário. É o MELHOR: estruturado, tem data, valor, descrição, ID único da transação (FITID). A maioria dos bancos BR exporta OFX. Priorizar.
2. **CSV** — cada banco tem layout próprio. Detectar colunas (data, valor, descrição, tipo) com um mapeador; pedir ao usuário pra confirmar o mapeamento na primeira vez de cada banco e salvar o layout.
3. **PDF** — o mais difícil (layout visual, não estruturado). Fase posterior; se implementar, extrair texto e usar heurística/IA pra achar linhas de transação. Deixar como stub agora.

Fluxo de upload (nunca importar direto — sempre conferência):
1. Piloto seleciona o banco (ou cria a conta) e sobe o arquivo.
2. Parser lê e normaliza cada linha: data, valor, descrição, tipo (entrada/saída pelo sinal).
3. Roda a DEDUPLICAÇÃO (seção 5) e a CATEGORIZAÇÃO automática (seção 6).
4. **Tela de conferência** (staging): mostra as linhas em 3 grupos:
   - **Novas** (serão criadas) — categoria sugerida editável.
   - **Possíveis duplicatas** (já existe algo parecido do Agente/manual) — marcadas, com o registro-par ao lado, ação padrão = NÃO importar (mesclar).
   - **Ignoradas** (linhas não-transação: saldo, cabeçalho).
5. Piloto revisa, ajusta e confirma. Só então grava.

Processamento pesado (parse de arquivo grande) roda no servidor (route handler ou edge function), nunca travando a UI.

---

## 4. PRIVACIDADE E SEGURANÇA (extrato é dado sensível)

- Processar no servidor; não deixar o arquivo bruto no client mais que o necessário.
- Guardar `raw_extrato` só pra auditoria/reprocessamento, e permitir o Piloto apagar.
- Nunca logar conteúdo de extrato. Nunca mandar pra terceiros sem o Piloto pedir.
- Deixar claro na UI o que é guardado e por quê. Opção de importar sem reter o arquivo cru.

---

## 5. DEDUPLICAÇÃO — o coração do módulo (extrato reconhece o que o Agente já registrou)

O problema: Piloto registra "gastei 500 no mercado" no Agente (terça). No sábado sobe o extrato onde há "COMPRA DEBITO MERCADO XYZ -500,00" (terça). São a MESMA despesa. Não pode duplicar.

Estratégia em camadas (do mais forte ao mais fraco):

**a) Match forte — mesmo dia + mesmo valor + mesmo tipo.**
- Gera um `fingerprint` = hash(data + valor_abs + tipo). Se o extrato traz uma linha com fingerprint que já existe em `transactions` (origem agente/manual), é FORTE candidata a duplicata.

**b) Match por FITID (só OFX).**
- Se a transação do extrato já foi importada antes (mesmo FITID), é duplicata CERTA — nunca reimportar. Guardar o FITID.

**c) Match fuzzy — data próxima (±1-2 dias) + valor igual + descrição similar.**
- Débito pode cair no extrato 1-2 dias depois do registro no Agente. Comparar valor exato + janela de data + similaridade de texto (mercado ≈ MERCADO XYZ). Marcar como "possível duplicata" pra revisão humana, não auto-descartar.

**Resolução:**
- Duplicata certa (FITID) → ignora automático.
- Match forte → pré-marcada como duplicata na tela de conferência, ação padrão "mesclar" (mantém o registro do Agente, só ENRIQUECE com dados do extrato: banco, descrição oficial, marca status_conciliacao='confirmada').
- Match fuzzy → mostra o par lado a lado, Piloto decide em 1 toque (é a mesma? sim/não).
- O registro do Agente, ao ser conciliado com o extrato, ganha `banco_id` e vira "confirmado pelo banco" — fecha o ciclo.

Isso também vale ao contrário: um registro do Agente que NUNCA aparece no extrato pode ser sinalizado ("você registrou mas não caiu na conta — dinheiro vivo? outra conta?").

---

## 6. CATEGORIZAÇÃO AUTOMÁTICA

- Regras por palavra-chave na descrição (mercado/supermercado→Alimentação; uber/99→Transporte; posto→Combustível; etc.), editável pelo Piloto.
- O Piloto pode criar regras: "toda transação com 'ACADEMIA' → categoria Saúde". Salvar e reaplicar.
- O que o Agente/IA pode fazer: categorizar linhas ambíguas do extrato via Claude (batch), sempre com sugestão editável — nunca cravar sem o Piloto poder mudar.

---

## 7. SEÇÃO "ORIGEM POR BANCO"

Nova visão dentro de Finanças (na régua editorial, sem card-soup):
- **Herói:** total de saídas do período, com a quebra por banco logo abaixo.
- Por banco: barra editorial fina com nome do banco, cor da conta, valor e % do total. (Não donut genérico.)
- Filtro: clicar num banco filtra as transações só daquele banco.
- Detecta banco automaticamente: transação origem='extrato' já vem com banco_id; origem='agente'/'manual' o Piloto escolhe a conta (default = conta principal) ou fica "não atribuído" até conciliar com extrato.
- Insight simples na voz Pódium: "63% das saídas saíram do Nubank PJ esse mês."

---

## 8. INTEGRAÇÃO COM O AGENTE (registro do dia a dia + consciência do extrato)

- O Agente continua sendo o caminho principal de registro rápido (tool `registrar_transacao`), agora com campo opcional de banco ("gastei 500 no mercado no Nubank").
- O Agente sabe do extrato: pode responder "esse gasto já caiu no seu extrato?" e "você tem 3 registros ainda não confirmados pelo banco".
- Ao subir extrato, o Agente pode resumir na voz Pódium: "Importei 47 lançamentos. 5 já batiam com o que você tinha registrado — não dupliquei. Categorizei 42, 3 ficaram pra você conferir."
- Nunca o Agente cria transação de extrato sem passar pela conferência.

---

## 9. UX / DESIGN (comando 1)

- Entrada da seção: três ações claras — "Falar com o Agente", "Registrar" (manual), "Subir extrato". Sem poluir; o "+" do quick-add já cobre o manual.
- Tela de conferência do extrato: feed leve (não planilha), grupos Novas/Duplicatas/Ignoradas com contadores, edição inline de categoria e banco, um CTA dimensional pra confirmar.
- Estados de carregamento durante o parse: skeleton/pulse na voz da marca, nunca tela travada.
- Estado vazio: "Sua pista financeira tá limpa. Registra o primeiro movimento ou sobe teu extrato." + CTAs.
- Copy sempre honesta: "possível duplicata", "não confirmado pelo banco" — clareza acima de esperteza.

---

## 10. PROIBIÇÕES

- NÃO importar extrato direto sem tela de conferência.
- NÃO auto-descartar match fuzzy sem o Piloto confirmar (só FITID some sozinho).
- NÃO duplicar transação já registrada pelo Agente.
- NÃO usar donut/card-soup na origem por banco — barras editoriais.
- NÃO reter arquivo de extrato sem deixar claro e sem opção de apagar.
- NÃO expor dado de extrato em log nem a terceiros.

---

## 11. ENTREGA (incremental — valide cada etapa)

1. Migrations: `bank_accounts`, `extrato_imports`, campos novos em `transactions`.
2. Registro manual rápido (se ainda não existe) integrado ao quick-add.
3. Parser OFX + tela de conferência (staging) com categorização sugerida.
4. Deduplicação (FITID + match forte + fuzzy) com resolução na conferência.
5. Seção "Origem por banco" (barras editoriais + filtro).
6. Integração do Agente (registro com banco + consciência do extrato + resumo do import).
7. CSV com mapeador de colunas. (PDF fica como stub/fase posterior.)
Demonstre o caso crítico: registrar "gastei 500 no mercado" pelo Agente, depois subir um OFX contendo esse débito, e mostrar que o app RECONHECE e NÃO duplica — nos 3 breakpoints.
