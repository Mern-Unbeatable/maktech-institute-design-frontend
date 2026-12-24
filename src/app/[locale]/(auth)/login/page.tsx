import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { LoginView } from "@/features/auth";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface LoginPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LoginPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: locale === "bn" ? "লগইন — ম্যাকটেক ইনস্টিটিউট" : "Sign In — MAKTECH Institute",
    description:
      locale === "bn"
        ? "ম্যাকটেক ইনস্টিটিউট শিক্ষার্থী ও ফ্যাকাল্টি পোর্টালে লগইন করুন।"
        : "Sign in to your MAKTECH Institute student LMS, instructor portal, affiliate center, or admin console.",
    pathname: "/login",
    locale,
  });
}

export default async function LoginPage({ params }: LoginPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense>
      <LoginView />
    </Suspense>
  );
}
