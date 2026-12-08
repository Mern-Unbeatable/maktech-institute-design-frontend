"use client";

import { ArrowRight, Eye, EyeOff, Loader2, Lock, Mail } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { useAuth } from "../context/AuthContext";
import type { LoginCredentialsDto } from "../types";

export interface LoginFormProps {
  className?: string;
  externalCredentials?: { email: string; password: string } | null;
  onSuccess?: (redirectTo: string) => void;
}

export function LoginForm({ className, externalCredentials, onSuccess }: LoginFormProps) {
  const t = useTranslations("loginPage.form");
  const router = useRouter();
  const { login, activeAction } = useAuth();

  const [email, setEmail] = useState(externalCredentials?.email ?? "");
  const [password, setPassword] = useState(externalCredentials?.password ?? "");
  const [prevExternal, setPrevExternal] = useState(externalCredentials);
  const [rememberMe, setRememberMe] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Sync external credentials when clicked from Demo role card without useEffect
  if (externalCredentials !== prevExternal) {
    setPrevExternal(externalCredentials);
    if (externalCredentials) {
      setEmail(externalCredentials.email);
      setPassword(externalCredentials.password);
      setErrorMessage(null);
    }
  }

  const isSubmitting = activeAction === "credentials";

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const trimmedEmail = email.trim();
    if (!trimmedEmail) {
      setErrorMessage(t("errors.emailRequired"));
      return;
    }

    if (!password) {
      setErrorMessage(t("errors.passwordRequired"));
      return;
    }

    try {
      const credentials: LoginCredentialsDto = {
        email: trimmedEmail,
        password,
        rememberMe,
      };

      const response = await login(credentials);
      if (response.success) {
        if (onSuccess) {
          onSuccess(response.redirectTo);
        } else {
          router.push(response.redirectTo);
        }
      } else {
        setErrorMessage(response.message ?? t("errors.invalidCredentials"));
      }
    } catch {
      setErrorMessage(t("errors.generalFailure"));
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn("flex flex-col gap-4 sm:gap-5", className)}>
      {/* Error Banner */}
      {errorMessage && (
        <div
          role="alert"
          className="rounded-[10px] border border-red-200 bg-red-50/90 p-3.5 text-xs text-red-700 font-plus-jakarta-sans leading-relaxed animate-in fade-in"
        >
          {errorMessage}
        </div>
      )}

      {/* Email Field */}
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor="login-email"
          className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] uppercase text-[#1B1C1A]"
        >
          {t("emailLabel")} <span className="text-[#FE6510]">*</span>
        </label>
        <div className="relative flex items-center">
          <Mail className="absolute left-3.5 size-4 text-[#9E9E9E] pointer-events-none" />
          <input
            id="login-email"
            type="email"
            autoComplete="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t("emailPlaceholder")}
            className="h-11 sm:h-12 w-full rounded-[10px] bg-[#FAF8F5] border border-neutral-200/80 pl-10 pr-3.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-[#1B1C1A] placeholder:text-[#9E9E9E] focus:bg-white focus:border-[#FE6510] focus:outline-none focus:ring-1 focus:ring-[#FE6510] transition-colors"
          />
        </div>
      </div>

      {/* Password Field */}
      <div className="flex flex-col gap-1.5">
        <div className="flex items-center justify-between">
          <label
            htmlFor="login-password"
            className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] uppercase text-[#1B1C1A]"
          >
            {t("passwordLabel")} <span className="text-[#FE6510]">*</span>
          </label>
          <Link
            href="/help"
            className="font-plus-jakarta-sans text-xs font-semibold text-[#FE6510] hover:text-[#EA580C] hover:underline transition-colors"
          >
            {t("forgotPassword")}
          </Link>
        </div>
        <div className="relative flex items-center">
          <Lock className="absolute left-3.5 size-4 text-[#9E9E9E] pointer-events-none" />
          <input
            id="login-password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t("passwordPlaceholder")}
            className="h-11 sm:h-12 w-full rounded-[10px] bg-[#FAF8F5] border border-neutral-200/80 pl-10 pr-11 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-[#1B1C1A] placeholder:text-[#9E9E9E] focus:bg-white focus:border-[#FE6510] focus:outline-none focus:ring-1 focus:ring-[#FE6510] transition-colors"
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-3.5 p-1 text-[#9E9E9E] hover:text-[#1B1C1A] transition-colors focus:outline-none"
            aria-label={showPassword ? t("hidePassword") : t("showPassword")}
          >
            {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
          </button>
        </div>
      </div>

      {/* Remember Me Option */}
      <div className="flex items-center justify-between pt-0.5">
        <label className="flex items-center gap-2 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="size-4 rounded border-neutral-300 text-[#FE6510] focus:ring-[#FE6510] accent-[#FE6510]"
          />
          <span className="font-plus-jakarta-sans text-xs font-medium text-neutral-600">
            {t("rememberMe")}
          </span>
        </label>
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group relative mt-1 flex h-11 sm:h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-brand-action px-6 font-manrope text-sm font-bold text-white shadow-hero-cta transition-all duration-200 hover:bg-brand-action-hover active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>{t("signingIn")}</span>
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
