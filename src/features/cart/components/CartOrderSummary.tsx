"use client";

import { ArrowRight, Lock, Tag } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { CartSummaryDto, CouponDto } from "../types";

export interface CartOrderSummaryProps {
  summary: CartSummaryDto;
  appliedCoupon?: CouponDto | null;
  onApplyCoupon: (code: string) => Promise<boolean>;
  onRemoveCoupon?: () => void;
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
 * Order Summary Card translated directly from Figma specification:
 * - Card background "white", rounded-[16px], padding 24px, subtle shadow
 * - "Order Summary" heading with "BDT CHECKOUT" tag
 * - Breakdown: Number of courses, Original Subtotal, Course Discounts
 * - Total Payable highlight block ("rgba(245, 243, 240, 0.60)", 32px Manrope 800 total, VAT note)
 * - Coupon input section ("Have a coupon or referral code?", "SAVE EXTRA", input + black Apply button)
 * - Primary Checkout CTA button (56px height, brand orange "#FD640F", ArrowRight)
 * - 256-Bit SSL Encrypted Checkout & instant portal access guarantees
 */
export function CartOrderSummary({
  summary,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  className,
}: CartOrderSummaryProps) {
  const t = useTranslations("cart.summary");
  const tCart = useTranslations("cart");
  const locale = useLocale();
  const router = useRouter();
  const [couponCode, setCouponCode] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  const currencySymbol = summary.currency === "USD" ? "$" : "৳";

  const formatPrice = (val: number) =>
    locale === "bn"
      ? toBengaliNumber(val.toLocaleString("en-US"))
      : val.toLocaleString("en-US");

  const displayCount =
    locale === "bn"
      ? toBengaliNumber(summary.itemCount)
      : summary.itemCount;

  const handleApply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    setError(null);
    setIsApplying(true);
    try {
      const success = await onApplyCoupon(couponCode.trim());
      if (success) {
        setCouponCode("");
      } else {
        setError(t("invalidCoupon"));
      }
    } finally {
      setIsApplying(false);
    }
  };

