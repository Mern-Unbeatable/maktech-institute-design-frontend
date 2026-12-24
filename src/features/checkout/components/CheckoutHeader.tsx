"use client";

import { Sparkles } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface CheckoutHeaderProps {
  className?: string;
}

/**
 * Checkout Header component translated directly from design screenshot:
 * - Left: "Complete Your Enrollment" Manrope heading + subtitle
 * - Right: "Guaranteed Lifetime Portal Access & Verified Certificate" pill with sparkle icon
 */
export function CheckoutHeader({ className }: CheckoutHeaderProps) {
  const t = useTranslations("checkout.header");

  return (
    <div
      className={cn(
        "flex min-w-0 flex-col gap-4 pb-6 md:flex-row md:items-center md:justify-between",
        className,
      )}
    >
      <div className="flex min-w-0 max-w-2xl flex-col gap-1">
        <h1 className="font-manrope text-2xl font-bold leading-tight text-[#1B1C1A] sm:text-3xl lg:text-[34px]">
          {t("title")}
        </h1>
        <p className="font-plus-jakarta-sans text-xs leading-relaxed text-[#444748] sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <div className="inline-flex max-w-full items-center gap-2 self-start rounded-full border border-neutral-200/80 bg-white px-3.5 py-1.5 shadow-[0px_1px_2px_rgba(0,0,0,0.04)] md:self-center">
        <Sparkles className="size-3.5 shrink-0 text-[#FE6510]" aria-hidden="true" />
        <span className="font-plus-jakarta-sans text-xs font-semibold leading-snug text-[#1B1C1A]">
          {t("guaranteeBadge")}
        </span>
      </div>
    </div>
  );
}
