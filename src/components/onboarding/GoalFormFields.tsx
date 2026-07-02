"use client";

import type { OnboardingGoalDraft } from "@/lib/types";
import { cn } from "@/lib/utils";
import { CurrencyInput } from "@/components/podium/CurrencyInput";
import {
  getGoalCategoryConfig,
  goalCategoryList,
} from "@/lib/goal-categories";

export type GoalDraft = OnboardingGoalDraft;

export const emptyGoalDraft = (): GoalDraft => ({
  categoria: "financeira",
  titulo: "",
  detalhe_especifico: "",
  motivo: "",
  prazo: "",
  valor_alvo: 0,
  frase_afirmacao: "Eu sou responsável pelo meu sucesso e pelas minhas ações.",
  imagem_capa_url: null,
});

type GoalFormFieldsProps = {
  draft: GoalDraft;
  onChange: (draft: GoalDraft) => void;
};

export function GoalFormFields({ draft, onChange }: GoalFormFieldsProps) {
  const config = getGoalCategoryConfig(draft.categoria);
  const hasExamples =
    config.exemploTitulo || config.exemploDetalhe || config.exemploMotivo;

  function patch(partial: Partial<GoalDraft>) {
    onChange({ ...draft, ...partial });
  }

  return (
    <div className="space-y-5">
      <div>
        <p className="mb-2 text-[12px] text-mute">Categoria</p>
        <div className="flex flex-wrap gap-2">
          {goalCategoryList.map((cat) => {
            const selected = draft.categoria === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => patch({ categoria: cat.id })}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-[11px] transition-colors",
                  selected
                    ? "border-gold text-gold"
                    : "border-line text-mute hover:border-gold/30"
                )}
                style={selected ? { backgroundColor: cat.corTint } : undefined}
              >
                <span className="mr-1" aria-hidden>
                  {cat.icone}
                </span>
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div className="space-y-1.5">
        <label className="block text-[13px] text-ink">Título da meta</label>
        <p className="text-[11px] text-mute">{config.helpTitulo}</p>
        <input
          className="podium-field w-full"
          placeholder={config.exemploTitulo || config.helpTitulo}
          value={draft.titulo}
          onChange={(e) => patch({ titulo: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-[13px] text-ink">Detalhe específico</label>
        <p className="text-[11px] text-mute">{config.helpDetalhe}</p>
        <input
          className="podium-field w-full"
          placeholder={config.exemploDetalhe || config.helpDetalhe}
          value={draft.detalhe_especifico}
          onChange={(e) => patch({ detalhe_especifico: e.target.value })}
        />
      </div>

      <div className="space-y-1.5">
        <label className="block text-[13px] text-ink">Motivo</label>
        <p className="text-[11px] text-mute">{config.helpMotivo}</p>
        <input
          className="podium-field w-full"
          placeholder={config.exemploMotivo || config.helpMotivo}
          value={draft.motivo}
          onChange={(e) => patch({ motivo: e.target.value })}
        />
      </div>

      {hasExamples && (
        <div className="rounded-lg border border-line bg-white/[0.02] px-4 py-3 text-[11px] text-mute">
          <p className="mb-1 text-[10px] uppercase tracking-wider text-mute-2">
            Exemplo · {config.label}
          </p>
          {config.exemploTitulo && <p className="font-medium text-ink">{config.exemploTitulo}</p>}
          {config.exemploDetalhe && <p className="mt-0.5">{config.exemploDetalhe}</p>}
          {config.exemploMotivo && <p className="mt-1 italic">{config.exemploMotivo}</p>}
        </div>
      )}

      <div className="space-y-1.5">
        <label className="flex items-center gap-2 text-[13px] text-ink">
          <span aria-hidden>🏁</span>
          {config.labelData}
        </label>
        <p className="text-[11px] text-mute">{config.helpData}</p>
        <input
          type="date"
          className="podium-field w-full"
          value={draft.prazo}
          onChange={(e) => patch({ prazo: e.target.value })}
        />
      </div>

      {!config.hideValorAlvo && (
        <CurrencyInput
          label={config.labelValor}
          helpText={config.helpValor}
          value={draft.valor_alvo}
          onChange={(valor_alvo) => patch({ valor_alvo })}
          stepSize={draft.categoria === "financeira" || draft.categoria === "carreira" ? 500 : 50}
          allowZero
        />
      )}
    </div>
  );
}
