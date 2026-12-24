import type { ElementType, HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ElementType;
  children: ReactNode;
  className?: string;
}

/**
 * Standard Tailwind container layout primitive.
 * Enforces Tailwind's responsive container scale (sm: 640, md: 768, lg: 1024, xl: 1280, 2xl: 1536).
 */
export function Container({
  as: Component = "div",
  children,
  className,
  ...props
}: ContainerProps) {
  return (
    <Component className={cn("container mx-auto px-4 sm:px-6 lg:px-8", className)} {...props}>
      {children}
    </Component>
  );
}
