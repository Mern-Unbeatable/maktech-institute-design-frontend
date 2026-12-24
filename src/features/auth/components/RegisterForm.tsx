"use client";

import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail, Phone, User } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { useAuth } from "../context/AuthContext";
import { safeNextPath } from "../safeNextPath";
import type { RegisterCredentialsDto } from "../types";

const BD_MOBILE_PREFIX = "01";
const BD_MOBILE_PATTERN = /^01\d{9}$/;
const INPUT_CLASS =
  "h-11 sm:h-12 xl:h-10 w-full rounded-[10px] bg-[#FAF8F5] border border-neutral-200/80 pl-10 pr-3.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-[#1B1C1A] placeholder:text-[#9E9E9E] focus:bg-white focus:border-[#FE6510] focus:outline-none focus:ring-1 focus:ring-[#FE6510] transition-colors";

function normalizeBdMobileInput(value: string): string {
  let digits = value.replace(/\D/g, "");
  if (digits.startsWith(BD_MOBILE_PREFIX)) {
    return digits.slice(0, 11);
  }
  if (digits.startsWith("0")) {
    digits = digits.slice(1);
  }
  return `${BD_MOBILE_PREFIX}${digits}`.slice(0, 11);
}

export interface RegisterFormProps {
  className?: string;
  onSuccess?: (redirectTo: string) => void;
}

/**
 * Student registration form — same field chrome as LoginForm, minimal fields only.
 * LAYOUT: Vertical stack — name, email, phone (01…), password, confirm → orange CTA.
 */
export function RegisterForm({ className, onSuccess }: RegisterFormProps) {
  const t = useTranslations("registerPage.form");
  const router = useRouter();
  const searchParams = useSearchParams();
  const { register, activeAction } = useAuth();
  const nextPath = safeNextPath(searchParams.get("next"));

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState(BD_MOBILE_PREFIX);
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const isSubmitting = activeAction === "register";

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const name = fullName.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();

    if (!name) {
      setErrorMessage(t("errors.nameRequired"));
      return;
    }
    if (!trimmedEmail) {
      setErrorMessage(t("errors.emailRequired"));
      return;
    }
    if (trimmedPhone === BD_MOBILE_PREFIX || trimmedPhone.length !== 11) {
      setErrorMessage(
        trimmedPhone === BD_MOBILE_PREFIX
          ? t("errors.phoneRequired")
          : t("errors.phoneInvalid"),
      );
      return;
    }
    if (!BD_MOBILE_PATTERN.test(trimmedPhone)) {
      setErrorMessage(t("errors.phoneInvalid"));
      return;
    }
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

    try {
      const credentials: RegisterCredentialsDto = {
        fullName: name,
        email: trimmedEmail,
        phone: trimmedPhone,
        password,
      };
      const response = await register(credentials);
      if (response.success) {
        const redirectTo = nextPath ?? response.redirectTo;
        if (onSuccess) {
          onSuccess(redirectTo);
        } else {
          router.push(redirectTo);
        }
      } else {
        setErrorMessage(response.message ?? t("errors.generalFailure"));
      }
    } catch {
      setErrorMessage(t("errors.generalFailure"));
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={cn("flex flex-col gap-4 sm:gap-5 xl:gap-2.5", className)}
    >
      {errorMessage ? (
        <div
          role="alert"
          className="rounded-[10px] border border-red-200 bg-red-50/90 p-3.5 text-xs text-red-700 font-plus-jakarta-sans leading-relaxed"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-name"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] uppercase text-[#1B1C1A]"
        >
          {t("nameLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <User className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            required
            value={fullName}
            onChange={(event) => setFullName(event.target.value)}
            placeholder={t("namePlaceholder")}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-email"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] uppercase text-[#1B1C1A]"
        >
          {t("emailLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Mail className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            placeholder={t("emailPlaceholder")}
            className={INPUT_CLASS}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-phone"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] uppercase text-[#1B1C1A]"
        >
          {t("phoneLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Phone className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="register-phone"
            type="tel"
            inputMode="numeric"
            autoComplete="tel"
            required
            minLength={11}
            maxLength={11}
            value={phone}
            onChange={(event) =>
              setPhone(normalizeBdMobileInput(event.target.value))
            }
            placeholder={t("phonePlaceholder")}
            className={cn(INPUT_CLASS, "pr-3.5")}
          />
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="register-password"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] uppercase text-[#1B1C1A]"
        >
          {t("passwordLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="register-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            placeholder={t("passwordPlaceholder")}
            className={cn(INPUT_CLASS, "pr-11")}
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
          htmlFor="register-confirm-password"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] uppercase text-[#1B1C1A]"
        >
          {t("confirmPasswordLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Lock className="pointer-events-none absolute left-3.5 size-4 text-[#9E9E9E]" />
          <input
            id="register-confirm-password"
            type={showConfirmPassword ? "text" : "password"}
            autoComplete="new-password"
            required
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            placeholder={t("confirmPasswordPlaceholder")}
            className={cn(INPUT_CLASS, "pr-11")}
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

      <p className="font-plus-jakarta-sans text-[11px] leading-relaxed text-neutral-500">
        {t("termsHint")}
      </p>

      <button
        type="submit"
        disabled={isSubmitting || phone.length !== 11}
        className="group relative mt-1 flex h-11 sm:h-12 xl:h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-brand-action px-6 font-manrope text-sm font-bold text-white shadow-hero-cta transition-all duration-200 hover:bg-brand-action-hover active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>{t("submitting")}</span>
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
