"use client";

import { ArrowRight, Loader2, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { requestPasswordReset } from "../passwordResetApi";
import { savePasswordResetEmail } from "../passwordResetSession";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export interface PasswordResetFormProps {
  className?: string;
}

export function PasswordResetForm({ className }: PasswordResetFormProps) {
  const t = useTranslations("passwordResetPage.form");
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) {
      setErrorMessage(t("errors.emailRequired"));
      return;
    }
    if (!EMAIL_PATTERN.test(trimmedEmail)) {
      setErrorMessage(t("errors.emailInvalid"));
      return;
    }

    setIsSubmitting(true);
    try {
      await requestPasswordReset(trimmedEmail);
      savePasswordResetEmail(trimmedEmail);
      router.push("/otp");
    } catch {
      setErrorMessage(t("errors.requestFailed"));
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-4 sm:gap-5 xl:gap-3", className)}
    >
      {errorMessage ? (
        <div
          role="alert"
          className="rounded-[10px] border border-red-200 bg-red-50/90 p-3.5 font-plus-jakarta-sans text-xs leading-relaxed text-red-700"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="password-reset-email"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] text-[#1B1C1A] uppercase"
        >
          {t("emailLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Mail className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="password-reset-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t("emailPlaceholder")}
            className="h-11 w-full rounded-[10px] border border-neutral-200/80 bg-[#FAF8F5] pr-3.5 pl-10 font-plus-jakarta-sans text-xs font-medium text-[#1B1C1A] transition-colors placeholder:text-[#9E9E9E] focus:border-[#FE6510] focus:bg-white focus:ring-1 focus:ring-[#FE6510] focus:outline-none sm:h-12 sm:text-sm xl:h-10"
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting}
        className="group relative mt-1 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-brand-action px-6 font-manrope text-sm font-bold text-white shadow-hero-cta transition-all duration-200 hover:bg-brand-action-hover active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 sm:h-12 xl:h-10"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>{t("sending")}</span>
          </>
        ) : (
          <>
            <span>{t("submitButton")}</span>
            <ArrowRight className="size-4 transition-transform duration-200 group-hover:translate-x-1" />
          </>
        )}
      </button>
    </form>
  );
}
