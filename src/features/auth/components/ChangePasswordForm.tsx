"use client";

import { ArrowRight, Eye, EyeOff, Loader2, Lock } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { changePassword } from "../passwordResetApi";
import {
  clearPasswordResetSession,
  readPasswordResetEmail,
  readPasswordResetToken,
} from "../passwordResetSession";

const INPUT_CLASS =
  "h-11 sm:h-12 xl:h-10 w-full rounded-[10px] bg-[#FAF8F5] border border-neutral-200/80 pl-10 pr-11 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-[#1B1C1A] placeholder:text-[#9E9E9E] focus:bg-white focus:border-[#FE6510] focus:outline-none focus:ring-1 focus:ring-[#FE6510] transition-colors";

export interface ChangePasswordFormProps {
  className?: string;
}

export function ChangePasswordForm({ className }: ChangePasswordFormProps) {
  const t = useTranslations("changePasswordPage.form");
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const email = readPasswordResetEmail();
    const resetToken = readPasswordResetToken();
    if (!email) {
      router.replace("/password-reset");
      return;
    }
    if (!resetToken) {
      router.replace("/otp");
      return;
    }
    setReady(true);
  }, [router]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (!password) {
      setErrorMessage(t("errors.passwordRequired"));
      return;
    }
    if (password.length < 6) {
      setErrorMessage(t("errors.passwordTooShort"));
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage(t("errors.passwordMismatch"));
      return;
    }

    const resetToken = readPasswordResetToken();
    if (!resetToken) {
      router.replace("/otp");
      return;
    }

    setIsSubmitting(true);
    try {
      await changePassword(resetToken, password);
      clearPasswordResetSession();
      router.push("/login");
    } catch {
      setErrorMessage(t("errors.updateFailed"));
      setIsSubmitting(false);
    }
  };

  if (!ready) {
    return null;
  }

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
          htmlFor="change-password"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] text-[#1B1C1A] uppercase"
        >
          {t("passwordLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="change-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={t("passwordPlaceholder")}
            className={INPUT_CLASS}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 p-1 text-[#9E9E9E] transition-colors hover:text-[#1B1C1A] focus:outline-none"
            aria-label={showPassword ? t("hidePassword") : t("showPassword")}
          >
            {showPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="change-password-confirm"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] text-[#1B1C1A] uppercase"
        >
          {t("confirmPasswordLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="change-password-confirm"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder={t("confirmPasswordPlaceholder")}
            className={INPUT_CLASS}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-3.5 p-1 text-[#9E9E9E] transition-colors hover:text-[#1B1C1A] focus:outline-none"
            aria-label={
              showConfirmPassword ? t("hidePassword") : t("showPassword")
            }
          >
            {showConfirmPassword ? (
              <EyeOff className="size-4" />
            ) : (
              <Eye className="size-4" />
            )}
          </button>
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
            <span>{t("updating")}</span>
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
