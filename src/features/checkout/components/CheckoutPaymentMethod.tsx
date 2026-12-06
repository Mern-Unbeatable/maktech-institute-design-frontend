"use client";

import { CreditCard, ShieldCheck, Smartphone } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

import type { MobileBankingProvider, PaymentMethodType } from "../types";

export interface CheckoutPaymentMethodProps {
  selectedMethod: PaymentMethodType;
  onSelectMethod: (method: PaymentMethodType) => void;
  selectedProvider: MobileBankingProvider;
  onSelectProvider: (provider: MobileBankingProvider) => void;
  className?: string;
}

/**
 * Step 2: Payment Method Selection translated directly from design screenshot:
 * - Circle step badge "2" + "Choose Your Payment Method" title
 * - 2 tabs: "Card", "Mobile Banking" (Active orange)
 * - Mobile Banking provider cards grid (bKash, Cashbaba, Pathao Pay, GPay, Tap, Ook Wallet)
 * - Accreditation disclaimer banner with ShieldCheck icon
 */
export function CheckoutPaymentMethod({
  selectedMethod,
  onSelectMethod,
  selectedProvider,
  onSelectProvider,
  className,
}: CheckoutPaymentMethodProps) {
  const t = useTranslations("checkout.payment");

  return (
    <div
      className={cn(
        "flex max-w-full min-w-0 flex-col gap-6 rounded-[16px] border border-neutral-100 bg-white p-5 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] sm:p-7",
        className,
      )}
    >
      {/* Step Header */}
      <div className="flex items-start gap-3">
        <span
          className="size-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
          aria-hidden="true"
        >
          2
        </span>
        <div className="flex flex-col gap-0.5">
          <h2 className="font-manrope text-base sm:text-lg font-bold text-[#1B1C1A] leading-snug">
            {t("title")}
          </h2>
          <p className="font-plus-jakarta-sans text-xs text-[#747878] leading-relaxed">
            {t("subtitle")}
          </p>
        </div>
      </div>

      {/* Payment Method Tabs (Card & Mobile Banking) */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        {/* Card Tab */}
        <button
          type="button"
          onClick={() => onSelectMethod("card")}
          className={cn(
            "h-14 rounded-[12px] flex items-center justify-center gap-2 px-3 transition-all cursor-pointer font-plus-jakarta-sans text-xs sm:text-[13px] font-semibold",
            selectedMethod === "card"
              ? "bg-[#FD640F] text-white shadow-sm"
              : "bg-[#F5F3F0] text-[#1B1C1A] hover:bg-[#eae8e5]",
          )}
        >
          <CreditCard className="size-4 shrink-0" aria-hidden="true" />
          <span>{t("tabCard")}</span>
        </button>

        {/* Mobile Banking Tab (Default Active) */}
        <button
          type="button"
          onClick={() => onSelectMethod("mobile_banking")}
          className={cn(
            "h-14 rounded-[12px] flex items-center justify-center gap-2 px-3 transition-all cursor-pointer font-plus-jakarta-sans text-xs sm:text-[13px] font-semibold",
            selectedMethod === "mobile_banking"
              ? "bg-[#FD640F] text-white shadow-sm"
              : "bg-[#F5F3F0] text-[#1B1C1A] hover:bg-[#eae8e5]",
          )}
        >
          <Smartphone className="size-4 shrink-0" aria-hidden="true" />
          <span>{t("tabMobile")}</span>
        </button>
      </div>

      {/* Provider Details based on Selected Tab */}
      {selectedMethod === "mobile_banking" && (
        <div className="flex flex-col gap-4">
          <p className="font-plus-jakarta-sans text-xs font-semibold text-[#1B1C1A]">
            {t("selectMobileProvider")}
          </p>

          {/* Providers Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
            {/* bKash */}
            <button
              type="button"
              onClick={() => onSelectProvider("bkash")}
              className={cn(
                "h-16 rounded-[12px] bg-white border flex items-center justify-center p-3 transition-all cursor-pointer",
                selectedProvider === "bkash"
                  ? "border-[#FE6510] border-2 shadow-xs ring-2 ring-[#FE6510]/15"
                  : "border-neutral-200 hover:border-neutral-300",
              )}
            >
              <div className="flex items-center gap-1.5">
                <span className="font-plus-jakarta-sans font-bold text-base text-[#D12053] tracking-tight">
                  bKash
                </span>
                <span className="inline-block size-3 bg-[#E2136E] rotate-45 transform" />
              </div>
            </button>

            {/* Cashbaba */}
            <button
              type="button"
              onClick={() => onSelectProvider("cashbaba")}
              className={cn(
                "h-16 rounded-[12px] bg-white border flex items-center justify-center p-3 transition-all cursor-pointer",
                selectedProvider === "cashbaba"
                  ? "border-[#FE6510] border-2 shadow-xs ring-2 ring-[#FE6510]/15"
                  : "border-neutral-200 hover:border-neutral-300",
              )}
            >
              <div className="flex items-center gap-1.5">
                <span className="size-5 rounded-full bg-[#00A3E0] flex items-center justify-center text-[10px] font-black text-white">
                  cb
                </span>
                <span className="font-plus-jakarta-sans font-bold text-sm text-[#00A3E0]">
                  cashbaba
                </span>
              </div>
            </button>

            {/* Pathao Pay */}
            <button
              type="button"
              onClick={() => onSelectProvider("pathao")}
              className={cn(
                "h-16 rounded-[12px] bg-white border flex items-center justify-center p-3 transition-all cursor-pointer",
                selectedProvider === "pathao"
                  ? "border-[#FE6510] border-2 shadow-xs ring-2 ring-[#FE6510]/15"
                  : "border-neutral-200 hover:border-neutral-300",
              )}
            >
              <div className="flex items-center gap-1.5">
                <div className="size-5 rounded-full border-2 border-[#1E6091] flex items-center justify-center">
                  <div className="size-2 rounded-full bg-[#1E6091]" />
                </div>
                <div className="flex flex-col text-left leading-none">
                  <span className="text-[11px] font-bold text-[#1E6091]">pathao</span>
                  <span className="text-[13px] font-black text-[#1E6091]">pay</span>
                </div>
              </div>
            </button>

            {/* GPay */}
            <button
              type="button"
              onClick={() => onSelectProvider("gpay")}
              className={cn(
                "h-16 rounded-[12px] bg-white border flex items-center justify-center p-3 transition-all cursor-pointer",
                selectedProvider === "gpay"
                  ? "border-[#FE6510] border-2 shadow-xs ring-2 ring-[#FE6510]/15"
                  : "border-neutral-200 hover:border-neutral-300",
              )}
            >
              <div className="flex items-center gap-1.5">
                <div className="grid grid-cols-2 gap-0.5 size-4.5">
                  <span className="bg-[#00A859] rounded-xs" />
                  <span className="bg-[#0072BC] rounded-xs" />
                  <span className="bg-[#F37023] rounded-xs" />
                  <span className="bg-[#ED1C24] rounded-xs" />
                </div>
                <span className="font-plus-jakarta-sans font-bold text-sm text-[#1B1C1A]">
                  gpay
                </span>
              </div>
            </button>

            {/* Tap */}
            <button
              type="button"
              onClick={() => onSelectProvider("tap")}
              className={cn(
                "h-16 rounded-[12px] bg-white border flex items-center justify-center p-3 transition-all cursor-pointer",
                selectedProvider === "tap"
                  ? "border-[#FE6510] border-2 shadow-xs ring-2 ring-[#FE6510]/15"
                  : "border-neutral-200 hover:border-neutral-300",
              )}
            >
              <div className="flex items-center gap-1.5">
                <span className="size-5 rounded-full bg-gradient-to-tr from-[#ED1C24] to-[#F15A24] flex items-center justify-center text-[10px] font-bold text-white">
                  t
                </span>
                <span className="font-plus-jakarta-sans font-black text-sm text-[#ED1C24]">
                  tap
                </span>
              </div>
            </button>

            {/* Ook Wallet */}
            <button
              type="button"
              onClick={() => onSelectProvider("ook_wallet")}
              className={cn(
                "h-16 rounded-[12px] bg-white border flex items-center justify-center p-3 transition-all cursor-pointer",
                selectedProvider === "ook_wallet"
                  ? "border-[#FE6510] border-2 shadow-xs ring-2 ring-[#FE6510]/15"
                  : "border-neutral-200 hover:border-neutral-300",
              )}
            >
              <div className="flex flex-col items-center leading-none">
                <span className="font-plus-jakarta-sans font-extrabold text-sm text-[#ED1C24]">
                  ook
                </span>
                <span className="text-[9px] font-bold text-[#444748]">
                  wallet
                </span>
              </div>
            </button>
          </div>
        </div>
      )}

      {/* Disclaimers & Security Box */}
      <div className="rounded-[12px] bg-[#F5F3F0]/80 p-3.5 sm:p-4 border border-neutral-200/60 flex items-start gap-3">
        <ShieldCheck className="size-4.5 text-[#027A48] shrink-0 mt-0.5" aria-hidden="true" />
        <p className="font-plus-jakarta-sans text-[11px] sm:text-xs text-[#444748] leading-relaxed">
          {t("disclaimer")}
        </p>
      </div>
    </div>
  );
}
