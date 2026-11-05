"use client";

import { CheckCircle2, ChevronDown, Layers, Loader2, Lock, Mail, Phone, Send, ShieldCheck, User } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface ContactFormValues {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
  subject: string;
  message: string;
  consent: boolean;
}

export interface ContactFormProps {
  /** Optional custom badge text */
  badge?: string;
  /** Optional custom form title */
  title?: string;
  /** Optional custom subtitle */
  subtitle?: string;
  /** Optional custom subject options */
  subjects?: Array<{ label: string; value: string }>;
  /** Custom submit handler */
  onSubmit?: (values: ContactFormValues) => Promise<void> | void;
  /** Optional custom outer class name */
  className?: string;
}

export function ContactForm({
  badge,
  title,
  subtitle,
  subjects,
  onSubmit,
  className,
}: ContactFormProps) {
  const t = useTranslations("contactPage.form");

  const [values, setValues] = useState<ContactFormValues>({
    fullName: "",
    phoneNumber: "",
    emailAddress: "",
    subject: "",
    message: "",
    consent: true,
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const defaultSubjects = subjects ?? [
    { label: t("subjectOption1"), value: "fullstack_cohort" },
    { label: t("subjectOption2"), value: "digital_marketing" },
    { label: t("subjectOption3"), value: "cloud_devops" },
    { label: t("subjectOption4"), value: "ui_ux_design" },
    { label: t("subjectOption5"), value: "corporate_training" },
    { label: t("subjectOption6"), value: "admissions_fee" },
    { label: t("subjectOption7"), value: "general_query" },
  ];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!values.fullName.trim() || !values.phoneNumber.trim() || !values.emailAddress.trim() || !values.message.trim()) {
      setErrorMessage("Please fill in all required fields.");
      return;
    }

    setIsSubmitting(true);
    try {
      if (onSubmit) {
        await onSubmit(values);
      } else {
        // Default simulated network delay
        await new Promise((resolve) => setTimeout(resolve, 800));
      }
      setIsSubmitted(true);
    } catch {
      setErrorMessage("Failed to send message. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const resetForm = () => {
    setValues({
      fullName: "",
      phoneNumber: "",
      emailAddress: "",
      subject: "",
      message: "",
      consent: true,
    });
    setIsSubmitted(false);
    setErrorMessage(null);
  };

  return (
    <div
      className={cn(
        "rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-8 lg:p-10 shadow-[0px_4px_25px_rgba(0,0,0,0.05)] border border-neutral-200/80 font-plus-jakarta-sans",
        className,
      )}
    >
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4 flex-wrap pb-1">
        <span className="text-[11px] font-bold uppercase tracking-[1.8px] text-[#FD640F]">
          {badge ?? t("badge")}
        </span>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-[#027A48]">
          <Lock className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{t("secure")}</span>
        </div>
      </div>

      {/* Title & Subtitle */}
      <h2 className="font-manrope text-2xl sm:text-[32px] font-bold text-[#1B1C1A] mt-2 tracking-tight leading-snug">
        {title ?? t("title")}
      </h2>
      <p className="text-sm sm:text-[14.5px] text-[#555555] mt-2 leading-relaxed">
        {subtitle ?? t("subtitle")}
      </p>

      {/* Success Banner */}
      {isSubmitted ? (
        <div className="mt-8 rounded-[16px] bg-[#ECFDF3] border border-[#A6F4C5] p-6 sm:p-8 text-center animate-in fade-in zoom-in-95 duration-200">
          <div className="size-14 rounded-full bg-[#D1FADF] flex items-center justify-center mx-auto text-[#027A48]">
            <CheckCircle2 className="size-8" aria-hidden="true" />
          </div>
          <h3 className="font-manrope text-xl font-bold text-[#054F31] mt-4">
            {t("successTitle")}
          </h3>
          <p className="text-sm text-[#05603A] mt-2 max-w-md mx-auto">
            {t("successDesc")}
          </p>
          <button
            type="button"
            onClick={resetForm}
            className="mt-6 inline-flex items-center justify-center rounded-[10px] bg-[#027A48] hover:bg-[#05603A] text-white px-5 py-2.5 text-xs font-semibold transition-all cursor-pointer"
          >
            Send Another Inquiry
          </button>
        </div>
      ) : (
        /* Contact Form */
        <form onSubmit={handleSubmit} className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
          {errorMessage && (
            <div className="rounded-[10px] bg-red-50 border border-red-200 p-3 text-xs font-medium text-red-700">
              {errorMessage}
            </div>
          )}

          {/* Row 1: Full Name & Phone Number */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-full-name" className="block text-xs font-semibold text-[#1B1C1A] mb-1.5">
                {t("nameLabel")} <span className="text-[#FD640F]">*</span>
              </label>
              <div className="relative flex items-center h-12 rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:bg-white transition-all">
                <User className="size-4 text-neutral-400 shrink-0 mr-2.5" aria-hidden="true" />
                <input
                  id="contact-full-name"
                  type="text"
                  required
                  value={values.fullName}
                  onChange={(e) => setValues({ ...values, fullName: e.target.value })}
                  placeholder={t("namePlaceholder")}
                  className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-phone" className="block text-xs font-semibold text-[#1B1C1A] mb-1.5">
                {t("phoneLabel")} <span className="text-[#FD640F]">*</span>
              </label>
              <div className="relative flex items-center h-12 rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:bg-white transition-all">
                <Phone className="size-4 text-neutral-400 shrink-0 mr-2.5" aria-hidden="true" />
                <input
                  id="contact-phone"
                  type="tel"
                  required
                  value={values.phoneNumber}
                  onChange={(e) => setValues({ ...values, phoneNumber: e.target.value })}
                  placeholder={t("phonePlaceholder")}
                  className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Row 2: Email Address & Inquiry Subject */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="contact-email" className="block text-xs font-semibold text-[#1B1C1A] mb-1.5">
                {t("emailLabel")} <span className="text-[#FD640F]">*</span>
              </label>
              <div className="relative flex items-center h-12 rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:bg-white transition-all">
                <Mail className="size-4 text-neutral-400 shrink-0 mr-2.5" aria-hidden="true" />
                <input
                  id="contact-email"
                  type="email"
                  required
                  value={values.emailAddress}
                  onChange={(e) => setValues({ ...values, emailAddress: e.target.value })}
                  placeholder={t("emailPlaceholder")}
                  className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="block text-xs font-semibold text-[#1B1C1A] mb-1.5">
                {t("subjectLabel")} <span className="text-[#FD640F]">*</span>
              </label>
              <div className="relative flex items-center h-12 rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 px-3.5 focus-within:border-[#FD640F] focus-within:bg-white transition-all">
                <Layers className="size-4 text-neutral-400 shrink-0 mr-2.5" aria-hidden="true" />
                <select
                  id="contact-subject"
                  value={values.subject}
                  onChange={(e) => setValues({ ...values, subject: e.target.value })}
                  className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] focus:outline-none cursor-pointer appearance-none pr-6"
                >
                  <option value="" disabled>
                    {t("subjectPlaceholder")}
                  </option>
                  {defaultSubjects.map((sub) => (
                    <option key={sub.value} value={sub.value}>
                      {sub.label}
                    </option>
                  ))}
                </select>
                <ChevronDown className="size-4 text-neutral-400 pointer-events-none absolute right-3.5" aria-hidden="true" />
              </div>
            </div>
          </div>

          {/* Row 3: Message Textarea */}
          <div>
            <label htmlFor="contact-message" className="block text-xs font-semibold text-[#1B1C1A] mb-1.5">
              {t("messageLabel")} <span className="text-[#FD640F]">*</span>
            </label>
            <div className="rounded-[10px] bg-[#F8F7F5] border border-neutral-200/90 p-3.5 focus-within:border-[#FD640F] focus-within:bg-white transition-all">
              <textarea
                id="contact-message"
                required
                rows={4}
                value={values.message}
                onChange={(e) => setValues({ ...values, message: e.target.value })}
                placeholder={t("messagePlaceholder")}
                className="w-full bg-transparent text-xs sm:text-sm text-[#1B1C1A] placeholder:text-neutral-400 focus:outline-none resize-none leading-relaxed"
              />
            </div>
          </div>

          {/* Checkbox Consent */}
          <div className="flex items-start gap-2.5 pt-1">
            <input
              id="contact-consent"
              type="checkbox"
              checked={values.consent}
              onChange={(e) => setValues({ ...values, consent: e.target.checked })}
              className="mt-0.5 size-4 rounded border-neutral-300 text-[#FD640F] focus:ring-[#FD640F] cursor-pointer"
            />
            <label htmlFor="contact-consent" className="text-xs text-[#555555] leading-normal cursor-pointer select-none">
              {t("consent")}
            </label>
          </div>

          {/* Action Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3">
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[48px] sm:min-h-[52px] items-center justify-center rounded-[12px] bg-[#FD640F] hover:bg-[#e05609] active:scale-[0.98] text-white px-7 py-3 text-sm font-bold shadow-[0px_8px_20px_rgba(253,100,15,0.22)] transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed shrink-0"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin mr-2" aria-hidden="true" />
                  <span>{t("submittingButton")}</span>
                </>
              ) : (
                <>
                  <Send className="size-4 mr-2" aria-hidden="true" />
                  <span>{t("submitButton")}</span>
                </>
              )}
            </button>

            <div className="flex items-center gap-1.5 text-xs text-neutral-500">
              <ShieldCheck className="size-4 text-[#027A48] shrink-0" aria-hidden="true" />
              <span>{t("privacyNotice")}</span>
            </div>
          </div>
        </form>
      )}
    </div>
  );
}
