"use client";

import { useState } from "react";
import { calculateStreak } from "@/lib/habits/streak";
import { isAtMeta } from "@/lib/habits/intensity";
import { useHabitsStore } from "@/lib/habits/habits-store";
import type { Habit, HabitLog } from "@/lib/types";

interface HobbyCardProps {
  habit: Habit;
  logs: HabitLog[];
  allHabits: Habit[];
  today: string;
}

export function HobbyCard({ habit, logs, allHabits, today }: HobbyCardProps) {
  const setLogValor = useHabitsStore((s) => s.setLogValor);
  const log = logs.find((l) => l.habit_id === habit.id && l.data === today);
  const atMeta = isAtMeta(habit, log);
  const streak = calculateStreak(allHabits, logs, habit.id);
  const [expanded, setExpanded] = useState(false);
  const [distancia, setDistancia] = useState("");
  const [tempo, setTempo] = useState("");

  const last7 = Array.from({ length: 7 }, (_, i) => {
    const d = new Date(today);
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toISOString().split("T")[0];
    const l = logs.find((x) => x.habit_id === habit.id && x.data === dateStr);
    return { date: dateStr, valor: l?.valor ?? 0, atMeta: isAtMeta(habit, l) };
  });

  function quickLog() {
    setLogValor(habit.id, today, atMeta ? 0 : habit.meta_valor);
  }

  function detailedLog() {
    if (habit.tipo_registro === "distancia_tempo") {
      const km = parseFloat(distancia) || habit.meta_valor;
      setLogValor(habit.id, today, km, {
        distancia_km: km,
        tempo_min: parseFloat(tempo) || null,
      });
    } else if (habit.tipo_registro === "paginas_minutos") {
      const pag = parseFloat(distancia) || habit.meta_valor;
      setLogValor(habit.id, today, pag, { paginas: pag });
    } else {
      setLogValor(habit.id, today, habit.meta_valor);
    }
    setExpanded(false);
  }

  return (
    <article className="border border-line px-5 py-6">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-[15px] font-extrabold text-ink">{habit.nome}</h3>
          <p className="mt-1 text-[12px] text-mute">
            Meta: {habit.meta_valor} {habit.unidade}
            {streak > 0 && (
              <span className="ml-2 text-gold">· {streak} dias</span>
            )}
          </p>
        </div>
        <button
          type="button"
          onClick={quickLog}
          className={`rounded-full border px-4 py-2 text-[12px] font-medium transition-colors ${
            atMeta
              ? "border-green text-green"
              : "border-gold text-gold hover:bg-gold/10"
          }`}
        >
          {atMeta ? "Feito hoje" : "Fiz hoje"}
        </button>
      </div>

      {habit.tipo_registro !== "simples" && (
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className="mt-3 text-[11px] text-mute hover:text-ink"
        >
          {expanded ? "Fechar detalhes" : "Detalhar registro"}
        </button>
      )}

      {expanded && (
        <div className="mt-4 flex flex-wrap gap-2">
          {habit.tipo_registro === "distancia_tempo" && (
            <>
              <input
                className="podium-field w-24"
                placeholder="km"
                value={distancia}
                onChange={(e) => setDistancia(e.target.value)}
              />
              <input
                className="podium-field w-24"
                placeholder="min"
                value={tempo}
                onChange={(e) => setTempo(e.target.value)}
              />
            </>
          )}
          {habit.tipo_registro === "paginas_minutos" && (
            <input
              className="podium-field w-24"
              placeholder="páginas"
              value={distancia}
              onChange={(e) => setDistancia(e.target.value)}
            />
          )}
          <button
            type="button"
            onClick={detailedLog}
            className="text-[12px] text-gold"
          >
            Salvar
          </button>
        </div>
      )}

      <div className="mt-4 flex gap-1">
        {last7.map((d) => (
          <div
            key={d.date}
            title={d.date}
            className={`h-6 flex-1 rounded-sm ${
              d.atMeta ? "bg-gold" : "bg-white/[0.06]"
            }`}
          />
        ))}
      </div>
    </article>
  );
}
