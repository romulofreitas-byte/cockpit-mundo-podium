"use client";

import Link from "next/link";
import { Eyebrow } from "@/components/podium/Eyebrow";
import { FeedRow } from "@/components/podium/FeedRow";
import { useTodayTasks } from "@/lib/tasks/tasks-store";
import { buildGoogleCalendarUrl } from "@/lib/calendar/google-calendar-url";
import { priorityLabel } from "@/lib/utils/format";

export default function RotinaPage() {
  const today = new Date().toISOString().split("T")[0];
  const tasks = useTodayTasks();
  const events: { id: string; titulo: string; data_hora: string; descricao: string; local?: string }[] = [];

  return (
    <div className="space-y-14">
      <header>
        <Eyebrow>Rotina · hoje</Eyebrow>
        <h1 className="podium-greeting mt-3 text-ink">Seu dia na pista.</h1>
        <p className="mt-2 text-[13px] text-mute">
          Tarefas do app + eventos exportados pro Google Agenda.
        </p>
      </header>

      <section>
        <Eyebrow className="mb-4">Tarefas do dia</Eyebrow>
        {tasks.length === 0 ? (
          <p className="text-[13px] text-mute">
            Nenhuma tarefa hoje.{" "}
            <Link href="/tarefas" className="text-gold">
              Criar tarefa
            </Link>
          </p>
        ) : (
          <div>
            {tasks.map((task) => (
              <div key={task.id}>
                <FeedRow
                  title={task.titulo}
                  meta={priorityLabel(task.prioridade)}
                  priorityBar={task.concluida ? "done" : "medium"}
                />
                {!task.concluida && (
                  <a
                    href={buildGoogleCalendarUrl({
                      titulo: task.titulo,
                      data: task.data,
                    })}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mb-3 ml-1 inline-block text-[10px] text-mute hover:text-gold"
                  >
                    Adicionar ao Google Agenda
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </section>

      <section>
        <Eyebrow className="mb-4">Eventos</Eyebrow>
        {events.length === 0 ? (
          <p className="text-[13px] text-mute">Nenhum evento agendado.</p>
        ) : (
          <div>
            {events.map((ev) => (
              <FeedRow
                key={ev.id}
                title={ev.titulo}
                meta={new Date(ev.data_hora).toLocaleTimeString("pt-BR", {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
