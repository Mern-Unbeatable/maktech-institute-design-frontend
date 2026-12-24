import type { ReactNode } from "react";

import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

export interface SaeSectionHeadingProps {
  eyebrow?: string;
  eyebrowVariant?: "soft" | "inverse";
  title: string;
  description?: ReactNode;
  align?: "left" | "center";
  className?: string;
}

/**
 * Landing section heading block.
 * LAYOUT: Stack — optional eyebrow Badge → h2 → optional description; left- or center-aligned.
 */
export function SaeSectionHeading({
  eyebrow,
  eyebrowVariant = "soft",
  title,
  description,
  align = "left",
  className,
}: SaeSectionHeadingProps) {
  return (
    <div
      className={cn(
        "mb-10 space-y-3",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {eyebrow ? <Badge variant={eyebrowVariant}>{eyebrow}</Badge> : null}
      <h2 className="font-manrope text-brand-hero-dark text-2xl leading-tight font-bold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="font-plus-jakarta-sans text-brand-muted-text text-sm leading-relaxed sm:text-base">
          {description}
        </p>
      ) : null}
    </div>
  );
}
