# COMANDO CIRÚRGICO — Design System Mundo Pódium (colar no Cursor)

> **Precedência:** em conflito com PRD v2 ou Prompt-Mestre, este documento prevalece (UI e componentes).
> **Ordem de execução:** 1 → 3 → 2 — ver [`COMANDOS_CURSOR.md`](COMANDOS_CURSOR.md).

> Objetivo: reconstruir TODA a UI do app na régua "Território Pódium Premium".
> Referência visual: o arquivo `cockpit_agente_v3.html` (Cockpit + Agente). Copie o espírito, não o HTML solto.
> Não invente estilo novo. Siga os tokens e as PROIBIÇÕES abaixo ao pé da letra.

---

## 0. PRINCÍPIO

Não é dashboard admin. É um **cockpit de performance** — dark, editorial, técnico, minimalista.
Gaste a ousadia visual em UM lugar por tela (o dado-herói ou a telemetria); o resto fica quieto.
Menos caixas, mais respiro. Fontes pequenas mas legíveis. O ouro é vitória — nunca decoração.

---

## 1. TOKENS EXATOS (configure em tailwind.config + CSS vars — não desvie)

Cores:
- `--navy` #080D1C — fundo base
- `--gold` #F4B71E — acento único (vitória / dado-chave / CTA)
- `--gold-deep` #C8930F — base do gradiente do ouro
- `--ink` #E7ECF7 — texto primário
- `--mute` #586A8C — texto secundário
- `--mute-2` #31415F — texto terciário / linhas fortes
- `--line` rgba(255,255,255,.055) — hairline padrão
- `--line-2` rgba(255,255,255,.10) — hairline forte / hover
- `--green` #2FD08A — dinheiro / positivo (uso escasso)
- `--red` #E8556E — negativo / prioridade alta (uso escasso)

Fundo com profundidade (obrigatório — não deixar navy chapado):
- Camada `ambient`: dois radiais borrados fixos — um azul rgba(26,46,98,.42) topo-esquerda, um dourado rgba(244,183,30,.07) base-direita, blur 48–56px.
- Camada `grid-lines`: grade de 72px, cor `--line`, opacity .4, com mask radial (some nas bordas).

Tipografia — Sora (Google Fonts), base 14px:
- Dado-herói: clamp(76px, 11vw, 128px), weight 800, letter-spacing -.05em, line-height .78, cor gold, text-shadow 0 0 66px rgba(244,183,30,.38), font-variant-numeric tabular-nums.
- H1 saudação: clamp(26px, 3.8vw, 42px), weight 800, letter-spacing -.03em.
- Números de stat: 27px, weight 800, letter-spacing -.025em, tabular-nums.
- Eyebrow/label de seção: 9.5–11px, weight 600, letter-spacing .18–.26em, uppercase, cor mute.
- Corpo: 13–14px, weight 400–500.
- Nunca abaixo de 9px em qualquer texto.
- Dois pesos de destaque só: 500 e 800. Evite 600 em texto corrido.

Raio de canto: 9–11px controles pequenos, 13–16px cards/gauges, 999px pills.
Espaçamento vertical entre seções: 52–72px (respiro generoso). Não aperte.

Motion (ver seção 4).

---

## 2. COMPONENTES-CHAVE (especificação)

### Sidebar (desktop) / Tab bar (mobile)
- Desktop: 228px, borda direita hairline. Item ativo: cor gold + barra vertical de 3px gold colada na borda esquerda (border-radius 0 3px 3px 0). NÃO usar fundo sólido no item ativo.
- Grupos "PISTA" e "MAIS" com label uppercase 8px tracking .28em cor mute-2.
- Mobile: sidebar some, vira tab bar inferior com blur (backdrop-filter blur(20px), fundo rgba(8,13,28,.85)), 4 itens, ícone ativo em gold.

### Dado-herói (Cockpit)
- Número gigante em gold com glow, unidade pequena ao lado em mute.
- Subline curta na voz Pódium abaixo, 13px, com 1–2 palavras em ink (b).
- Ao lado (grid 1fr 1fr no desktop): a telemetria.

