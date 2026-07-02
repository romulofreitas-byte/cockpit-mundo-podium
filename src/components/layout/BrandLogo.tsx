import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

type BrandLogoVariant = "horizontal" | "symbol" | "vertical";

interface BrandLogoProps {
  variant?: BrandLogoVariant;
  className?: string;
  href?: string;
  size?: number;
}

const assets = {
  horizontal: "/Logo/logo_horizontal_claro.png",
  vertical: "/Logo/logo_vertical_claro.png",
  symbol: "/Logo/simbolo_cor.png",
} as const;

export function BrandLogo({
  variant = "symbol",
  className,
  href,
  size,
}: BrandLogoProps) {
  const src = assets[variant];
  const width = size ?? (variant === "horizontal" ? 140 : variant === "vertical" ? 80 : 40);
  const height = size ?? (variant === "horizontal" ? 32 : variant === "vertical" ? 80 : 40);

  const image = (
    <Image
      src={src}
      alt="Mundo Pódium"
      width={width}
      height={height}
      className={cn("object-contain", className)}
      priority
    />
  );

  if (href) {
    return (
      <Link href={href} className="inline-flex shrink-0">
        {image}
      </Link>
    );
  }

  return image;
}
