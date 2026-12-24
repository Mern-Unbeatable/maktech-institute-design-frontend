"use client";

import { MessageCircleQuestion, UserPlus } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { safeNextPath } from "../safeNextPath";

import { AuthProvider } from "../context/AuthContext";
import { AuthSplitLayout } from "./AuthSplitLayout";
import { LoginForm } from "./LoginForm";

export interface LoginViewProps {
  className?: string;
}

function LoginContent({ className }: LoginViewProps) {
  const t = useTranslations("loginPage");
  const searchParams = useSearchParams();
  const nextPath = safeNextPath(searchParams.get("next"));
  const signupHref = nextPath ? `/signup?next=${encodeURIComponent(nextPath)}` : "/signup";

  return (
    <AuthSplitLayout
      className={className}
      imageSrc="/images/about/story-mentorship.jpg"
      imageAlt={t("panel.imageAlt")}
      imageClassName="object-[68%_center]"
      panelTitle={t("panel.title")}
      panelDescription={t("panel.description")}
    >
      <div className="inline-flex items-center gap-2 rounded-full border border-brand-action/30 bg-brand-action/10 px-4 py-1 text-xs font-bold tracking-wider text-brand-action uppercase sm:text-sm">
        <span className="size-2 animate-pulse rounded-full bg-brand-action" />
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

      <div className="mt-6 w-full rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-[0px_4px_30px_rgba(0,0,0,0.03)] sm:mt-7 sm:rounded-[24px] sm:p-8 xl:mt-4 xl:p-6">
        <LoginForm />

        <div className="mt-6 flex flex-col items-center gap-2.5 border-t border-neutral-200/70 pt-5 text-center text-xs sm:mt-7 sm:gap-3 sm:text-sm xl:mt-4 xl:gap-2 xl:pt-4">
          <div className="flex items-center gap-1.5 font-plus-jakarta-sans text-neutral-600">
            <UserPlus className="size-4 text-brand-action" />
            <span>{t("footer.noAccount")}</span>
            <Link
              href={signupHref}
              className="font-bold text-brand-action underline-offset-2 transition-colors hover:text-brand-action-hover hover:underline"
            >
              {t("footer.signUpCta")}
            </Link>
          </div>

          <div className="flex items-center gap-1.5 font-plus-jakarta-sans text-xs text-neutral-500">
            <MessageCircleQuestion className="size-3.5 text-neutral-400" />
            <span>{t("footer.needHelp")}</span>
            <Link
              href="/help"
              className="font-semibold text-neutral-700 transition-colors hover:text-brand-action"
            >
              {t("footer.supportLink")}
            </Link>
          </div>
        </div>
      </div>
    </AuthSplitLayout>
  );
}

export function LoginView({ className }: LoginViewProps) {
  return (
    <AuthProvider>
      <LoginContent className={className} />
    </AuthProvider>
  );
}
