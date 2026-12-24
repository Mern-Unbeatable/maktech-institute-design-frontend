"use client";

import { ArrowRight, Loader2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { verifyPasswordResetOtp } from "../passwordResetApi";
import {
  readPasswordResetEmail,
  savePasswordResetToken,
} from "../passwordResetSession";

const OTP_LENGTH = 6;

export interface OtpFormProps {
  className?: string;
}

export function OtpForm({ className }: OtpFormProps) {
  const t = useTranslations("otpPage.form");
  const router = useRouter();
  const inputsRef = useRef<Array<HTMLInputElement | null>>([]);
  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [email, setEmail] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const storedEmail = readPasswordResetEmail();
    if (!storedEmail) {
      router.replace("/password-reset");
      return;
    }
    setEmail(storedEmail);
    inputsRef.current[0]?.focus();
  }, [router]);

  const otp = digits.join("");

  const updateDigit = (index: number, value: string) => {
    const nextDigit = value.replace(/\D/g, "").slice(-1);
    setDigits((current) => {
      const next = [...current];
      next[index] = nextDigit;
      return next;
    });
    if (nextDigit && index < OTP_LENGTH - 1) {
      inputsRef.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !digits[index] && index > 0) {
      inputsRef.current[index - 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, OTP_LENGTH);
    if (!pasted) return;

    const next = Array(OTP_LENGTH).fill("");
    pasted.split("").forEach((digit, index) => {
      next[index] = digit;
    });
    setDigits(next);
    inputsRef.current[Math.min(pasted.length, OTP_LENGTH) - 1]?.focus();
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    if (otp.length !== OTP_LENGTH) {
      setErrorMessage(t("errors.otpRequired"));
      return;
    }
    if (!email) {
      router.replace("/password-reset");
      return;
    }

    setIsSubmitting(true);
    try {
      const resetToken = await verifyPasswordResetOtp(email, otp);
      savePasswordResetToken(resetToken);
      router.push("/change-password");
    } catch {
      setErrorMessage(t("errors.otpInvalid"));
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

      {email ? (
        <p className="font-plus-jakarta-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
          {t("sentTo", { email })}
        </p>
      ) : null}

      <div className="flex flex-col gap-1.5">
        <p className="font-plus-jakarta-sans text-[11px] font-bold tracking-[0.5px] text-[#1B1C1A] uppercase">
          {t("otpLabel")} <span className="text-[#FE6510]">*</span>
        </p>
        <div className="flex items-center justify-center gap-2 sm:gap-2.5">
          {digits.map((digit, index) => (
            <input
              key={`otp-${index}`}
              ref={(element) => {
                inputsRef.current[index] = element;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? "one-time-code" : "off"}
              maxLength={1}
              value={digit}
              aria-label={t("digitLabel", { index: index + 1 })}
              onChange={(event) => updateDigit(index, event.target.value)}
              onKeyDown={(event) => handleKeyDown(index, event)}
              onPaste={handlePaste}
              className="size-11 shrink-0 rounded-[10px] border border-neutral-200/80 bg-[#FAF8F5] text-center font-manrope text-lg font-bold text-[#1B1C1A] transition-colors focus:border-[#FE6510] focus:bg-white focus:ring-1 focus:ring-[#FE6510] focus:outline-none sm:size-12"
            />
          ))}
        </div>
      </div>

      <button
        type="submit"
        disabled={isSubmitting || otp.length !== OTP_LENGTH}
        className="group relative mt-1 flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-brand-action px-6 font-manrope text-sm font-bold text-white shadow-hero-cta transition-all duration-200 hover:bg-brand-action-hover active:scale-[0.99] disabled:pointer-events-none disabled:opacity-60 sm:h-12 xl:h-10"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="size-4 animate-spin" />
            <span>{t("verifying")}</span>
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
