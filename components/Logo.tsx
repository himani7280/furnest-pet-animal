import Image from "next/image";
import { BRAND, IMG } from "@/data/data";

type LogoProps = { className?: string; priority?: boolean; variant?: "default" | "footer" };

/* Brand logo */
export function Logo({ className = "w-[140px]", priority = false, variant = "default" }: LogoProps) {
  const isFooter = variant === "footer";
  return (
    <Image
      src={isFooter ? IMG.logoFooter : IMG.logo}
      alt={BRAND.name}
      width={isFooter ? 1234 : 1182}
      height={isFooter ? 589 : 536}
      unoptimized
      priority={priority}
      className={`h-auto ${isFooter ? "drop-shadow-[0_10px_22px_rgba(0,0,0,0.28)]" : ""} ${className}`}
    />
  );
}
