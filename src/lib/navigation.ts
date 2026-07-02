import type { LucideIcon } from "lucide-react";
import {
  Gauge,
  Wallet,
  Dumbbell,
  Sparkles,
  Flag,
  ListTodo,
  Target,
  Phone,
  CreditCard,
  CalendarDays,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  highlight?: boolean;
  live?: boolean;
}

export const mainNav: NavItem[] = [
  { href: "/cockpit", label: "Cockpit", icon: Gauge },
  { href: "/financeiro", label: "Finanças", icon: Wallet },
  { href: "/treino", label: "Treino", icon: Dumbbell },
  { href: "/agente", label: "Agente", icon: Sparkles, live: true },
];

export const secondaryNav: NavItem[] = [
  { href: "/corrida", label: "Corrida", icon: Flag },
  { href: "/tarefas", label: "Tarefas", icon: ListTodo },
  { href: "/metas", label: "Chegada ao Pódium", icon: Target },
  { href: "/dividas", label: "Dívidas", icon: CreditCard },
  { href: "/rotina", label: "Rotina", icon: CalendarDays },
  { href: "/vendas", label: "Cold Call", icon: Phone },
];
export const allNavHrefs = [
  ...mainNav.map((n) => n.href),
  ...secondaryNav.map((n) => n.href),
];
