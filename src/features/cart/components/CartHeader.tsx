"use client";

import { GraduationCap } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface CartHeaderProps {
  itemCount: number;
  className?: string;
}

/**
 * Converts Western digits in a string or number to Bengali numerals
 */
function toBengaliNumber(val: string | number): string {
  const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(val).replace(/[0-9]/g, (d) => bengaliDigits[parseInt(d, 10)] ?? d);
}

/**
 * Cart Header component translated directly from Figma specification:
 * - Top Left: "#FFDBCD" Pill with "#FE6510" dot & "Secured Session Checkout"
 * - Title: 40px bold Manrope "Your Learning Cart"
 * - Subtitle: 17px Plus Jakarta Sans "#444748" description
 * - Top Right: "#EAE8E5" Pill badge displaying "You have X courses in your cart."
 */
export function CartHeader({ itemCount, className }: CartHeaderProps) {
  const t = useTranslations("cart");
  const locale = useLocale();

  const displayCount =
    locale === "bn" ? toBengaliNumber(itemCount) : itemCount;

  return (
    <div
      className={cn(
        "flex flex-col md:flex-row md:items-end md:justify-between gap-6 pb-6",
        className,
      )}
    >
      {/* Left: Eyebrow, Title, Subtitle */}
      <div className="max-w-2xl flex flex-col items-start gap-1">
        {/* Secured Session Checkout Pill */}
        <div className="inline-flex items-center gap-2 rounded-full bg-[#FFDBCD] px-3 py-1">
          <span className="size-2 rounded-full bg-[#FE6510]" aria-hidden="true" />
          <span className="font-plus-jakarta-sans text-xs font-medium text-[#360F00] leading-4">
            {t("securedBadge")}
          </span>
        </div>

        {/* Heading */}
        <h1 className="mt-1 font-manrope text-3xl sm:text-4xl lg:text-[40px] font-bold text-[#1B1C1A] leading-tight lg:leading-[48px]">
          {t("pageTitle")}
        </h1>

        {/* Subtitle */}
        <p className="mt-1 font-plus-jakarta-sans text-sm sm:text-base lg:text-[17px] font-normal text-[#444748] leading-relaxed lg:leading-[28px]">
          {t("pageSubtitle")}
        </p>
      </div>

      {/* Right: Cart Count Badge */}
      {itemCount > 0 && (
        <div className="self-start md:self-end shrink-0 inline-flex items-center gap-2 rounded-[12px] bg-[#EAE8E5] px-4 py-2.5 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
          <GraduationCap className="size-4 text-[#FE6510] shrink-0" aria-hidden="true" />
          <p className="font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-[#1B1C1A]">
            <span>{t("youHave")} </span>
            <span className="font-bold text-[#A53C00]">
              {t("coursesCount", { count: displayCount })}
            </span>
            <span> {t("inYourCart")}</span>
          </p>
        </div>
      )}
    </div>
  );
}
