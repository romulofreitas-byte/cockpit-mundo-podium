"use client";

import { useEffect, useState } from "react";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { PodiumQuote } from "@/components/podium/PodiumQuote";
import { CurrencyInput } from "@/components/podium/CurrencyInput";
import { ExpandableList } from "@/components/podium/ExpandableList";
import {
  OnboardingProgress,
  OnboardingSkipButton,
} from "@/components/onboarding/OnboardingProgress";
import { OnboardingResult } from "@/components/onboarding/OnboardingResult";
import {
  GoalFormFields,
  emptyGoalDraft,
  type GoalDraft,
} from "@/components/onboarding/GoalFormFields";
import {
  DebtFormFields,
  emptyDebtDraft,
  type DebtDraft,
} from "@/components/onboarding/DebtFormFields";
import { BankSelectionGrid } from "@/components/onboarding/BankSelectionGrid";
import { GoldenHourBlock } from "@/components/onboarding/GoldenHourBlock";
import { useOnboardingStore } from "@/lib/onboarding/onboarding-store";
import { getQuestionCopy } from "@/lib/onboarding/onboarding-copy";
import { getGoalCategoryConfig } from "@/lib/goal-categories";
import {
  isGoalDraftSavable,
  persistGoalDraft,
} from "@/lib/onboarding/save-goal-draft";
import { hobbyTemplates } from "@/lib/mocks/hobbies";
import type { OnboardingBlock } from "@/lib/types";
import { cn } from "@/lib/utils";

type QualificacaoFlowProps = {
  initialEtapa?: number;
};

