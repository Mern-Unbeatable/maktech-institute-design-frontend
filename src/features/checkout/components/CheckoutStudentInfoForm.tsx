"use client";

import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

import type { StudentInfoDto } from "../types";

const BD_MOBILE_PREFIX = "01";

/** Keeps the `01` prefix locked; strips non-digits; caps at 11. */
export function normalizeCheckoutPhone(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith(BD_MOBILE_PREFIX)) {
    return digits.slice(0, 11);
  }
  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return `${BD_MOBILE_PREFIX}${digits}`.slice(0, 11);
}

export interface CheckoutStudentInfoFormProps {
  formData: StudentInfoDto;
  onChange: (field: keyof StudentInfoDto, value: string) => void;
  className?: string;
}

/**
 * Step 1: Student Information card translated directly from design screenshot:
 * - Circle step badge "1" + "Your Information" title
 * - Full name and Phone number side-by-side on desktop
 * - Email address full-width
 * - Detailed helper captions for certificate and LMS communication
 */
export function CheckoutStudentInfoForm({
  formData,
  onChange,
  className,
}: CheckoutStudentInfoFormProps) {
  const t = useTranslations("checkout.studentInfo");

  return (
    <div
      className={cn(
        "flex max-w-full min-w-0 flex-col gap-5 rounded-[16px] border border-neutral-100 bg-white p-5 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] sm:p-7",
        className,
      )}
    >
      {/* Step Header */}
      <div className="flex items-start gap-3">
        <span
          className="size-6 rounded-full bg-black text-white flex items-center justify-center text-xs font-bold shrink-0 mt-0.5"
          aria-hidden="true"
        >
          1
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

      {/* Form Fields */}
      <div className="flex flex-col gap-4">
        {/* Name and Phone Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          {/* Full Name */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="checkout-full-name"
              className="font-plus-jakarta-sans text-[11px] font-bold text-[#1B1C1A] uppercase tracking-[0.5px]"
            >
              {t("nameLabel")} <span className="text-[#FE6510]">*</span>
            </label>
            <input
              id="checkout-full-name"
              type="text"
              required
              value={formData.fullName}
              onChange={(e) => onChange("fullName", e.target.value)}
              placeholder={t("namePlaceholder")}
              className="h-11 w-full rounded-[10px] bg-[#FAF8F5] border border-neutral-200/80 px-3.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-[#1B1C1A] placeholder:text-[#9E9E9E] focus:bg-white focus:border-[#FE6510] focus:outline-none focus:ring-1 focus:ring-[#FE6510] transition-colors"
            />
            <p className="font-plus-jakarta-sans text-[11px] text-[#747878]">
              {t("nameHelp")}
            </p>
          </div>

          {/* Phone Number */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="checkout-phone-number"
              className="font-plus-jakarta-sans text-[11px] font-bold text-[#1B1C1A] uppercase tracking-[0.5px]"
            >
              {t("phoneLabel")} <span className="text-[#FE6510]">*</span>
            </label>
            <input
              id="checkout-phone-number"
              type="tel"
              inputMode="numeric"
              autoComplete="tel"
              required
              minLength={11}
              maxLength={11}
              value={formData.phoneNumber}
              onChange={(e) => onChange("phoneNumber", normalizeCheckoutPhone(e.target.value))}
              placeholder={t("phonePlaceholder")}
              className="h-11 w-full rounded-[10px] bg-[#FAF8F5] border border-neutral-200/80 px-3.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-[#1B1C1A] placeholder:text-[#9E9E9E] focus:bg-white focus:border-[#FE6510] focus:outline-none focus:ring-1 focus:ring-[#FE6510] transition-colors"
            />
            <p className="font-plus-jakarta-sans text-[11px] text-[#747878]">
              {t("phoneHelp")}
            </p>
          </div>
        </div>

        {/* Email Address */}
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="checkout-email-address"
            className="font-plus-jakarta-sans text-[11px] font-bold text-[#1B1C1A] uppercase tracking-[0.5px]"
          >
            {t("emailLabel")} <span className="text-[#FE6510]">*</span>
          </label>
          <input
            id="checkout-email-address"
            type="email"
            required
            value={formData.emailAddress}
            onChange={(e) => onChange("emailAddress", e.target.value)}
            placeholder={t("emailPlaceholder")}
            className="h-11 w-full rounded-[10px] bg-[#FAF8F5] border border-neutral-200/80 px-3.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-[#1B1C1A] placeholder:text-[#9E9E9E] focus:bg-white focus:border-[#FE6510] focus:outline-none focus:ring-1 focus:ring-[#FE6510] transition-colors"
          />
          <p className="font-plus-jakarta-sans text-[11px] text-[#747878]">
            {t("emailHelp")}
          </p>
        </div>
      </div>
    </div>
  );
}

