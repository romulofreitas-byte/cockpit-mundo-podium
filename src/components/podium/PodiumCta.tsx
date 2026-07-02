import Link from "next/link";
import { cn } from "@/lib/utils";

type PodiumCtaProps = {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
  className?: string;
};

export function PodiumCta({
  children,
  href,
  onClick,
  type = "button",
  disabled,
  className,
}: PodiumCtaProps) {
  const classes = cn("podium-cta", className);

  if (href && !disabled) {
    return (
      <Link href={href} className={classes}>
        <span className="podium-cta-dot" aria-hidden />
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={cn(classes, disabled && "cursor-not-allowed opacity-50")}
    >
      <span className="podium-cta-dot" aria-hidden />
      {children}
    </button>
  );
}
