import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export interface SectionProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

/**
 * Non-visual structural block applying the global section spacing tokens.
 * Zero visual styling (no colors, backgrounds, or borders).
 */
export function Section({
  as: Component = "section",
  children,
  className,
  ...props
}: SectionProps) {
  return (
    <Component
      className={cn("section-spacing", Component === "main" && "flex-1", className)}
      {...props}
    >
      {children}
    </Component>
  );
}
