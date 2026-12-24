"use client";

import { LogIn, MessageCircleQuestion } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";

import { AuthSplitLayout } from "./AuthSplitLayout";
import { ChangePasswordForm } from "./ChangePasswordForm";

export interface ChangePasswordViewProps {
  className?: string;
}

export function ChangePasswordView({ className }: ChangePasswordViewProps) {
  const t = useTranslations("changePasswordPage");

  return (
    <AuthSplitLayout
      className={className}
      imageSrc="/images/auth/change-password.jpg"
      imageAlt={t("panel.imageAlt")}
      imageClassName="object-[center_40%]"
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

      <div className="mt-6 w-full rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-[0px_4px_30px_rgba(0,0,0,0.03)] sm:mt-7 sm:rounded-[24px] sm:p-8 xl:mt-4 xl:p-6">
        <ChangePasswordForm />

        <div className="mt-6 flex flex-col items-center gap-2.5 border-t border-neutral-200/70 pt-5 text-center text-xs sm:mt-7 sm:gap-3 sm:text-sm xl:mt-4 xl:gap-2 xl:pt-4">
          <div className="font-plus-jakarta-sans flex items-center gap-1.5 text-neutral-600">
            <LogIn className="text-brand-action size-4" />
            <span>{t("footer.remembered")}</span>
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
    </AuthSplitLayout>
  );
}
