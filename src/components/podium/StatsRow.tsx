import { cn } from "@/lib/utils";

export interface StatItem {
  label: string;
  value: string;
  meta?: string;
  tone?: "default" | "green" | "gold";
}

export function StatsRow({ items }: { items: StatItem[] }) {
  return (
    <div className="flex flex-col gap-6 md:flex-row md:gap-0">
      {items.map((item, i) => (
        <div
          key={item.label}
          className={cn(
            "md:flex-1 md:px-10",
            i > 0 && "border-t border-line pt-6 md:border-t-0 md:border-l md:pt-0",
            i === 0 && "md:pl-0"
          )}
        >
          <p className="text-[10px] uppercase tracking-[0.06em] text-mute">{item.label}</p>
          <p
            className={cn(
              "mt-1.5 font-extrabold text-[27px] leading-none tracking-[-0.025em] tabular-nums",
              item.tone === "green" && "text-green",
              item.tone === "gold" && "text-gold",
              !item.tone && "text-ink"
            )}
          >
            {item.value}
          </p>
          {item.meta && (
            <p className="mt-1 text-[10.5px] text-mute">{item.meta}</p>
          )}
        </div>
      ))}
    </div>
  );
}