  return (
    <div
      className={cn(
        "rounded-[16px] bg-white p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] border border-neutral-100 flex flex-col gap-4 font-plus-jakarta-sans",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-1 border-b border-neutral-100">
        <h2 className="font-manrope text-lg font-bold text-[#1B1C1A] leading-[26px]">
          {t("title")}
        </h2>
        <span className="font-plus-jakarta-sans text-[11px] font-bold text-[#747878] uppercase tracking-[0.55px]">
          {t("bdtCheckout")}
        </span>
      </div>

      {/* Breakdown Rows */}
      <div className="flex flex-col gap-2.5 py-1">
        {/* Number of Courses */}
        <div className="flex items-center justify-between text-sm sm:text-[15px]">
          <span className="text-[#444748] font-normal">{t("coursesCount")}</span>
          <span className="font-semibold text-[#1B1C1A]">
            {t("coursesCountVal", { count: displayCount })}
          </span>
        </div>

        {/* Original Subtotal */}
        <div className="flex items-center justify-between text-sm sm:text-[15px]">
          <span className="text-[#444748] font-normal">{t("originalSubtotal")}</span>
          <span className="font-normal text-[#1B1C1A]">
            {currencySymbol}{formatPrice(summary.originalSubtotal)}
          </span>
        </div>

        {/* Course Discounts */}
        <div className="flex items-center justify-between text-sm sm:text-[15px]">
          <div className="flex items-center gap-1.5 text-[#444748]">
            <span>{t("courseDiscounts")}</span>
            <Tag className="size-3.5 text-[#A53C00]" aria-hidden="true" />
          </div>
          <span className="font-semibold text-[#A53C00]">
            -{currencySymbol}{formatPrice(summary.courseDiscounts)}
          </span>
        </div>

        {/* Coupon Discount (if applied) */}
        {appliedCoupon && (
          <div className="flex items-center justify-between text-sm sm:text-[15px]">
            <div className="flex items-center gap-1.5 text-[#A53C00]">
              <span>Coupon ({appliedCoupon.code})</span>
              {onRemoveCoupon && (
                <button
                  type="button"
                  onClick={onRemoveCoupon}
                  className="text-xs text-red-600 underline hover:text-red-700 ml-1 cursor-pointer"
                >
                  Remove
                </button>
              )}
            </div>
            <span className="font-semibold text-[#A53C00]">
              -{currencySymbol}{formatPrice(appliedCoupon.discountAmount)}
            </span>
          </div>
        )}
      </div>

      {/* Total Payable Highlight Block */}
      <div className="rounded-[12px] bg-[#F5F3F0]/60 p-4 flex flex-col gap-1 border border-neutral-200/50">
        <div className="flex items-center justify-between">
          <span className="font-manrope text-base sm:text-lg font-bold text-[#1B1C1A] leading-[26px]">
            {t("totalPayable")}
          </span>
          <span className="font-manrope text-2xl sm:text-[32px] font-extrabold text-[#1B1C1A] leading-10">
            {currencySymbol}{formatPrice(summary.totalPayable)}
          </span>
        </div>
        <p className="text-right font-plus-jakarta-sans text-[11px] font-bold text-[#444748] leading-3.5">
          {t("vatNote")}
        </p>
      </div>

      {/* Coupon / Referral Code Box */}
      <div className="flex flex-col gap-2 pt-1">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[#1B1C1A]">
            {t("couponQuestion")}
          </span>
          <span className="font-bold text-[#A53C00] uppercase tracking-[0.6px]">
            {t("saveExtra")}
          </span>
        </div>

        <form onSubmit={handleApply} className="flex items-center gap-2">
          <div className="relative flex-1 min-w-0">
            <input
              type="text"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value)}
              placeholder={t("couponPlaceholder")}
              className="w-full h-11 rounded-[12px] bg-[#F5F3F0] px-3.5 pr-9 font-plus-jakarta-sans text-xs sm:text-[13px] font-semibold text-[#1B1C1A] uppercase placeholder:text-[#747878] placeholder:font-semibold focus:outline-none focus:ring-1 focus:ring-[#FE6510]"
            />
            <Tag className="absolute right-3 top-1/2 -translate-y-1/2 size-4 text-[#747878] pointer-events-none" aria-hidden="true" />
          </div>

          <button
            type="submit"
            disabled={isApplying || !couponCode.trim()}
            className="h-11 rounded-[12px] bg-black px-4 sm:px-5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-white hover:bg-neutral-800 disabled:opacity-50 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
          >
            {isApplying ? "..." : t("apply")}
          </button>
        </form>

        {error && (
          <p className="text-xs text-red-600 font-medium">{error}</p>
        )}
      </div>

      {/* Proceed to Checkout Button */}
      <div className="flex flex-col gap-3 pt-1">
        {summary.itemCount === 0 ? (
          <p className="text-center text-xs font-medium text-[#BA1A1A]">
            {tCart("noneSelected")}
          </p>
        ) : null}
        <button
          type="button"
          disabled={summary.itemCount === 0}
          onClick={() => {
            router.push("/checkout?from=cart", { scroll: true });
          }}
          className="w-full h-14 rounded-[12px] bg-[#FD640F] hover:bg-[#ea580c] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-white font-plus-jakarta-sans text-sm sm:text-base font-bold shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.1),0px_4px_6px_-1px_rgba(0,0,0,0.1)] transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0"
        >
          <span className="whitespace-nowrap">{t("proceedToCheckout")}</span>
          <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
        </button>

        {/* Security & Guarantees Text */}
        <div className="flex flex-col items-center text-center gap-1.5 pt-1">
          <div className="inline-flex items-center justify-center gap-1.5 font-plus-jakarta-sans text-[11px] font-normal text-[#444748] text-center">
            <Lock className="size-3.5 text-[#A53C00] shrink-0" aria-hidden="true" />
            <span className="leading-4">{t("sslGuarantee")}</span>
          </div>
          <p className="font-plus-jakarta-sans text-xs font-normal text-[#747878] leading-4">
            {t("securePaymentNote")}
          </p>
        </div>
      </div>
    </div>
  );
}
