"use client";

import { useState } from "react";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { useTransactionsStore, useBankAccounts } from "@/lib/finance/transactions-store";
import { mockBacenBancos } from "@/lib/mocks/bacen";
import { formatCurrency } from "@/lib/utils/format";

export function FinanceAccountsSection() {
  const banks = useBankAccounts();
  const creditCards = useTransactionsStore((s) => s.creditCards);
  const addBankAccount = useTransactionsStore((s) => s.addBankAccount);
  const addCreditCard = useTransactionsStore((s) => s.addCreditCard);
  const [showBankForm, setShowBankForm] = useState(false);
  const [showCardForm, setShowCardForm] = useState(false);
  const [bacenCodigo, setBacenCodigo] = useState(mockBacenBancos[0].codigo);
  const [cardDraft, setCardDraft] = useState({
    apelido: "",
    limite: 5000,
    dia_fechamento: 1,
    dia_vencimento: 10,
    cor: "#F4B71E",
    bank_account_id: "",
  });

  return (
    <section className="space-y-8 border-t border-line pt-10">
      <div>
        <Eyebrow>Contas · catálogo Bacen</Eyebrow>
        <ul className="mt-4 space-y-2">
          {banks.map((b) => (
            <li key={b.id} className="text-[13px] text-ink">
              {b.nome}{" "}
              <span className="text-mute">
                · {b.instituicao_codigo ? mockBacenBancos.find((x) => x.codigo === b.instituicao_codigo)?.nome ?? b.instituicao : b.instituicao}
              </span>
            </li>
          ))}
        </ul>
        {showBankForm ? (
          <div className="mt-4 flex flex-wrap gap-2">
            <select
              className="podium-field"
              value={bacenCodigo}
              onChange={(e) => setBacenCodigo(e.target.value)}
            >
              {mockBacenBancos.map((b) => (
                <option key={b.codigo} value={b.codigo}>
                  {b.nome}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                const banco = mockBacenBancos.find((b) => b.codigo === bacenCodigo);
                if (!banco) return;
                addBankAccount({
                  nome: banco.nome.split(" ")[0],
                  instituicao: banco.nome,
                  instituicao_codigo: banco.codigo,
                  tipo: "corrente",
                  cor: "#F4B71E",
                  ativo: true,
                });
                setShowBankForm(false);
              }}
              className="text-[12px] text-gold"
            >
              Adicionar
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowBankForm(true)}
            className="mt-3 text-[12px] text-gold"
          >
            + Nova conta
          </button>
        )}
      </div>

      <div>
        <Eyebrow>Cartões de crédito</Eyebrow>
        <ul className="mt-4 space-y-3">
          {creditCards.map((c) => (
            <li key={c.id} className="border border-line px-4 py-3 text-[13px]">
              <span className="font-extrabold text-ink">{c.apelido}</span>
              <span className="text-mute">
                {" "}
                · limite {formatCurrency(c.limite)} · fecha dia {c.dia_fechamento}
              </span>
            </li>
          ))}
        </ul>
        {showCardForm ? (
          <div className="mt-4 space-y-2">
            <input
              className="podium-field w-full"
              placeholder="Apelido do cartão"
              value={cardDraft.apelido}
              onChange={(e) =>
                setCardDraft((d) => ({ ...d, apelido: e.target.value }))
              }
            />
            <select
              className="podium-field w-full"
              value={cardDraft.bank_account_id}
              onChange={(e) =>
                setCardDraft((d) => ({ ...d, bank_account_id: e.target.value }))
              }
            >
              <option value="">Conta vinculada</option>
              {banks.map((b) => (
                <option key={b.id} value={b.id}>
                  {b.nome}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => {
                if (!cardDraft.apelido.trim()) return;
                addCreditCard({
                  ...cardDraft,
                  bank_account_id: cardDraft.bank_account_id || banks[0]?.id || "",
                });
                setShowCardForm(false);
              }}
              className="text-[12px] text-gold"
            >
              Salvar cartão
            </button>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setShowCardForm(true)}
            className="mt-3 text-[12px] text-gold"
          >
            + Novo cartão
          </button>
        )}
      </div>
    </section>
  );
}
