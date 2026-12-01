"use client";

import { Check, Sparkles, X } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useEffect } from "react";

import { cn } from "@/lib/utils/cn";

import type { UpsellOfferDto } from "../types";

export interface CheckoutUpsellModalProps {
  isOpen: boolean;
  onClose: () => void;
  upsellOffer: UpsellOfferDto;
  cartCategoryName?: string;
  onAddUpsell: (offer: UpsellOfferDto) => void;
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
 * High-converting Checkout Upsell Modal translated directly from design screenshot:
 * - Triggered when arriving from the cart page
 * - Dynamically matches the cart course/product category
 * - "⚡ EXCLUSIVE OFFER FOR YOU" pill badge
 * - "Congratulations! Unlock Another Skill for Less." headline
 * - Special 75% OFF course deal card with live session checkmarks
 * - Direct "+ Add This Course for ৳2,000" primary CTA
 * - "No Thanks, Continue" graceful dismiss option
 */
export function CheckoutUpsellModal({
  isOpen,
  onClose,
  upsellOffer,
  cartCategoryName = "Digital Marketing",
  onAddUpsell,
  className,
}: CheckoutUpsellModalProps) {
  const t = useTranslations("checkout.upsell");
  const locale = useLocale();

  // Escape to close + lock background scroll while open
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const title = upsellOffer.title[locale] ?? upsellOffer.title["en"] ?? "";
  const description = upsellOffer.description[locale] ?? upsellOffer.description["en"] ?? "";
  const featureText =
    upsellOffer.features[0]?.[locale] ??
    upsellOffer.features[0]?.["en"] ??
    t("defaultFeature");

  const formatPrice = (val: number) =>
    locale === "bn"
      ? toBengaliNumber(val.toLocaleString("en-US"))
      : val.toLocaleString("en-US");

  const savingsAmount = Math.max(0, upsellOffer.originalPrice - upsellOffer.discountedPrice);

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200"
    >
      {/* Backdrop click dismiss */}
      <div className="absolute inset-0" onClick={onClose} aria-hidden="true" />

      {/* Modal Card */}
      <div
        className={cn(
          "relative z-10 w-full max-w-[560px] rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl border border-neutral-100 flex flex-col gap-5 animate-in zoom-in-95 duration-200",
          className,
        )}
      >
        {/* Top Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label={t("closeModal")}
          className="absolute top-5 right-5 size-8 rounded-full bg-neutral-100 hover:bg-neutral-200 text-neutral-600 flex items-center justify-center cursor-pointer transition-colors"
        >
          <X className="size-4" aria-hidden="true" />
        </button>

        {/* Exclusive Offer Pill */}
        <div className="self-start inline-flex items-center gap-1.5 rounded-full border border-[#FD640F]/30 bg-[#FD640F]/10 px-3.5 py-1 text-xs font-bold text-[#FD640F] tracking-wide">
          <Sparkles className="size-3.5 text-[#FD640F]" aria-hidden="true" />
          <span>{t("exclusiveBadge")}</span>
        </div>

        {/* Title and Subtitle */}
        <div className="flex flex-col gap-2 pr-6">
          <h2 className="font-manrope text-xl sm:text-2xl lg:text-[26px] font-bold text-[#1B1C1A] leading-tight">
            {t("title")}
          </h2>
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#444748] leading-relaxed">
            {t("subtitle", {
              cartCategory: cartCategoryName,
              upsellTitle: title,
            })}
          </p>
        </div>

        {/* Special Upsell Course Card */}
        <div className="rounded-[16px] border border-neutral-200/80 bg-[#FAF8F5] p-4 sm:p-5 flex flex-col gap-3.5">
          <div className="flex items-start gap-3.5">
            {/* Thumbnail */}
            {upsellOffer.thumbnail ? (
              <div className="relative size-20 sm:size-22 shrink-0 rounded-[12px] overflow-hidden bg-neutral-900">
                <Image
                  src={upsellOffer.thumbnail}
                  alt={title}
                  fill
                  className="object-cover"
                  sizes="88px"
                />
              </div>
            ) : (
              <div className="size-20 sm:size-22 shrink-0 rounded-[12px] bg-gradient-to-br from-[#261A12] to-[#121212] text-white flex items-center justify-center p-2 text-center text-[10px] font-black uppercase">
                {title}
              </div>
            )}

            {/* Details */}
            <div className="flex-1 min-w-0 flex flex-col gap-1">
              <div className="flex items-center gap-1.5 text-[11px]">
                <span className="rounded-[4px] bg-[#FFDBCD] px-2 py-0.5 font-bold text-[#A53C00] uppercase text-[10px]">
                  {t("specialUpsellBadge")}
                </span>
                <span className="text-[#747878]">·</span>
                <span className="text-[#747878] font-normal">{t("cohortAccess")}</span>
              </div>

              <h3 className="font-manrope text-sm sm:text-base font-bold text-[#1B1C1A] leading-snug">
                {title}
              </h3>

              <p className="font-plus-jakarta-sans text-[11px] sm:text-xs text-[#444748] line-clamp-2 leading-relaxed">
                {description}
              </p>

              <div className="flex items-center gap-1 text-[11px] font-semibold text-[#027A48] pt-0.5">
                <Check className="size-3 text-[#027A48] shrink-0" aria-hidden="true" />
                <span className="truncate">{featureText}</span>
              </div>
            </div>
          </div>

          {/* Pricing Row */}
          <div className="pt-3 border-t border-neutral-200/60 flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-baseline gap-2">
              <span className="font-plus-jakarta-sans text-xs sm:text-sm text-[#747878] line-through">
                ৳{formatPrice(upsellOffer.originalPrice)}
              </span>
              <span className="font-manrope text-2xl sm:text-3xl font-extrabold text-[#FD640F] leading-none">
                ৳{formatPrice(upsellOffer.discountedPrice)}
              </span>
            </div>

            <div className="rounded-[8px] bg-[#FD640F] px-3 py-1.5 text-white font-plus-jakarta-sans text-xs font-bold whitespace-nowrap shadow-xs">
              {t("discountPill", {
                savings: formatPrice(savingsAmount),
                percentage: upsellOffer.discountPercentage,
              })}
            </div>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-2.5 pt-1">
          {/* Add to Course CTA */}
          <button
            type="button"
            onClick={() => {
              onAddUpsell(upsellOffer);
              onClose();
            }}
            className="w-full h-13 sm:h-14 rounded-[12px] bg-[#FD640F] hover:bg-[#ea580c] active:scale-[0.99] text-white font-plus-jakarta-sans text-sm sm:text-base font-bold shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.1),0px_4px_6px_-1px_rgba(0,0,0,0.1)] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>
              {t("addThisCourseBtn", {
                price: formatPrice(upsellOffer.discountedPrice),
              })}
            </span>
          </button>

          {/* No Thanks Continue */}
          <button
            type="button"
            onClick={onClose}
            className="text-xs sm:text-sm font-semibold text-[#747878] hover:text-[#1B1C1A] text-center cursor-pointer transition-colors py-1.5"
          >
            {t("noThanksBtn")}
          </button>
        </div>
      </div>
    </div>
  );
}

