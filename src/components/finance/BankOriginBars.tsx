export interface BankBarItem {
  name: string;
  value: number;
  percent: number;
  color: string;
  id: string;
}

export function BankOriginBars({
  items,
  activeId,
  onSelect,
}: {
  items: BankBarItem[];
  activeId?: string | null;
  onSelect?: (id: string | null) => void;
}) {
  const max = Math.max(...items.map((i) => i.value), 1);

  if (items.length === 0) {
    return (
      <p className="text-[13px] text-mute">Nenhuma saída atribuída a banco ainda.</p>
    );
  }

  return (
    <div className="space-y-5">
      {items.map((item) => {
        const active = activeId === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelect?.(active ? null : item.id)}
            className="group w-full text-left"
          >
            <div className="mb-2 flex items-baseline justify-between gap-4">
              <span className="flex items-center gap-2 text-[13px] text-ink">
                <span
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: item.color }}
                />
                {item.name}
                {active && (
                  <span className="text-[9px] font-extrabold uppercase tracking-wider text-gold">
                    filtro
                  </span>
                )}
              </span>
              <span className="shrink-0 text-[13px] tabular-nums text-mute">
                {item.percent}% ·{" "}
                {item.value.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "BRL",
                })}
              </span>
            </div>
            <div className="h-px w-full bg-line">
              <div
                className="h-px transition-all duration-700 ease-out"
                style={{
                  width: `${(item.value / max) * 100}%`,
                  backgroundColor: item.color,
                  opacity: active ? 1 : 0.75,
                }}
              />
            </div>
          </button>
        );
      })}
    </div>
  );
}
