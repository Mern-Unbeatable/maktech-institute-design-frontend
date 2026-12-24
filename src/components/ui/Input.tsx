import { cva, type VariantProps } from "class-variance-authority";
import type { InputHTMLAttributes } from "react";

import { cn } from "@/lib/utils/cn";

export const inputVariants = cva(
  "w-full transition-colors focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-border bg-background px-3 py-2 text-sm text-foreground placeholder:text-foreground-muted rounded-md focus-visible:ring-1 focus-visible:ring-primary-500",
        pill: "bg-brand-surface border border-brand-border text-brand-primary placeholder:text-brand-primary/70 font-plus-jakarta-sans text-sm rounded-full px-4 py-2.5 focus-visible:ring-1 focus-visible:ring-brand-primary",
      },
    },
    defaultVariants: {
      variant: "default",
    },
  },
);

export interface InputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size">, VariantProps<typeof inputVariants> {}

export function Input({ className, variant, type = "text", ...props }: InputProps) {
  return <input type={type} className={cn(inputVariants({ variant }), className)} {...props} />;
}
