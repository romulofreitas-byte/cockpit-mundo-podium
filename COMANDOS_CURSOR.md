# Comandos Cursor — Mundo Pódium

> Playbook operacional para refinar o app no Cursor (modo Agent).
> **Ordem oficial:** **1 → 3 → 2** — design, entrada de dados, auditoria.

---

## Ordem de execução

| Etapa | Arquivo | Quando usar |
|-------|---------|-------------|
| **1** | [`1_Comando_Cirurgico_Design.md`](1_Comando_Cirurgico_Design.md) | Rebuild/refino visual de todas as telas |
| **2** | [`3_Padrao_Preenchimento_Rapido.md`](3_Padrao_Preenchimento_Rapido.md) | Implementar Agente + quick-add "+" (após telas base) |
| **3** | [`2_Comando_Revisao_Usabilidade.md`](2_Comando_Revisao_Usabilidade.md) | Auditoria pós-construção — só quando 1 e 3 estiverem prontos |

O Comando 2 referencia fluxos do Comando 3 (registro em 2 toques). Rodá-lo antes do quick-add gera falsos positivos.

---

## Precedência documental

Em conflito entre estes comandos e o **PRD v2** ou o **Prompt-Mestre**:

1. **Comandos 1–3** prevalecem em UI, UX de captura e auditoria.
2. **PRD v2** prevalece em escopo de produto, fases e posicionamento.
3. **Prompt-Mestre** prevalece em stack, estrutura de pastas e bootstrap inicial.

Referência visual canônica: [`cockpit_agente_v3.html`](cockpit_agente_v3.html) (Cockpit + Agente).

---

## Documentos base (contexto)

- [`PRD_App_Produtividade_v2.md`](PRD_App_Produtividade_v2.md) — requisitos do produto
- [`Prompt_Mestre_Cursor_v2.md`](Prompt_Mestre_Cursor_v2.md) — bootstrap do projeto do zero
