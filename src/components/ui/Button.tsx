import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes, ReactNode } from "react";

import { cn } from "@/lib/utils/cn";

export const buttonVariants = cva(
  "inline-flex items-center justify-center font-medium cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary:
          "bg-brand-action hover:bg-brand-action-hover text-brand-white font-manrope font-semibold rounded-cta shadow-cta active:translate-y-[1px]",
        ghost: "bg-transparent hover:opacity-80 text-brand-primary font-manrope font-semibold",
        outline:
          "bg-brand-surface border border-brand-border text-brand-primary hover:bg-brand-surface/80 rounded-sm",
        dark: "bg-brand-hero-dark hover:bg-black text-white font-sans font-bold rounded-full shadow-hero-cta active:translate-y-[1px]",
        actionPill:
          "bg-brand-action hover:bg-brand-action-hover text-white font-sans font-bold rounded-full border border-gray-300 active:translate-y-[1px]",
        darkOutline:
          "bg-brand-footer-card hover:bg-brand-footer-icon border border-white/20 hover:border-brand-action text-white font-manrope font-semibold rounded-cta",
        lightOutline:
          "bg-brand-white border border-brand-border-subtle hover:border-brand-action text-brand-hero-dark font-manrope font-semibold rounded-cta",
      },
      size: {
        default: "px-5 py-2.5 text-base",
        sm: "px-3.5 py-1.5 text-sm",
        lg: "px-6 py-3 text-lg",
        icon: "size-10 p-2",
        hero: "px-7 py-3.5 text-base",
        heroSm: "px-7 py-3.5 text-sm",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof buttonVariants> {
  children?: ReactNode;
}

export function Button({ className, variant, size, children, ...props }: ButtonProps) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className)} {...props}>
      {children}
    </button>
  );
}