### Telemetria (o elemento-assinatura)
- SVG de linha (não gráfico de biblioteca). Traçado gold 2.2px, área com gradiente rgba(244,183,30,.22)→0.
- 2 linhas de grade horizontais sutis.
- Ponto atual: círculo gold 4.5px + anel externo rgba(244,183,30,.32).
- Anima ao entrar na tela: stroke-dashoffset do comprimento total → 0, 1.4s cubic-bezier(.4,0,.2,1).
- Régua de 7 dias embaixo, o pico em gold.

### Stats inline (NÃO usar cards)
- Fileira flex dividida por borda-left hairline (o primeiro sem borda). Padding 0 40px.
- Label 10px mute, número 27px, meta 10.5px. Dinheiro em green, treino em gold.

### CTA (dimensional — proibido flat)
- background: linear-gradient(180deg,#ffce4d,var(--gold) 44%,var(--gold-deep)).
- box-shadow tripla: highlight interno topo `inset 0 1px 0 rgba(255,255,255,.5)` + glow `0 16px 36px -16px rgba(244,183,30,.6)` + contato `0 2px 5px rgba(0,0,0,.3)`.
- Ponto pulsando dentro (animação `p`, scale .7→1.7 fade). Hover: translateY(-2px).
- Texto #231800 (nunca preto puro sobre gold).

### Metas — GAUGES radiais (NÃO barras horizontais)
- Cada meta = um anel SVG (r=33, stroke-width 5) girado -90deg, dasharray 207, dashoffset = 207*(1 - pct/100).
- % no centro em 17px weight 800. Nome 12.5px, sub 10px mute embaixo.
- Fileira flex, mínimo 150px cada, borda hairline, leve gradiente interno.

### Tarefas — FEED leve (NÃO checkbox grande)
- Linha fina com borda-top hairline. Prioridade = barra vertical de cor 3px×26px (gold=feito, red=alta, gold=média).
- Nome 13px. Tag de prioridade em texto uppercase 9.5px mute. Seta → aparece só no hover (gold), e a linha desliza padding-left 6px.

### Agente Pódium — presença conversacional (minimalista)
- Máx 660px centralizado. Sem moldura de chat, sem abas.
- Topo: orb dourado 30px com anel pulsando + "Agente Pódium" 13px + status "no ar" (ponto verde com glow).
- Mensagens dele: texto 13.5px ink, palavras-chave em gold (b). SEM balão, SEM fundo. Fluem no ar.
- Mensagens do usuário: alinhadas à direita, 13px mute, sem balão pesado.
- Chips de sugestão: pills 11.5px, borda hairline, hover borda gold.
- Composer fixo embaixo com gradiente de fade pro navy. Field com foco: borda gold + ring rgba(244,183,30,.08). Botão enviar 38px com gradiente gold.
- Respiro grande entre mensagens (32px). Tom das respostas: curto, direto, voz Pódium.

---

## 3. AS OUTRAS PÁGINAS (refazer todas nesta régua)

Aplique os mesmos tokens, o mesmo "menos caixas", a mesma hierarquia. Cada tela tem UM herói.

### Finanças
- Herói: saldo do mês GIGANTE em green (mesma escala do dado-herói), com a variação vs. mês anterior em mute logo abaixo.
- Substituir o donut genérico por: barras horizontais finas por categoria (Alimentação, Lazer, Assinaturas, Outros), cada uma com valor e % — editorial, hairline, sem card.
- Evolução 6 meses: MESMA telemetria de traçado da home (coerência), não gráfico de Excel.
- Transações: feed leve igual às tarefas — data + descrição + valor (green/red), borda hairline, sem card. Busca e filtro no topo em pills.
- Entradas/Saídas/Economizado: stats inline divididos por hairline (não 4 cards).

### Treino (hábitos)
- Herói: % do dia gigante em gold + "X de Y concluídos".
- Lista de hábitos: feed leve, cada um com um toggle circular (marca em gold com micro-animação de check ao clicar). Streak de cada hábito como número pequeno em gold à direita.
- Sem grid de checkboxes tipo planilha.

### Corrida (progresso)
- Herói: o heatmap estilo GitHub, mas com estética Pódium — células com raio 3px, vazias em rgba(255,255,255,.05), preenchidas em gold com opacidade proporcional à intensidade, o dia atual com anel gold.
- Acima: a telemetria do mês (traçado longo).
- Ao marcar um dia, micro-pulse na célula.

### Chegada ao Pódium (metas — tela cheia)
- Versão expandida dos gauges: cada meta ocupa uma linha editorial com o anel maior à esquerda, nome + descrição + valor no meio, e um mini-histórico de evolução à direita (sparkline gold).
- Sem cards empilhados.

### Cold Call (Cockpit de vendas — placeholder por flag `acesso_cockpit_vendas`)
- SEM acesso: tela editorial — herói com uma frase da voz Pódium ("Se você vive de marcar reunião, seu lugar é aqui."), explicação curta de que é benefício do Acelerador/Plataforma, CTA dimensional "Entrar na casa". Fundo com a telemetria fantasma ao fundo (baixa opacidade).
- COM acesso: por enquanto, herói "Em breve" + preview dos instrumentos que virão (contador de discagens, placar de pipeline) em estado desabilitado elegante (não cinza morto — hairline + label "em breve").

### Login / Cadastro
- Tela dividida ou centralizada, fundo navy com ambient + grid. Logo `logo_horizontal_claro.png`. Campos com a mesma estética do composer do Agente (field com foco gold). CTA dimensional. Copy: "A casa tá aberta."

### Estados vazios (todas as telas)
- Nunca "Nada aqui ainda". Sempre convite na voz Pódium. Ex. Finanças vazio: "Sua pista tá limpa. Fala com o Agente e registra o primeiro movimento." + CTA.

---

## 4. TRANSIÇÕES E EFEITOS (obrigatório — é o que dá vida)

Transições entre páginas (troca de rota):
- Fade + slide-up sutil: conteúdo entra com opacity 0→1 e translateY(8px→0), 320ms cubic-bezier(.4,0,.2,1).
- Use o App Router do Next com `framer-motion` (AnimatePresence) OU view-transitions API. A telemetria/heatmap re-anima o traçado a cada entrada na tela.

Micro-interações:
- Hover em item de lista: desliza padding-left 6px, seta gold aparece (150ms).
- Hover no CTA: translateY(-2px), sombra cresce (200ms).
- Toggle de hábito: check desenha com scale/opacity (180ms), micro-pulse gold.
- Gauge/anel: anima o dashoffset 0→valor ao entrar (900ms ease-out).
- Marcar dia no heatmap: pulse de escala na célula.
- Orb do Agente e ponto do CTA: pulso contínuo suave (2–2.6s loop).

Regras de motion:
- Tudo curto (150–900ms) e com propósito. Nada de bounce exagerado.
- Respeitar `prefers-reduced-motion: reduce` — desligar animações não essenciais.
- O blur do glass é caro: aplicar backdrop-filter só em 1 camada por tela (composer, tab bar), nunca em listas longas.

---

## 5. PROIBIÇÕES (o que fez o design falhar antes — NÃO repetir)

- PROIBIDO empilhar tudo em cards com borda ("planilha de blocos"). Use hairline + respiro.
- PROIBIDO botão de cor sólida chapada. CTA sempre com gradiente + sombra dimensional.
- PROIBIDO gráfico de biblioteca com cara de SaaS genérico (donut padrão, linha de Excel). Use telemetria/barras editoriais.
- PROIBIDO ouro como enfeite. Só vitória, dado-chave, CTA. (Regra do Amarelo.)
- PROIBIDO fonte grande e pesada em texto corrido — cansa. Base 14px, hierarquia por peso/cor.
- PROIBIDO verde/vermelho decorativo. Só dinheiro e prioridade.
- PROIBIDO navy chapado sem as camadas ambient + grid.
- PROIBIDO Agente como "aba com caixa de texto emoldurada". É presença conversacional limpa.

---

## 6. ENTREGA

Refaça tela por tela nesta ordem, e ao fim de CADA uma me mostre nos 3 breakpoints (mobile ~390px, tablet ~820px, desktop ~1280px) antes de seguir:
1. Cockpit  2. Agente  3. Finanças  4. Treino  5. Corrida  6. Chegada  7. Cold Call  8. Login/estados vazios.
