"use client";

import { useState } from "react";
import Link from "next/link";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { FeedRow } from "@/components/podium/FeedRow";
import { PodiumCta } from "@/components/podium/PodiumCta";
import { useTasksStore } from "@/lib/tasks/tasks-store";
import { buildGoogleCalendarUrl } from "@/lib/calendar/google-calendar-url";
import { priorityLabel } from "@/lib/utils/format";

export default function TarefasPage() {
  const tasks = useTasksStore((s) => s.tasks);
  const toggleTask = useTasksStore((s) => s.toggleTask);
  const addTask = useTasksStore((s) => s.addTask);
  const [newTitle, setNewTitle] = useState("");

  const pendentes = tasks.filter((t) => !t.concluida);
  const concluidas = tasks.filter((t) => t.concluida);

  function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    addTask({ titulo: newTitle.trim() });
    setNewTitle("");
  }

  return (
    <div className="space-y-14">
      <header>
        <Eyebrow>Tarefas · hoje</Eyebrow>
        <h1 className="podium-greeting mt-3 text-ink">O que precisa sair da pista.</h1>
      </header>

      <form onSubmit={handleAdd} className="flex gap-2">
        <input
          className="podium-field flex-1"
          placeholder="Nova tarefa…"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
        />
        <button
          type="submit"
          disabled={!newTitle.trim()}
          className="shrink-0 rounded-[10px] px-4 text-[12px] font-extrabold text-[#231800] disabled:opacity-40"
          style={{
            background: "linear-gradient(180deg, #ffce4d, var(--gold-deep))",
          }}
        >
          Adicionar
        </button>
      </form>

      <Link
        href="/vendas"
        className="flex items-center justify-between border border-line px-5 py-4 transition-colors hover:border-gold"
      >
        <div>
          <p className="text-[13px] font-extrabold text-ink">Cold Call</p>
          <p className="text-[11px] text-mute">Cockpit de Vendas — prospecção ativa</p>
        </div>
        <span className="text-gold">→</span>
      </Link>

      <section>
        <Eyebrow className="mb-2">Pendentes ({pendentes.length})</Eyebrow>
        <div>
          {pendentes.map((task) => (
            <div key={task.id}>
              <FeedRow
                title={task.titulo}
                meta={priorityLabel(task.prioridade)}
                priorityBar={
                  task.prioridade === 1
                    ? "high"
                    : task.prioridade === 2
                      ? "medium"
                      : "low"
                }
                onClick={() => toggleTask(task.id)}
              />
              <a
                href={buildGoogleCalendarUrl({
                  titulo: task.titulo,
                  data: task.data,
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="mb-2 ml-1 inline-block text-[10px] text-mute hover:text-gold"
              >
                + Google Agenda
              </a>
            </div>
          ))}
          {pendentes.length === 0 && (
            <p className="border-t border-line py-8 text-[13px] text-green">
              Pista limpa. Próximo movimento?
            </p>
          )}
        </div>
      </section>

      {concluidas.length > 0 && (
        <section>
          <Eyebrow className="mb-2">Concluídas ({concluidas.length})</Eyebrow>
          <div>
            {concluidas.map((task) => (
              <FeedRow
                key={task.id}
                title={task.titulo}
                priorityBar="done"
                onClick={() => toggleTask(task.id)}
                className="opacity-50"
              />
            ))}
          </div>
        </section>
      )}

      <PodiumCta href="/rotina">Ver rotina do dia</PodiumCta>
    </div>
  );
}
