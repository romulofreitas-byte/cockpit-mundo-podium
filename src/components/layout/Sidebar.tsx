"use client";

import type { ComponentType } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { mainNav, secondaryNav } from "@/lib/navigation";
import { BrandLogo } from "./BrandLogo";

function NavLink({
  href,
  label,
  icon: Icon,
  isActive,
  live,
}: {
  href: string;
  label: string;
  icon: ComponentType<{ className?: string }>;
  isActive: boolean;
  live?: boolean;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "relative flex items-center gap-3 px-6 py-2.5 text-[13px] font-medium transition-colors duration-150",
        isActive ? "text-gold" : "text-mute hover:text-ink"
      )}
    >
      {isActive && (
        <span
          className="absolute left-0 top-1.5 bottom-1.5 w-[3px] rounded-r-sm bg-gold"
          aria-hidden
        />
      )}
      <span className="relative">
        <Icon className="h-[18px] w-[18px] shrink-0" />
        {live && (
          <span
            className="absolute -right-0.5 -top-0.5 h-1.5 w-1.5 rounded-full bg-gold"
            style={{ boxShadow: "0 0 8px rgba(244,183,30,0.7)" }}
            aria-hidden
          />
        )}
      </span>
      <span className="truncate">{label}</span>
    </Link>
  );
}

export function Sidebar() {
  const pathname = usePathname();

  function isActive(href: string) {
    return pathname === href || pathname.startsWith(href + "/");
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-40 hidden w-[228px] flex-col border-r border-line lg:flex">
      <div className="flex h-[72px] items-center px-6">
        <BrandLogo variant="horizontal" href="/cockpit" size={110} />
      </div>

      <nav className="flex flex-1 flex-col gap-0.5 overflow-y-auto pb-6">
        <p className="px-6 pb-2 pt-4 text-[8px] font-semibold uppercase tracking-[0.28em] text-mute-2">
          Pista
        </p>
        {mainNav.map((item) => (
          <NavLink key={item.href} {...item} isActive={isActive(item.href)} live={item.live} />
        ))}

        <p className="px-6 pb-2 pt-8 text-[8px] font-semibold uppercase tracking-[0.28em] text-mute-2">
          Mais
        </p>
        {secondaryNav.map((item) => (
          <NavLink key={item.href} {...item} isActive={isActive(item.href)} live={item.live} />
        ))}
      </nav>
    </aside>
  );
}
