"use client";

import { LogIn, MessageCircleQuestion } from "lucide-react";
import { useTranslations } from "next-intl";

import { Container, Section } from "@/components/common";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { AuthProvider } from "../context/AuthContext";
import { RegisterForm } from "./RegisterForm";

export interface RegisterViewProps {
  className?: string;
}

/**
 * Student registration page — mirrors LoginView chrome without demo roles.
 * LAYOUT: `#FAF8F5` section → badge → title → white card (`max-w-xl`) → form → footer links.
 */
function RegisterContent({ className }: RegisterViewProps) {
  const t = useTranslations("registerPage");

  return (
    <Section
      as="main"
      className={cn(
        "flex min-h-[calc(100vh-140px)] flex-col justify-center bg-[#FAF8F5] py-10 sm:py-14 lg:py-16",
        className,
      )}
    >
      <Container className="flex flex-col items-center">
        <div className="border-brand-action/30 bg-brand-action/10 text-brand-action inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-bold tracking-wider uppercase sm:text-sm">
          <span className="bg-brand-action size-2 animate-pulse rounded-full" />
          <span>{t("badge")}</span>
        </div>

        <div className="mt-4 max-w-xl text-center sm:mt-5">
          <h1 className="font-manrope text-2xl font-extrabold text-neutral-900 sm:text-3xl lg:text-4xl">
            {t("title")}
          </h1>
          <p className="font-plus-jakarta-sans mt-2.5 text-xs leading-relaxed text-neutral-600 sm:text-sm lg:text-base">
            {t("description")}
          </p>
        </div>

        <div className="mt-7 w-full max-w-xl rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-[0px_4px_30px_rgba(0,0,0,0.03)] sm:mt-8 sm:rounded-[24px] sm:p-9">
          <RegisterForm />

          <div className="mt-6 flex flex-col items-center gap-2.5 border-t border-neutral-200/70 pt-5 text-center text-xs sm:mt-7 sm:gap-3 sm:text-sm">
            <div className="font-plus-jakarta-sans flex items-center gap-1.5 text-neutral-600">
              <LogIn className="text-brand-action size-4" />
              <span>{t("footer.hasAccount")}</span>
              <Link
                href="/login"
                className="text-brand-action hover:text-brand-action-hover font-bold underline-offset-2 transition-colors hover:underline"
              >
                {t("footer.signInCta")}
              </Link>
            </div>

            <div className="font-plus-jakarta-sans flex items-center gap-1.5 text-xs text-neutral-500">
              <MessageCircleQuestion className="size-3.5 text-neutral-400" />
              <span>{t("footer.needHelp")}</span>
              <Link
                href="/help"
                className="hover:text-brand-action font-semibold text-neutral-700 transition-colors"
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

export function RegisterView({ className }: RegisterViewProps) {
  return (
    <AuthProvider>
      <RegisterContent className={className} />
    </AuthProvider>
  );
}
