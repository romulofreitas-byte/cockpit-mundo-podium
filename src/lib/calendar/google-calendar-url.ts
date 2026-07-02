export function buildGoogleCalendarUrl(params: {
  titulo: string;
  descricao?: string;
  data: string;
  hora?: string;
  duracaoMinutos?: number;
}): string {
  const { titulo, descricao = "", data, hora = "09:00", duracaoMinutos = 60 } = params;
  const [h, m] = hora.split(":").map(Number);
  const start = new Date(`${data}T${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:00`);
  const end = new Date(start.getTime() + duracaoMinutos * 60000);

  const fmt = (d: Date) =>
    d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const qs = new URLSearchParams({
    action: "TEMPLATE",
    text: titulo,
    details: descricao,
    dates: `${fmt(start)}/${fmt(end)}`,
  });

  return `https://calendar.google.com/calendar/render?${qs.toString()}`;
}
