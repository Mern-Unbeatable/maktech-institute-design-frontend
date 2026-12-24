import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { OtpView } from "@/features/auth";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface OtpPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: OtpPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "OTP যাচাই — ম্যাকটেক ইনস্টিটিউট"
        : "Verify OTP — MAKTECH Institute",
    description:
      locale === "bn"
        ? "৬ সংখ্যার OTP লিখুন।"
        : "Enter the 6-digit OTP.",
    pathname: "/otp",
    locale,
  });
}

export default async function OtpPage({ params }: OtpPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return <OtpView />;
}
