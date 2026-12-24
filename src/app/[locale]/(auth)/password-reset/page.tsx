import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { PasswordResetView } from "@/features/auth";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface PasswordResetPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: PasswordResetPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "পাসওয়ার্ড রিসেট — ম্যাকটেক ইনস্টিটিউট"
        : "Password Reset — MAKTECH Institute",
    description:
      locale === "bn"
        ? "পাসওয়ার্ড রিসেট করতে আপনার অ্যাকাউন্টের ইমেইল দিন।"
        : "Enter your account email to start resetting your password.",
    pathname: "/password-reset",
    locale,
  });
}

export default async function PasswordResetPage({
  params,
}: PasswordResetPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <PasswordResetView />;
}
