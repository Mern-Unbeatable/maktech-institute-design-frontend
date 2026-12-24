"use client";

import { ArrowRight, Check, GraduationCap, Lock } from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import type { CartItemDto, CouponDto } from "@/features/cart/types";
import { cn } from "@/lib/utils/cn";

export interface CheckoutOrderSummaryProps {
  items: CartItemDto[];
  appliedCoupon?: CouponDto | null;
  onApplyCoupon: (code: string) => Promise<boolean>;
  onRemoveCoupon?: () => void;
  onPayNow: () => void;
  isSubmitting?: boolean;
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
 * Checkout Order Summary Card translated directly from design screenshot:
 * - Header: "Order Summary" + "X ITEM(S) IN CART" badge
 * - Course Item preview with "LIVE COHORT COURSE · Batch 08" tag and base tuition
 * - Coupon box with "TRY: MAKTECH10" one-click test coupon fill
 * - Detailed price breakdown (Course Price, Coupon Discount, Additional Fees ৳0, Total Discount)
 * - Total Payable with strikethrough original price
 * - High-conversion "Pay Now — ৳X,XXX →" CTA
 * - Instant Batch Enrollment Notification reassurance box
 */
export function CheckoutOrderSummary({
  items,
  appliedCoupon,
  onApplyCoupon,
  onRemoveCoupon,
  onPayNow,
  isSubmitting,
  className,
}: CheckoutOrderSummaryProps) {
  const t = useTranslations("checkout.summary");
  const locale = useLocale();
  const [couponInput, setCouponInput] = useState("");
  const [couponError, setCouponError] = useState<string | null>(null);
  const [isApplying, setIsApplying] = useState(false);

  // Calculate pricing
  const originalSubtotal = items.reduce(
    (acc, it) => acc + (it.originalPrice || it.price),
    0,
  );
  const coursePrice = items.reduce((acc, it) => acc + it.price, 0);
  const courseDiscount = Math.max(0, originalSubtotal - coursePrice);

  const couponDiscountAmount = appliedCoupon ? appliedCoupon.discountAmount : 0;
  const totalDiscount = courseDiscount + couponDiscountAmount;
  const totalPayable = Math.max(0, coursePrice - couponDiscountAmount);

  const formatPrice = (val: number) =>
    locale === "bn"
      ? toBengaliNumber(val.toLocaleString("en-US"))
      : val.toLocaleString("en-US");

  const displayItemCount =
    locale === "bn" ? toBengaliNumber(items.length) : items.length;

  const handleApply = async (codeToApply?: string) => {
    const code = (codeToApply ?? couponInput).trim();
    if (!code) return;

    setCouponError(null);
    setIsApplying(true);
    try {
      const success = await onApplyCoupon(code);
      if (success) {
        setCouponInput("");
      } else {
        setCouponError(t("invalidCoupon"));
      }
    } finally {
      setIsApplying(false);
    }
  };

  const handleTrySuggestedCoupon = () => {
    setCouponInput("MAKTECH10");
    void handleApply("MAKTECH10");
  };

  return (
    <div
      className={cn(
        "flex max-w-full min-w-0 flex-col gap-4 rounded-[16px] border border-neutral-100 bg-white p-5 font-plus-jakarta-sans shadow-[0px_1px_2px_rgba(0,0,0,0.05)] sm:p-6",
        className,
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between pb-1">
        <h2 className="font-manrope text-base sm:text-lg font-bold text-[#1B1C1A]">
          {t("title")}
        </h2>
        <span className="rounded-full bg-[#FFDBCD] px-2.5 py-0.5 text-[10px] sm:text-[11px] font-bold text-[#A53C00] uppercase tracking-[0.5px]">
          {t("itemInCart", { count: displayItemCount })}
        </span>
      </div>

      {/* Selected cart items */}
      {items.length > 0 ? (
        <div className="flex max-h-[280px] flex-col gap-2.5 overflow-y-auto pr-0.5">
          {items.map((item) => {
            const title = item.title[locale] ?? item.title["en"] ?? "";
            const duration =
              item.duration[locale] ?? item.duration["en"] ?? t("weeksMeta");
            const isLive = item.courseType === "live";

            return (
              <div
                key={item.id}
                className="rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/70 flex items-start gap-3"
              >
                {item.thumbnail ? (
                  <div className="relative size-12 shrink-0 rounded-[8px] overflow-hidden bg-[#EAE8E5]">
                    <Image
                      src={item.thumbnail}
                      alt={title}
                      fill
                      className="object-cover"
                      sizes="48px"
                    />
                  </div>
                ) : (
                  <div className="size-12 shrink-0 rounded-[8px] bg-gradient-to-br from-neutral-900 to-neutral-800 text-white flex items-center justify-center text-[9px] font-black uppercase text-center leading-tight p-1">
                    {item.categoryBadge || "COURSE"}
                  </div>
                )}

                <div className="flex-1 min-w-0 flex flex-col gap-0.5">
                  <div className="flex items-center gap-1.5 text-[11px] font-bold">
                    <span className="text-[#FE6510] flex items-center gap-1">
                      <span className="size-1.5 rounded-full bg-[#FE6510]" />
                      {isLive ? t("liveCohortCourse") : t("recordedCourse")}
                    </span>
                    {isLive ? (
                      <>
                        <span className="text-[#747878]">·</span>
                        <span className="text-[#747878] font-normal">{t("batch")}</span>
                      </>
                    ) : null}
                  </div>

                  <h3 className="font-manrope text-xs sm:text-[13px] font-bold text-[#1B1C1A] leading-snug">
                    {title}
                  </h3>

                  <p className="text-[11px] text-[#747878] truncate">{duration}</p>

                  <p className="text-xs font-semibold text-[#1B1C1A] pt-0.5">
                    <span>{t("baseTuition")}: </span>
                    <span className="font-bold">৳{formatPrice(item.price)}</span>
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {/* Coupon Section */}
      <div className="flex flex-col gap-2 pt-1 border-t border-neutral-100">
        <div className="flex items-center justify-between text-[11px]">
          <span className="font-bold text-[#1B1C1A] uppercase tracking-[0.5px]">
            {t("haveCoupon")}
          </span>
          <button
            type="button"
            onClick={handleTrySuggestedCoupon}
            className="font-bold text-[#FE6510] uppercase tracking-[0.5px] hover:underline cursor-pointer"
          >
            {t("tryCoupon")}
          </button>
        </div>

        {appliedCoupon ? (
          <div className="rounded-[8px] bg-emerald-50 border border-emerald-200/80 p-2.5 flex items-center justify-between text-xs text-[#027A48]">
            <div className="flex items-center gap-1.5 font-semibold">
              <Check className="size-3.5 text-[#027A48]" />
              <span>
                {t("couponApplied", {
                  code: appliedCoupon.code,
                  amount: formatPrice(appliedCoupon.discountAmount),
                })}
              </span>
            </div>
            {onRemoveCoupon && (
              <button
                type="button"
                onClick={onRemoveCoupon}
                className="text-xs text-red-600 underline hover:text-red-700 cursor-pointer"
              >
                {t("removeCoupon")}
              </button>
            )}
          </div>
        ) : (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void handleApply();
            }}
            className="flex items-center gap-2"
          >
            <input
              type="text"
              value={couponInput}
              onChange={(e) => setCouponInput(e.target.value)}
              placeholder="MAKTECH10"
              className="h-10 flex-1 min-w-0 rounded-[10px] bg-[#F5F3F0] px-3 font-plus-jakarta-sans text-xs font-semibold text-[#1B1C1A] uppercase placeholder:text-[#747878] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#FE6510]"
            />
            <button
              type="submit"
              disabled={isApplying || !couponInput.trim()}
              className="h-10 rounded-[10px] bg-black px-4 font-plus-jakarta-sans text-xs font-semibold text-white hover:bg-neutral-800 disabled:opacity-50 transition-colors cursor-pointer shrink-0"
            >
              {isApplying ? "..." : t("applyCoupon")}
            </button>
          </form>
        )}

        {couponError && <p className="text-xs text-red-600">{couponError}</p>}
      </div>

      {/* Breakdown Rows */}
      <div className="flex flex-col gap-2 pt-2 border-t border-neutral-100 text-xs sm:text-[13px]">
        {/* Course Price */}
        <div className="flex items-center justify-between">
          <span className="text-[#444748]">{t("coursePrice")}:</span>
          <span className="font-semibold text-[#1B1C1A]">৳{formatPrice(coursePrice)}</span>
        </div>

        {/* Coupon Discount */}
        {appliedCoupon && (
          <div className="flex items-center justify-between text-[#027A48]">
            <div className="flex items-center gap-1.5">
              <span>{t("couponDiscount")}:</span>
              <span className="rounded-[4px] bg-emerald-100 px-1 py-0.2 text-[10px] font-bold text-[#027A48]">
                {appliedCoupon.discountPercentage ? `${appliedCoupon.discountPercentage}%` : "PROMO"}
              </span>
            </div>
            <span className="font-semibold">-৳{formatPrice(couponDiscountAmount)}</span>
          </div>
        )}

        {/* Additional Fees */}
        <div className="flex items-center justify-between">
          <span className="text-[#444748]">{t("additionalFees")}:</span>
          <span className="font-semibold text-[#1B1C1A]">৳{formatPrice(0)}</span>
        </div>

        {/* Total Discount */}
        <div className="flex items-center justify-between text-[#027A48]">
          <span className="font-semibold">{t("totalDiscount")}:</span>
          <span className="font-bold">৳{formatPrice(totalDiscount)}</span>
        </div>
      </div>

      {/* Total Payable Highlight */}
      <div className="flex items-center justify-between pt-3 border-t border-neutral-100">
        <div className="flex flex-col">
          <span className="font-manrope text-sm sm:text-base font-bold text-[#1B1C1A]">
            {t("totalPayable")}
          </span>
          <span className="text-[11px] text-[#747878]">
            {t("vatNote")}
          </span>
        </div>

        <div className="flex flex-col items-end">
          <span className="font-manrope text-2xl sm:text-[28px] font-extrabold text-[#FD640F] leading-tight">
            ৳{formatPrice(totalPayable)}
          </span>
          {originalSubtotal > totalPayable && (
            <span className="text-xs text-[#747878] line-through leading-none">
              ৳{formatPrice(originalSubtotal)}
            </span>
          )}
        </div>
      </div>

      {/* Pay Now Button */}
      <button
        type="button"
        disabled={isSubmitting || items.length === 0}
        onClick={onPayNow}
        className="w-full h-14 rounded-[12px] bg-[#FD640F] hover:bg-[#ea580c] active:scale-[0.99] disabled:opacity-50 disabled:cursor-not-allowed text-white font-plus-jakarta-sans text-sm sm:text-base font-bold shadow-[0px_2px_4px_-2px_rgba(0,0,0,0.1),0px_4px_6px_-1px_rgba(0,0,0,0.1)] transition-all flex items-center justify-center gap-2 cursor-pointer shrink-0 mt-1"
      >
        <span>
          {isSubmitting ? "..." : t("payNow", { amount: formatPrice(totalPayable) })}
        </span>
        <ArrowRight className="size-4 shrink-0" aria-hidden="true" />
      </button>

      {/* Security note */}
      <div className="flex items-center justify-center gap-1.5 text-center text-[11px] text-[#747878]">
        <Lock className="size-3.5 text-[#027A48] shrink-0" />
        <span>{t("secureProcessed")}</span>
      </div>

      {/* Instant Notification Card */}
      <div className="rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/70 text-center flex flex-col items-center gap-1 mt-1">
        <div className="flex items-center gap-1.5 font-bold text-xs text-[#1B1C1A]">
          <GraduationCap className="size-4 text-[#FE6510]" />
          <span>{t("instantEnrollmentTitle")}</span>
        </div>
        <p className="text-[11px] text-[#747878] leading-relaxed">
          {t("instantEnrollmentDesc")}
        </p>
      </div>
    </div>
  );
}
