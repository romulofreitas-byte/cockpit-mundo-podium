import type { Habit, HabitLog } from "@/lib/types";
import { getDayAverageIntensity, getIntensity } from "@/lib/habits/intensity";

export const mockHabits: Habit[] = [
  {
    id: "h-corrida",
    nome: "Corrida",
    unidade: "km",
    meta_valor: 5,
    tipo_registro: "distancia_tempo",
    campos_extra: null,
    cor: "gold",
    ordem: 0,
    ativo: true,
  },
  {
    id: "h-musculacao",
    nome: "Musculação",
    unidade: "sessão",
    meta_valor: 1,
    tipo_registro: "simples",
    campos_extra: null,
    cor: "gold",
    ordem: 1,
    ativo: true,
  },
  {
    id: "h-leitura",
    nome: "Leitura",
    unidade: "páginas",
    meta_valor: 20,
    tipo_registro: "paginas_minutos",
    campos_extra: null,
    cor: "gold",
    ordem: 2,
    ativo: true,
  },
  {
    id: "h-meditacao",
    nome: "Meditação",
    unidade: "sessão",
    meta_valor: 1,
    tipo_registro: "simples",
    campos_extra: null,
    cor: "gold",
    ordem: 3,
    ativo: true,
  },
];

/** Deterministic PRNG so mock logs match between SSR and client hydration. */
function createSeededRandom(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function randomValor(habit: Habit, random: () => number): number {
  const r = random();
  if (r < 0.25) return 0;
  if (habit.meta_valor === 1) return 1;
  const fraction = 0.3 + random() * 0.9;
  return Math.round(habit.meta_valor * fraction * 10) / 10;
}

function generateLogs(): HabitLog[] {
  const logs: HabitLog[] = [];
  const today = new Date();
  const random = createSeededRandom(0x706f6469756d);

  for (let i = 89; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split("T")[0];

    mockHabits.forEach((habit) => {
      const weekend = date.getDay() === 0 || date.getDay() === 6;
      const skip = habit.nome === "Musculação" && weekend && random() < 0.35;
      const valor = skip ? 0 : randomValor(habit, random);

      logs.push({
        id: `${habit.id}-${dateStr}`,
        habit_id: habit.id,
        data: dateStr,
        valor,
      });
    });
  }

  return logs;
}

export const mockHabitLogs = generateLogs();
