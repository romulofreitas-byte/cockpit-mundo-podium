export interface CategoryBarItem {
  name: string;
  value: number;
  percent: number;
}

export function CategoryBars({ items }: { items: CategoryBarItem[] }) {
  const max = Math.max(...items.map((i) => i.value), 1);

  return (
    <div className="space-y-5">
      {items.map((item) => (
        <div key={item.name}>
          <div className="mb-2 flex items-baseline justify-between gap-4">
            <span className="text-[13px] text-ink">{item.name}</span>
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
              className="h-px bg-gold/80 transition-all duration-700 ease-out"
              style={{ width: `${(item.value / max) * 100}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
