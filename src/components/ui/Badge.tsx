import { cva, type VariantProps } from "class-variance-authority";
import type { HTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export const badgeVariants = cva(
  "inline-flex items-center rounded-full text-xs font-semibold transition-colors",
  {
    variants: {
      variant: {
        default: "bg-primary-100 text-primary-800 px-2.5 py-0.5",
        brand: "bg-brand-surface border border-brand-border text-brand-primary px-2.5 py-0.5",
        action: "bg-brand-action text-brand-white px-2.5 py-0.5",
        hero: "bg-[#FFEDD5]/60 border border-[#FED7AA]/60 text-brand-action px-2.5 py-1 text-xs font-medium tracking-[0.1px]",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface BadgeProps
  extends HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {
  children?: ReactNode;
}

export function Badge({ className, variant, children, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant }), className)} {...props}>
      {children}
    </div>
  );
}
