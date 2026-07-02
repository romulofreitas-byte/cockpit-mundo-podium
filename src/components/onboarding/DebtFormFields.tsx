"use client";

import type { DebtTipo } from "@/lib/types";
import { CurrencyInput } from "@/components/podium/CurrencyInput";

export type DebtDraft = {
  tipo: DebtTipo;
  credor_nome: string;
  valor_total: number;
  numero_parcelas: number;
  valor_parcela: number;
  data_inicio: string;
  meta_quitacao: string;
};

export const emptyDebtDraft = (): DebtDraft => ({
  tipo: "bancaria",
  credor_nome: "",
  valor_total: 0,
  numero_parcelas: 12,
  valor_parcela: 0,
  data_inicio: new Date().toISOString().split("T")[0],
  meta_quitacao: "",
});

type DebtFormFieldsProps = {
  draft: DebtDraft;
  onChange: (draft: DebtDraft) => void;
};

export function DebtFormFields({ draft, onChange }: DebtFormFieldsProps) {
  function patch(partial: Partial<DebtDraft>) {
    onChange({ ...draft, ...partial });
  }

  return (
    <div className="space-y-4">
      <select
        className="podium-field w-full"
        value={draft.tipo}
        onChange={(e) => patch({ tipo: e.target.value as DebtTipo })}
      >
        <option value="bancaria">Bancária</option>
        <option value="cartao">Cartão</option>
        <option value="pessoal">Pessoal</option>
      </select>
      <input
        className="podium-field w-full"
        placeholder="Credor"
        value={draft.credor_nome}
        onChange={(e) => patch({ credor_nome: e.target.value })}
      />
      <CurrencyInput
        label="Valor total da dívida"
        value={draft.valor_total}
        onChange={(valor_total) => patch({ valor_total })}
        stepSize={500}
        allowZero
      />
      <div className="grid gap-3 md:grid-cols-2">
        <input
          type="number"
          className="podium-field w-full"
          placeholder="Nº parcelas"
          value={draft.numero_parcelas}
          onChange={(e) =>
            patch({ numero_parcelas: parseInt(e.target.value, 10) || 0 })
          }
        />
        <CurrencyInput
          value={draft.valor_parcela}
          onChange={(valor_parcela) => patch({ valor_parcela })}
          stepSize={50}
          allowZero
          placeholder="Valor da parcela"
        />
      </div>
      <div>
        <label className="mb-1 block text-[10px] uppercase tracking-[0.2em] text-mute-2">
          Meta de quitação
        </label>
        <input
          type="date"
          className="podium-field w-full"
          value={draft.meta_quitacao}
          onChange={(e) => patch({ meta_quitacao: e.target.value })}
        />
      </div>
    </div>
  );
}
