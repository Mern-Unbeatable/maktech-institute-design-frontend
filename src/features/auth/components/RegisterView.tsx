"use client";

import { LogIn, MessageCircleQuestion } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { safeNextPath } from "../safeNextPath";

import { AuthProvider } from "../context/AuthContext";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { RegisterForm } from "./RegisterForm";

export interface RegisterViewProps {
  className?: string;
}

function RegisterContent({ className }: RegisterViewProps) {
  const t = useTranslations("registerPage");
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const loginHref = nextPath ? `/login?next=${encodeURIComponent(nextPath)}` : "/login";

  return (
    <AuthSplitLayout
      className={className}
      imageSrc="/images/about/about-hero.jpg"
      imageAlt={t("panel.imageAlt")}
      imageClassName="object-[center_62%]"
      panelTitle={t("panel.title")}
      panelDescription={t("panel.description")}
    >
      <div className="border-brand-action/30 bg-brand-action/10 text-brand-action inline-flex items-center gap-2 rounded-full border px-4 py-1 text-xs font-bold tracking-wider uppercase sm:text-sm">
        <span className="bg-brand-action size-2 animate-pulse rounded-full" />
        <span>{t("badge")}</span>
      </div>

      <div className="mt-4 sm:mt-5 xl:mt-3">
        <h1 className="font-manrope text-2xl font-extrabold text-neutral-900 sm:text-3xl xl:text-[1.75rem]">
          {t("title")}
        </h1>
        <p className="font-plus-jakarta-sans mt-2.5 text-xs leading-relaxed text-neutral-600 sm:text-sm xl:mt-1.5">
          {t("description")}
        </p>
      </div>

      <div className="mt-6 w-full rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-[0px_4px_30px_rgba(0,0,0,0.03)] sm:mt-7 sm:rounded-[24px] sm:p-8 xl:mt-4 xl:p-5">
        <RegisterForm />

        <div className="mt-6 flex flex-col items-center gap-2.5 border-t border-neutral-200/70 pt-5 text-center text-xs sm:mt-7 sm:gap-3 sm:text-sm xl:mt-3 xl:gap-1.5 xl:pt-3">
          <div className="font-plus-jakarta-sans flex items-center gap-1.5 text-neutral-600">
            <LogIn className="text-brand-action size-4" />
            <span>{t("footer.hasAccount")}</span>
            <Link
              href={loginHref}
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
    </AuthSplitLayout>
  );
}

export function RegisterView({ className }: RegisterViewProps) {
  return (
    <AuthProvider>
      <RegisterContent className={className} />
    </AuthProvider>
  );
}
