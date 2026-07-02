"use client";

import { useState, useRef, useEffect, useMemo } from "react";
import { toast } from "sonner";
import { AgentOrb } from "@/components/podium/AgentOrb";
import {
  formatImportSummaryForAgent,
} from "@/lib/mocks/agente-respostas";
import { getMockAgentResponseV2 } from "@/lib/mocks/agente-respostas-v2";
import { useTransactionsStore } from "@/lib/finance/transactions-store";
import type { ChatMessage } from "@/lib/types";
import { cn } from "@/lib/utils";

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome",
    role: "assistant",
    content:
      "Piloto, sua pista tá no ar. Quer registrar um gasto, marcar treino ou criar uma meta?",
    created_at: new Date().toISOString(),
  },
];

const SUGGESTIONS = [
  { label: "Gastei R$ 50 no almoço", text: "gastei 50 no almoço" },
  { label: "Marcar treino", text: "treinei hoje" },
  { label: "Como estou?", text: "como estou" },
];

function highlightKeywords(text: string) {
  const parts = text.split(/(R\$\s?[\d.,]+|\d+%)/g);
  return parts.map((part, i) =>
    /R\$\s?[\d.,]+|\d+%/.test(part) ? (
      <strong key={i} className="font-extrabold text-gold">
        {part}
      </strong>
    ) : (
      part
    )
  );
}

export default function AgentePage() {
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const registerFromAgent = useTransactionsStore((s) => s.registerFromAgent);
  const getUnconfirmedCount = useTransactionsStore((s) => s.getUnconfirmedCount);
  const lastImportSummary = useTransactionsStore((s) => s.lastImportSummary);

  const agentContext = useMemo(
    () => ({
      unconfirmedCount: getUnconfirmedCount(),
      lastImportSummary: lastImportSummary
        ? formatImportSummaryForAgent(lastImportSummary)
        : undefined,
    }),
    [getUnconfirmedCount, lastImportSummary]
  );

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  async function handleSend(text?: string) {
    const content = (text ?? input).trim();
    if (!content || loading) return;

    const userMessage: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      content,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setLoading(true);

    await new Promise((r) => setTimeout(r, 600 + Math.random() * 400));

    const response = getMockAgentResponseV2(content, agentContext);

    if (response.transaction) {
      registerFromAgent({
        ...response.transaction,
        data: new Date().toISOString().split("T")[0],
      });
    }
    const assistantMessage: ChatMessage = {
      id: `assistant-${Date.now()}`,
      role: "assistant",
      content: response.content,
      created_at: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, assistantMessage]);
    setLoading(false);

    if (response.toast && !response.transaction) {
      toast.success(response.toast);
    }
  }

  return (
    <div className="mx-auto flex min-h-[calc(100vh-8rem)] max-w-[660px] flex-col lg:min-h-[calc(100vh-6rem)]">
      <header className="mb-10 flex items-center gap-3">
        <AgentOrb />
        <span className="text-[13px] font-extrabold text-ink">Agente Pódium</span>
        <span className="ml-auto flex items-center gap-1.5 text-[11px] text-mute">
          <span
            className="h-1.5 w-1.5 rounded-full bg-green"
            style={{ boxShadow: "0 0 10px rgba(47,208,138,0.6)" }}
          />
          no ar
        </span>
      </header>

      <div className="flex-1 space-y-8 overflow-y-auto pb-6">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={cn(
              msg.role === "user" ? "ml-auto max-w-[48ch] text-right" : "max-w-[52ch]"
            )}
          >
            <p
              className={cn(
                "whitespace-pre-wrap leading-relaxed",
                msg.role === "user"
                  ? "text-[13px] text-mute"
                  : "text-[13.5px] text-ink"
              )}
            >
              {msg.role === "assistant"
                ? highlightKeywords(msg.content)
                : msg.content}
            </p>
          </div>
        ))}
        {loading && (
          <p className="text-[13px] text-mute">...</p>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="flex flex-wrap gap-2 pb-4">
        {SUGGESTIONS.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => handleSend(s.text)}
            className="rounded-full border border-line px-3.5 py-2 text-[11.5px] text-mute transition-colors hover:border-gold hover:text-ink"
          >
            {s.label}
          </button>
        ))}
      </div>

      <div
        className="sticky bottom-0 pt-12"
        style={{
          background: "linear-gradient(180deg, transparent, var(--navy) 35%)",
        }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex gap-2.5"
        >
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Fala comigo, Piloto…"
            className="podium-field flex-1"
            aria-label="Mensagem para o Agente"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[10px] text-sm font-extrabold text-[#231800] disabled:opacity-40"
            style={{
              background: "linear-gradient(180deg, #ffce4d, var(--gold-deep))",
            }}
            aria-label="Enviar"
          >
            →
          </button>
        </form>
      </div>
    </div>
  );
}
