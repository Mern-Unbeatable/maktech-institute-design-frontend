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
        live: "bg-[#E5FFE4] text-[#058600] px-2 py-0.5 text-xs font-medium capitalize leading-4",
        offline: "bg-[#FFECE2] text-[#FD640F] px-2 py-0.5 text-xs font-medium capitalize leading-4",
        pending: "bg-[#FFE6D8] text-[#FD640F] px-2 py-0.5 text-xs font-medium capitalize leading-4",
        success: "bg-[#EAF8F1] text-[#16845B] px-2 py-0.5 text-xs font-medium capitalize leading-4",
        danger: "bg-[#FFF0F1] text-[#C93F47] px-2 py-0.5 text-xs font-medium capitalize leading-4",
        info: "bg-[#F0F5FF] text-[#003EB9] px-2 py-0.5 text-xs font-medium capitalize leading-4",
        neutral: "bg-[#EEF0F3] text-[#6B7280] px-2 py-0.5 text-xs font-medium capitalize leading-4",
        soft: "bg-brand-table-header text-brand-action px-3.5 py-1 text-xs font-bold sm:text-sm",
        inverse: "bg-brand-footer text-brand-action px-3.5 py-1 text-xs font-semibold sm:text-sm",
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
