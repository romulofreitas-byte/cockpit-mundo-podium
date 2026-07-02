"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { toast } from "sonner";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { useGoalsStore } from "@/lib/goals/goals-store";
import { useGoals } from "@/lib/goals/goals-store";
import { fileToDataUrl } from "@/lib/utils/image";

export default function MoodboardPage() {
  const goals = useGoals();
  const items = useGoalsStore((s) => s.moodboardItems);
  const addMoodboardItem = useGoalsStore((s) => s.addMoodboardItem);
  const updateMoodboardItem = useGoalsStore((s) => s.updateMoodboardItem);
  const removeMoodboardItem = useGoalsStore((s) => s.removeMoodboardItem);
  const [dragId, setDragId] = useState<string | null>(null);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const uploadRef = useRef<HTMLInputElement>(null);
  const replaceRef = useRef<HTMLInputElement>(null);

  const selected = items.find((i) => i.id === selectedId);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await fileToDataUrl(file);
      addMoodboardItem({
        goal_id: null,
        imagem_url: url,
        posicao_x: 20 + items.length * 30,
        posicao_y: 20 + items.length * 20,
        largura: 180,
      });
      toast.success("Imagem adicionada");
    } catch {
      toast.error("Não foi possível carregar a imagem");
    }
    e.target.value = "";
  }

  async function handleReplace(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !selectedId) return;
    try {
      const url = await fileToDataUrl(file);
      updateMoodboardItem(selectedId, { imagem_url: url });
      toast.success("Imagem substituída");
    } catch {
      toast.error("Não foi possível substituir a imagem");
    }
    e.target.value = "";
  }

  return (
    <div className="space-y-10">
      <header>
        <Link href="/metas" className="text-[11px] text-gold">
          ← Metas
        </Link>
        <Eyebrow className="mt-4">Moodboard dos Sonhos</Eyebrow>
        <h1 className="podium-greeting mt-3 text-ink">Seu mural privado.</h1>
        <p className="mt-2 text-[13px] text-mute">
          Inspiração visual — só você vê. Arraste, vincule à meta, exclua ou substitua.
        </p>
      </header>

      <div className="flex flex-wrap items-center gap-4">
        <label className="inline-block cursor-pointer text-[12px] text-gold">
          + Adicionar imagem
          <input
            ref={uploadRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleUpload}
          />
        </label>
        {selected && (
          <>
            <button
              type="button"
              onClick={() => replaceRef.current?.click()}
              className="text-[12px] text-mute hover:text-gold"
            >
              Substituir selecionada
            </button>
            <input
              ref={replaceRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleReplace}
            />
            <button
              type="button"
              onClick={() => {
                removeMoodboardItem(selected.id);
                setSelectedId(null);
                toast.success("Imagem removida");
              }}
              className="text-[12px] text-mute hover:text-red"
            >
              Excluir selecionada
            </button>
          </>
        )}
      </div>

      {selected && (
        <div className="flex flex-wrap items-center gap-3 border border-line p-4">
          <p className="text-[11px] text-mute-2">Vincular à meta:</p>
          <select
            className="podium-field min-w-[200px]"
            value={selected.goal_id ?? ""}
            onChange={(e) => {
              const goalId = e.target.value || null;
              updateMoodboardItem(selected.id, { goal_id: goalId });
              if (goalId) {
                const goal = goals.find((g) => g.id === goalId);
                if (goal) {
                  useGoalsStore.getState().updateGoal(goalId, {
                    imagem_capa_url: selected.imagem_url,
                  });
                }
              }
              toast.success(goalId ? "Vinculada à meta" : "Vínculo removido");
            }}
          >
            <option value="">Nenhuma meta</option>
            {goals.map((g) => (
              <option key={g.id} value={g.id}>
                {g.titulo}
              </option>
            ))}
          </select>
        </div>
      )}

      <div
        className="relative min-h-[400px] border border-line bg-white/[0.01]"
        onMouseMove={(e) => {
          if (!dragId) return;
          const rect = e.currentTarget.getBoundingClientRect();
          updateMoodboardItem(dragId, {
            posicao_x: e.clientX - rect.left - 90,
            posicao_y: e.clientY - rect.top - 60,
          });
        }}
        onMouseUp={() => setDragId(null)}
        onMouseLeave={() => setDragId(null)}
        onClick={() => setSelectedId(null)}
      >
        {items.length === 0 && (
          <p className="absolute inset-0 flex items-center justify-center text-[13px] text-mute">
            Nenhuma imagem ainda — sobe a primeira.
          </p>
        )}
        {items.map((item) => (
          <div
            key={item.id}
            className={`absolute cursor-move overflow-hidden rounded-lg shadow-lg ring-2 transition-shadow ${
              selectedId === item.id ? "ring-gold" : "ring-transparent"
            }`}
            style={{
              left: item.posicao_x,
              top: item.posicao_y,
              width: item.largura,
            }}
            onMouseDown={(e) => {
              e.stopPropagation();
              setDragId(item.id);
              setSelectedId(item.id);
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={item.imagem_url}
              alt={item.texto_legenda ?? "Moodboard"}
              className="h-auto w-full object-cover"
              draggable={false}
            />
            {item.goal_id && (
              <p className="bg-navy/80 px-2 py-1 text-[10px] text-gold">
                {goals.find((g) => g.id === item.goal_id)?.titulo}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
