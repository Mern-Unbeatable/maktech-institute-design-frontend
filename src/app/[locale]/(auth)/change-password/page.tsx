import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { ChangePasswordView } from "@/features/auth";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface ChangePasswordPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: ChangePasswordPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "পাসওয়ার্ড পরিবর্তন — ম্যাকটেক ইনস্টিটিউট"
        : "Change Password — MAKTECH Institute",
    description:
      locale === "bn"
        ? "আপনার অ্যাকাউন্টের জন্য নতুন পাসওয়ার্ড সেট করুন।"
        : "Set a new password for your MakTech Institute account.",
    pathname: "/change-password",
    locale,
  });
}

export default async function ChangePasswordPage({
  params,
}: ChangePasswordPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <ChangePasswordView />;
}
