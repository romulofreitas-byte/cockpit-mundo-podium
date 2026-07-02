import { getTimeGreeting } from "@/lib/utils/format";
import { Eyebrow } from "@/components/podium/Eyebrow";

interface PilotoGreetingProps {
  nome?: string;
  eyebrow?: string;
}

export function PilotoGreeting({
  nome = "Piloto",
  eyebrow = "Cockpit · hoje",
}: PilotoGreetingProps) {
  const greeting = getTimeGreeting();

  return (
    <header className="mb-14">
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="podium-greeting mt-3 text-ink">
        {greeting}, {nome}.
      </h1>
    </header>
  );
}
