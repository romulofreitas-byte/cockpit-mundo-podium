"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutGrid } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { secondaryNav } from "@/lib/navigation";

interface MoreMenuProps {
  isActive?: boolean;
}

export function MoreMenu({ isActive = false }: MoreMenuProps) {
  const pathname = usePathname();

  return (
    <Sheet>
      <SheetTrigger
        className={cn(
          "flex min-h-[44px] min-w-[44px] flex-col items-center justify-center gap-0.5 px-2 transition-colors",
          isActive ? "text-gold" : "text-mute"
        )}
      >
        <LayoutGrid className="h-5 w-5" />
        <span className="text-[9.5px] font-medium">Mais</span>
      </SheetTrigger>
      <SheetContent
        side="bottom"
        className="rounded-t-2xl border-line bg-navy"
        style={{ background: "rgba(8, 13, 28, 0.95)", backdropFilter: "blur(20px)" }}
      >
        <SheetHeader>
          <SheetTitle className="text-left text-[13px] font-extrabold text-ink">
            Mais opções
          </SheetTitle>
        </SheetHeader>
        <div className="mt-4 grid grid-cols-2 gap-2 pb-6">
          {secondaryNav.map((item) => {
            const Icon = item.icon;
            const itemActive = pathname === item.href;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-[11px] border border-line p-4 transition-colors",
                  itemActive && "border-gold text-gold"
                )}
              >
                <Icon className="h-5 w-5 shrink-0" />
                <span className="text-[13px] font-medium leading-tight">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </SheetContent>
    </Sheet>
  );
}
