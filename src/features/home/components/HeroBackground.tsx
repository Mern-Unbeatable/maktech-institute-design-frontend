import Image from "next/image";

import { cn } from "@/lib/utils/cn";

export interface HeroBackgroundProps {
  className?: string;
}

/**
 * Exact vector background flourish from Figma user asset (/hero_bg_shapes.png)
 * layered over linear-gradient(180deg, #F2C7B4 0%, #FAF8F5 100%).
 */
export function HeroBackground({ className }: HeroBackgroundProps) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden select-none", className)}
      aria-hidden="true"
    >
      <Image
        src="/hero_bg_shapes.png"
        alt=""
        fill
        priority
        className="object-cover object-center"
      />
    </div>
  );
}
