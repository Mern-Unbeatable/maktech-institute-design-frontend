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
        "flex flex-col md:flex-row md:items-center md:justify-between gap-4 pb-6",
        className,
      )}
    >
      <div className="flex flex-col gap-1 max-w-2xl">
        <h1 className="font-manrope text-2xl sm:text-3xl lg:text-[34px] font-bold text-[#1B1C1A] leading-tight">
          {t("title")}
        </h1>
        <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#444748] leading-relaxed">
          {t("subtitle")}
        </p>
      </div>

      <div className="self-start md:self-center shrink-0 inline-flex items-center gap-2 rounded-full border border-neutral-200/80 bg-white px-3.5 py-1.5 shadow-[0px_1px_2px_rgba(0,0,0,0.04)]">
        <Sparkles className="size-3.5 text-[#FE6510] shrink-0" aria-hidden="true" />
        <span className="font-plus-jakarta-sans text-xs font-semibold text-[#1B1C1A] whitespace-nowrap">
          {t("guaranteeBadge")}
        </span>
      </div>
    </div>
  );
}