export function QualificacaoFlow({ initialEtapa }: QualificacaoFlowProps) {
  const {
    onboarding,
    setBlock,
    skipBlock,
    updateBlock1,
    updateBlock2,
    updateBlock3,
    updateBlock4,
    setSavedGoalId,
  } = useOnboardingStore();

  const [expandedGoalIndex, setExpandedGoalIndex] = useState<number | null>(0);
  const [expandedDebtIndex, setExpandedDebtIndex] = useState<number | null>(null);
  const [bankSearch, setBankSearch] = useState("");

  const block = onboarding.currentBlock;
  const copy = getQuestionCopy(block);

  useEffect(() => {
    if (initialEtapa && initialEtapa >= 1 && initialEtapa <= 5) {
      setBlock(initialEtapa as OnboardingBlock);
    }
  }, [initialEtapa, setBlock]);

  useEffect(() => {
    if (block === 2 && onboarding.block2.goals.length === 0) {
      updateBlock2({ goals: [emptyGoalDraft()] });
      setExpandedGoalIndex(0);
    }
  }, [block, onboarding.block2.goals.length, updateBlock2]);

  function nextBlock() {
    setBlock(Math.min(5, block + 1) as OnboardingBlock);
  }

  function updateGoal(index: number, draft: GoalDraft) {
    const goals = [...onboarding.block2.goals];
    goals[index] = draft;
    updateBlock2({ goals });

    if (isGoalDraftSavable(draft)) {
      const existingId = onboarding.savedGoalIds[index];
      const id = persistGoalDraft(draft, existingId);
      if (!existingId) setSavedGoalId(index, id);
    }
  }

  function addGoal() {
    const goals = [...onboarding.block2.goals, emptyGoalDraft()];
    updateBlock2({ goals });
    setExpandedGoalIndex(goals.length - 1);
  }

  function updateDebt(index: number, draft: DebtDraft) {
    const debts = [...onboarding.block3.debts];
    debts[index] = draft;
    updateBlock3({ debts });
  }

  function addDebt() {
    const debts = [...onboarding.block3.debts, emptyDebtDraft()];
    updateBlock3({ debts, hasDebts: true });
    setExpandedDebtIndex(debts.length - 1);
  }

  function toggleBank(codigo: string) {
    const ids = onboarding.block3.bankAccountIds;
    const selected = ids.includes(codigo);
    updateBlock3({
      bankAccountIds: selected ? ids.filter((c) => c !== codigo) : [...ids, codigo],
    });
  }

  const savedGoals = onboarding.block2.goals.filter((g) => g.titulo.trim());

  return (
    <div className="mx-auto max-w-5xl pb-10">
      <div className="grid gap-10 lg:grid-cols-[minmax(220px,280px)_1fr] lg:gap-14">
        <header className="lg:sticky lg:top-8 lg:self-start">
          <Eyebrow>Qualificação · mapeando a pista</Eyebrow>
          <h1 className="podium-greeting mt-3 text-ink">{copy.headline}</h1>
          <p className="mt-2 text-[13px] leading-relaxed text-mute">{copy.subtexto}</p>
          <div className="mt-6">
            <OnboardingProgress current={block} />
          </div>
        </header>

        <main className="min-w-0">
          {block === 1 && (
            <section className="space-y-6">
              <p className="text-[14px] text-ink">Como quer ser chamado na pista?</p>
              <input
                className="podium-field w-full"
                placeholder="Seu nome"
                value={onboarding.block1.nome}
                onChange={(e) => updateBlock1({ nome: e.target.value })}
              />
              <input
                className="podium-field w-full"
                placeholder="Apelido (opcional)"
                value={onboarding.block1.apelido}
                onChange={(e) => updateBlock1({ apelido: e.target.value })}
              />
              <input
                className="podium-field w-full"
                placeholder="Área de atuação / nicho"
                value={onboarding.block1.nicho}
                onChange={(e) => updateBlock1({ nicho: e.target.value })}
              />
              <label className="flex items-center gap-3 text-[13px] text-mute">
                <input
                  type="checkbox"
                  checked={onboarding.block1.ja_vendeu_cold_call}
                  onChange={(e) =>
                    updateBlock1({ ja_vendeu_cold_call: e.target.checked })
                  }
                  className="accent-gold"
                />
                Já vendeu ativamente (Cold Call) alguma vez
              </label>
              <div className="flex items-center justify-between pt-4">
                <OnboardingSkipButton onSkip={() => skipBlock(1)} />
                <PodiumCta onClick={nextBlock} disabled={!onboarding.block1.nome.trim()}>
                  Continuar
                </PodiumCta>
              </div>
            </section>
          )}

          {block === 2 && (
            <section className="space-y-6">
              <PodiumQuote
                text="Tinha desejos, não metas."
                attribution="— frase de um Piloto no Workshop Destrava Ligações"
                context="É o que esse exercício resolve: transformar desejo vago em meta com prazo e plano."
              />

              <ExpandableList
                items={onboarding.block2.goals}
                expandedIndex={expandedGoalIndex}
                onExpandedChange={setExpandedGoalIndex}
                onItemChange={updateGoal}
                renderSummary={(goal) =>
                  goal.titulo.trim() || getGoalCategoryConfig(goal.categoria).helpTitulo
                }
                getSummaryStatus={(goal) =>
                  goal.titulo.trim() ? getGoalCategoryConfig(goal.categoria).label : "Rascunho"
                }
                renderForm={(goal, _index, onChange) => (
                  <GoalFormFields draft={goal} onChange={onChange} />
                )}
                addLabel="Quero registrar outra meta"
                onAdd={addGoal}
              />

              <div className="flex items-center justify-between pt-4">
                <OnboardingSkipButton onSkip={() => skipBlock(2)} />
                <PodiumCta onClick={nextBlock} disabled={savedGoals.length === 0}>
                  Continuar
                </PodiumCta>
              </div>
            </section>
          )}

          {block === 3 && (
            <section className="space-y-8">
              <PodiumQuote
                text="Encara o número — ele não cresce se você não olhar."
                attribution="— princípio Pódium sobre finanças pessoais"
                context="Mapear contas, custo de vida e dívidas é o primeiro passo pra retomar o controle."
              />

              <div className="space-y-4">
                <p className="text-[13px] font-semibold text-ink">
                  {getQuestionCopy(3, "b3-bancos").headline}
                </p>
                <BankSelectionGrid
                  selectedIds={onboarding.block3.bankAccountIds}
                  onToggle={toggleBank}
                  search={bankSearch}
                  onSearchChange={setBankSearch}
                />
              </div>

              <div className="space-y-2 border-t border-line pt-6">
                <p className="text-[13px] font-semibold text-ink">
                  {getQuestionCopy(3, "b3-financas").headline}
                </p>
                <CurrencyInput
                  label="Custo de vida mensal aproximado"
                  value={onboarding.block3.custoVidaMensal}
                  onChange={(custoVidaMensal) => updateBlock3({ custoVidaMensal })}
                  stepSize={500}
                  allowZero
                />
              </div>

              <div className="space-y-4 border-t border-line pt-6">
                <p className="text-[13px] font-semibold text-ink">
                  {getQuestionCopy(3, "b3-dividas").headline}
                </p>
                <label className="flex items-center gap-3 text-[13px] text-mute">
                  <input
                    type="checkbox"
                    checked={onboarding.block3.hasDebts}
                    onChange={(e) => {
                      const hasDebts = e.target.checked;
                      updateBlock3({
                        hasDebts,
                        debts:
                          hasDebts && onboarding.block3.debts.length === 0
                            ? [emptyDebtDraft()]
                            : onboarding.block3.debts,
                      });
                      if (hasDebts && onboarding.block3.debts.length === 0) {
                        setExpandedDebtIndex(0);
                      }
                    }}
                    className="accent-gold"
                  />
                  Tenho dívidas para mapear
                </label>

                {onboarding.block3.hasDebts && (
                  <ExpandableList
                    items={onboarding.block3.debts}
                    expandedIndex={expandedDebtIndex}
                    onExpandedChange={setExpandedDebtIndex}
                    onItemChange={updateDebt}
                    renderSummary={(debt) => debt.credor_nome.trim() || "Nova dívida"}
                    getSummaryStatus={(debt) =>
                      debt.credor_nome.trim() ? debt.tipo : "Rascunho"
                    }
                    renderForm={(debt, _index, onChange) => (
                      <DebtFormFields draft={debt} onChange={onChange} />
                    )}
                    addLabel="+ Adicionar outra dívida"
                    onAdd={addDebt}
                  />
                )}
              </div>

              <GoldenHourBlock
                horario={onboarding.block3.horario_ouro}
                onChange={(horario, inicio, fim) =>
                  updateBlock3({
                    horario_ouro: horario,
                    horario_ouro_inicio: inicio,
                    horario_ouro_fim: fim,
                  })
                }
              />

              <div className="flex items-center justify-between pt-4">
                <OnboardingSkipButton onSkip={() => skipBlock(3)} />
                <PodiumCta onClick={nextBlock}>Continuar</PodiumCta>
              </div>
            </section>
          )}

          {block === 4 && (
            <section className="space-y-8">
              <div>
                <p className="text-[14px] text-ink">
                  Quais hobbies e esportes entram na sua rotina?
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {hobbyTemplates.map((h) => {
                    const selected = onboarding.block4.hobbyIds.includes(h.id);
                    return (
                      <button
                        key={h.id}
                        type="button"
                        onClick={() => {
                          const ids = selected
                            ? onboarding.block4.hobbyIds.filter((id) => id !== h.id)
                            : [...onboarding.block4.hobbyIds, h.id];
                          updateBlock4({ hobbyIds: ids });
                        }}
                        className={cn(
                          "rounded-full border px-3 py-1.5 text-[11px] transition-colors",
                          selected
                            ? "border-gold text-gold"
                            : "border-line text-mute hover:border-gold/30"
                        )}
                      >
                        {h.nome}
                      </button>
                    );
                  })}
                </div>
              </div>

              <label className="flex items-center gap-3 text-[13px] text-mute">
                <input
                  type="checkbox"
                  checked={onboarding.block4.google_agenda_ativo}
                  onChange={(e) =>
                    updateBlock4({ google_agenda_ativo: e.target.checked })
                  }
                  className="accent-gold"
                />
                Quero vincular ao Google Agenda
              </label>

              <div className="flex items-center justify-between pt-4">
                <OnboardingSkipButton onSkip={() => skipBlock(4)} />
                <PodiumCta onClick={nextBlock}>Ver resumo</PodiumCta>
              </div>
            </section>
          )}

          {block === 5 && <OnboardingResult onboarding={onboarding} />}
        </main>
      </div>
    </div>
  );
}
