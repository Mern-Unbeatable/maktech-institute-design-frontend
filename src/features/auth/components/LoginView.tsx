"use client";

import { MessageCircleQuestion, UserPlus } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Container, Section } from "@/components/common";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { AuthProvider } from "../context/AuthContext";
import { DemoRoleSelector } from "./DemoRoleSelector";
import { LoginForm } from "./LoginForm";

export interface LoginViewProps {
  className?: string;
}

function LoginContent({ className }: LoginViewProps) {
  const t = useTranslations("loginPage");
  const [autofillData, setAutofillData] = useState<{
    email: string;
    password: string;
  } | null>(null);

  return (
    <Section
      as="main"
      className={cn(
        "min-h-[calc(100vh-140px)] bg-[#FAF8F5] py-10 sm:py-14 lg:py-16 flex flex-col justify-center",
        className,
      )}
    >
      <Container className="flex flex-col items-center">
        {/* Top Eyebrow Pill */}
        <div className="inline-flex items-center gap-2 rounded-full border border-brand-action/30 bg-brand-action/10 px-4 py-1 text-xs font-bold tracking-wider text-brand-action uppercase sm:text-sm">
          <span className="size-2 rounded-full bg-brand-action animate-pulse" />
          <span>{t("badge")}</span>
        </div>

        {/* Page Titles */}
        <div className="mt-4 max-w-xl text-center sm:mt-5">
          <h1 className="font-manrope text-2xl font-extrabold text-neutral-900 sm:text-3xl lg:text-4xl">
            {t("title")}
          </h1>
          <p className="font-plus-jakarta-sans mt-2.5 text-xs leading-relaxed text-neutral-600 sm:text-sm lg:text-base">
            {t("description")}
          </p>
        </div>

        {/* Main Login Card */}
        <div className="mt-7 w-full max-w-xl rounded-[20px] sm:rounded-[24px] border border-neutral-200/80 bg-white p-5 sm:p-9 shadow-[0px_4px_30px_rgba(0,0,0,0.03)] sm:mt-8">
          {/* Primary Form */}
          <LoginForm externalCredentials={autofillData} />

          {/* Divider */}
          <div className="relative my-6 flex items-center sm:my-7">
            <div className="w-full border-t border-neutral-200/80" />
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-3 font-plus-jakarta-sans font-semibold text-neutral-400">
                {t("divider")}
              </span>
            </div>
          </div>

          {/* 4 Demo Role Buttons Section */}
          <DemoRoleSelector
            onSelectCredentials={(creds) => setAutofillData(creds)}
          />

          {/* Card Footer: Sign Up & Help prompt */}
          <div className="mt-6 flex flex-col items-center gap-2.5 border-t border-neutral-200/70 pt-5 text-center text-xs sm:mt-7 sm:gap-3 sm:text-sm">
            <div className="flex items-center gap-1.5 text-neutral-600 font-plus-jakarta-sans">
              <UserPlus className="size-4 text-brand-action" />
              <span>{t("footer.noAccount")}</span>
              <Link
                href="/contact"
                className="font-bold text-brand-action hover:text-brand-action-hover hover:underline underline-offset-2 transition-colors"
              >
                {t("footer.signUpCta")}
              </Link>
            </div>

            <div className="flex items-center gap-1.5 text-neutral-500 font-plus-jakarta-sans text-xs">
              <MessageCircleQuestion className="size-3.5 text-neutral-400" />
              <span>{t("footer.needHelp")}</span>
              <Link
                href="/help"
                className="font-semibold text-neutral-700 hover:text-brand-action transition-colors"
              >
                {t("footer.supportLink")}
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

export function LoginView({ className }: LoginViewProps) {
  return (
    <AuthProvider>
      <LoginContent className={className} />
    </AuthProvider>
  );
}
