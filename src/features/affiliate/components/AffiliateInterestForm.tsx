"use client";

import {
  CheckCircle2,
  FileEdit,
  Loader2,
  Mail,
  Phone,
  Play,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import {
  AffiliateFormDataDto,
  AffiliateInterestSubmissionDto,
  AffiliateSubmissionResponseDto,
} from "../types";

export interface AffiliateInterestFormProps {
  data: AffiliateFormDataDto;
  onSubmitAction?: (
    values: AffiliateInterestSubmissionDto,
  ) => Promise<AffiliateSubmissionResponseDto>;
  className?: string;
}

export function AffiliateInterestForm({
  data,
  onSubmitAction,
  className,
}: AffiliateInterestFormProps) {
  const t = useTranslations("affiliatePage.form");

  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [emailAddress, setEmailAddress] = useState("");

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!fullName.trim() || !phoneNumber.trim() || !emailAddress.trim()) {
      setErrorMessage("Please complete all required fields.");
      return;
    }

    setIsSubmitting(true);

    try {
      if (onSubmitAction) {
        await onSubmitAction({
          fullName: fullName.trim(),
          phoneNumber: phoneNumber.trim(),
          emailAddress: emailAddress.trim(),
        });
      } else {
        // Fallback simulate submission delay
        await new Promise((resolve) => setTimeout(resolve, 600));
      }
      setIsSubmitted(true);
    } catch {
      setErrorMessage(
        "Failed to submit your interest. Please check your connection and try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setFullName("");
    setPhoneNumber("");
    setEmailAddress("");
    setIsSubmitted(false);
    setErrorMessage(null);
  };

  return (
    <Section
      as="section"
      id="interest-form"
      className={cn("bg-[#FAF8F5] pb-16 sm:pb-24 pt-4 sm:pt-8", className)}
    >
      <Container>
        {/* Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          {/* Eyebrow Badge Pill */}
          <div className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#FFDBCD] text-[#A53C00] text-[11px] sm:text-xs font-semibold tracking-wide shadow-sm">
            <FileEdit className="size-3.5" aria-hidden="true" />
            <span>{data.badge || t("badge")}</span>
          </div>

          {/* Heading */}
          <h2 className="font-manrope text-2xl sm:text-3xl lg:text-[36px] font-bold text-[#1B1C1A] mt-3 tracking-tight leading-tight">
            {data.title || t("title")}
          </h2>

          {/* Subtitle */}
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-600 mt-2.5 max-w-xl leading-relaxed">
            {data.description || t("subtitle")}
          </p>
        </div>

        {/* Form Card */}
        <div className="max-w-4xl mx-auto mt-8 sm:mt-10 rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-10 border border-neutral-200/80 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] font-plus-jakarta-sans">
          {isSubmitted ? (
            /* Success State */
            <div className="py-6 sm:py-8 text-center animate-in fade-in zoom-in-95 duration-200">
              <div className="size-14 rounded-full bg-[#D1FADF] flex items-center justify-center mx-auto text-[#027A48]">
                <CheckCircle2 className="size-8" aria-hidden="true" />
              </div>
              <h3 className="font-manrope text-xl sm:text-2xl font-bold text-[#054F31] mt-4">
                {t("successTitle")}
              </h3>
              <p className="text-xs sm:text-sm text-[#05603A] mt-2 max-w-md mx-auto leading-relaxed">
                {t("successDesc")}
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 inline-flex items-center justify-center rounded-[10px] bg-[#FD640F] hover:bg-[#e05609] text-white px-5 py-2.5 text-xs font-semibold shadow-sm transition-all cursor-pointer"
              >
                {t("submitAnother")}
              </button>
            </div>
          ) : (
            /* Interactive Form */
            <form onSubmit={handleSubmit} noValidate>
              {errorMessage && (
                <div className="mb-5 rounded-[10px] bg-red-50 border border-red-200 p-3 text-xs font-medium text-red-700">
                  {errorMessage}
                </div>
              )}

              {/* Row 1: Full Name & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="affiliate-full-name"
                    className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                  >
                    {t("nameLabel")} <span className="text-[#FD640F]">*</span>
                  </label>
                  <div className="relative flex items-center h-12 rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                    <User
                      className="size-4 text-neutral-400 shrink-0 mr-2.5"
                      aria-hidden="true"
                    />
                    <input
                      id="affiliate-full-name"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={t("namePlaceholder")}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="affiliate-phone-number"
                    className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                  >
                    {t("phoneLabel")} <span className="text-[#FD640F]">*</span>
                  </label>
                  <div className="relative flex items-center h-12 rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                    <Phone
                      className="size-4 text-neutral-400 shrink-0 mr-2.5"
                      aria-hidden="true"
                    />
                    <input
                      id="affiliate-phone-number"
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder={t("phonePlaceholder")}
                      className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Row 2: Email Address (Full Width) */}
              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="affiliate-email-address"
                  className="block text-xs font-semibold text-[#1B1C1A] mb-1.5"
                >
                  {t("emailLabel")} <span className="text-[#FD640F]">*</span>
                </label>
                <div className="relative flex items-center h-12 rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:bg-white focus-within:ring-2 focus-within:ring-[#FD640F]/10 transition-all">
                  <Mail
                    className="size-4 text-neutral-400 shrink-0 mr-2.5"
                    aria-hidden="true"
                  />
                  <input
                    id="affiliate-email-address"
                    type="email"
                    required
                    value={emailAddress}
                    onChange={(e) => setEmailAddress(e.target.value)}
                    placeholder={t("emailPlaceholder")}
                    className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-6 w-full flex items-center justify-center gap-2 h-12 sm:h-13 rounded-[12px] bg-[#FD640F] hover:bg-[#e05609] active:scale-[0.99] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-xs sm:text-sm shadow-[0px_8px_22px_rgba(253,100,15,0.20)] transition-all cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="size-4 animate-spin" aria-hidden="true" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <span>{data.submitButtonText || t("submitButton")}</span>
                    <Play className="size-3.5 fill-current ml-1" aria-hidden="true" />
                  </>
                )}
              </button>

              {/* Disclaimer */}
              <p className="text-[11px] sm:text-xs text-neutral-500 text-center mt-4 sm:mt-5 leading-relaxed max-w-2xl mx-auto">
                {data.disclaimer || t("disclaimer")}
              </p>
            </form>
          )}
        </div>
      </Container>
    </Section>
  );
}

