"use client";

import { cn } from "@/lib/utils";
import { quickAccessBanks, searchBacenBancos, getBacenNome } from "@/lib/mocks/bacen";

const bankColors: Record<string, string> = {
  "260": "#820AD1",
  "341": "#EC7000",
  "237": "#CC092F",
  "033": "#EC0000",
  "001": "#FFCC29",
  "104": "#005CA9",
  "077": "#FF7A00",
  "336": "#242424",
  "208": "#001E62",
  "102": "#000000",
  "380": "#21C25E",
  "999": "#003087",
  "323": "#009EE3",
  "461": "#0055FF",
  "364": "#FF6B00",
  "735": "#00D4AA",
};

type BankSelectionGridProps = {
  selectedIds: string[];
  onToggle: (codigo: string) => void;
  search: string;
  onSearchChange: (value: string) => void;
};

function BankTile({
  codigo,
  label,
  selected,
  onToggle,
}: {
  codigo: string;
  label: string;
  selected: boolean;
  onToggle: () => void;
}) {
  const color = bankColors[codigo] ?? "#586A8C";
  const initial = label.slice(0, 1).toUpperCase();

  return (
    <button
      type="button"
      onClick={onToggle}
      className={cn(
        "flex flex-col items-center gap-2 rounded-xl border p-3 transition-all",
        selected
          ? "border-gold bg-gold/10 shadow-[0_0_0_1px_rgba(244,183,30,0.25)]"
          : "border-line hover:border-gold/30"
      )}
    >
      <span
        className="flex h-10 w-10 items-center justify-center rounded-full text-[14px] font-bold text-white"
        style={{ backgroundColor: color }}
      >
        {initial}
      </span>
      <span className="text-center text-[10px] leading-tight text-ink">{label}</span>
    </button>
  );
}

export function BankSelectionGrid({
  selectedIds,
  onToggle,
  search,
  onSearchChange,
}: BankSelectionGridProps) {
  const searchResults = searchBacenBancos(search).filter(
    (b) => !quickAccessBanks.some((q) => q.codigo === b.codigo && q.label !== "Next")
  );

  return (
    <div className="space-y-4">
      <p className="text-[12px] leading-relaxed text-mute">
        Isso é só pra personalizar sua experiência no app — a gente não acessa saldo nem senha
        de banco nenhum.
      </p>

      <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-5">
        {quickAccessBanks
          .filter((b, i, arr) => arr.findIndex((x) => x.codigo === b.codigo && x.label === b.label) === i)
          .map((bank) => (
            <BankTile
              key={`${bank.codigo}-${bank.label}`}
              codigo={bank.codigo}
              label={bank.label}
              selected={selectedIds.includes(bank.codigo)}
              onToggle={() => onToggle(bank.codigo)}
            />
          ))}
      </div>

      <input
        className="podium-field w-full"
        placeholder="Buscar no catálogo Bacen…"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {search.trim() && (
        <div className="grid max-h-48 grid-cols-3 gap-2 overflow-y-auto sm:grid-cols-4">
          {searchResults.map((b) => {
            const label = getBacenNome(b.codigo).split(" ")[0] ?? b.codigo;
            return (
              <BankTile
                key={b.codigo}
                codigo={b.codigo}
                label={label}
                selected={selectedIds.includes(b.codigo)}
                onToggle={() => onToggle(b.codigo)}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
