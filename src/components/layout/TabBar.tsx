"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { mainNav } from "@/lib/navigation";
import { MoreMenu } from "./MoreMenu";

export function TabBar() {
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  const moreActive = ["/corrida", "/tarefas", "/metas", "/dividas", "/rotina", "/vendas"].some((h) =>
    isActive(h)
  );

  return (
    <nav
      className="fixed bottom-0 left-0 right-0 z-50 border-t border-line lg:hidden"
      style={{
        background: "rgba(8, 13, 28, 0.85)",
        backdropFilter: "blur(20px)",
      }}
    >
      <div className="mx-auto flex max-w-lg items-center justify-around px-2 pb-[max(env(safe-area-inset-bottom),8px)] pt-2 md:max-w-2xl">
        {mainNav.map((tab) => {
          const Icon = tab.icon;
          const active = isActive(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-2 transition-colors duration-150",
                active ? "text-gold" : "text-mute"
              )}
            >
              <Icon className="h-5 w-5" />
              <span className="text-[9.5px] font-medium">{tab.label}</span>
            </Link>
          );
        })}

        <MoreMenu isActive={moreActive} />
      </div>
    </nav>
  );
}
