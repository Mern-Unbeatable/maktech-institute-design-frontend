"use client";

import { CreditCard, ShieldCheck, Smartphone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

import type { MobileBankingProvider, PaymentMethodType } from "../types";

const PROVIDER_LOGOS: Record<
  MobileBankingProvider,
  { en: string; bn: string; label: string }
> = {
  bkash: {
    en: "/payments/bkash.svg",
    bn: "/payments/bkash-bn.svg",
    label: "bKash",
  },
  nagad: {
    en: "/payments/nagad.png",
    bn: "/payments/nagad.png",
    label: "Nagad",
  },
  rocket: {
    en: "/payments/rocket.svg",
    bn: "/payments/rocket.svg",
    label: "Rocket",
  },
};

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
 * - Mobile Banking provider cards grid (bKash, Nagad, Rocket)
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
  const locale = useLocale();
  const logoLocale = locale === "bn" ? "bn" : "en";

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
          <div className="grid grid-cols-3 gap-3 sm:gap-3.5">
            {(Object.keys(PROVIDER_LOGOS) as MobileBankingProvider[]).map(
              (provider) => {
                const logo = PROVIDER_LOGOS[provider];

                return (
                  <button
                    key={provider}
                    type="button"
                    onClick={() => onSelectProvider(provider)}
                    aria-label={logo.label}
                    aria-pressed={selectedProvider === provider}
                    className={cn(
                      "h-[72px] rounded-[12px] bg-white border flex items-center justify-center px-2 py-2 transition-all cursor-pointer",
                      selectedProvider === provider
                        ? "border-[#FE6510] border-2 shadow-xs ring-2 ring-[#FE6510]/15"
                        : "border-neutral-200 hover:border-neutral-300",
                    )}
                  >
                    <img
                      src={logo[logoLocale]}
                      alt=""
                      className="max-h-12 w-full object-contain"
                    />
                  </button>
                );
              },
            )}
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
