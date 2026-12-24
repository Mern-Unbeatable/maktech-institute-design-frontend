import Image from "next/image";

import { cn } from "@/lib/utils/cn";

export interface BrandLogoProps {
  className?: string;
  width?: number;
  height?: number;
  priority?: boolean;
}

/**
 * Official MAKTECH Institute brand logo (90x94).
 * Imported directly from Figma assets (/logo.png).
 */
export function BrandLogo({
  className,
  width = 90,
  height = 94,
  priority = false,
}: BrandLogoProps) {
  return (
    <Image
      src="/logo.png"
      alt="MAKTECH Institute"
      width={width}
      height={height}
      priority={priority}
      className={cn("h-auto w-auto object-contain", className)}
    />
  );
}
