import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { RegisterView } from "@/features/auth";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface SignupPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: SignupPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "সাইন আপ — ম্যাকটেক ইনস্টিটিউট"
        : "Sign up — MAKTECH Institute",
    description:
      locale === "bn"
        ? "ম্যাকটেক ইনস্টিটিউটে শিক্ষার্থী অ্যাকাউন্ট তৈরি করুন — দ্রুত ও সহজ।"
        : "Create your MakTech Institute student account in under a minute.",
    pathname: "/signup",
    locale,
  });
}

export default async function SignupPage({ params }: SignupPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <Suspense>
      <RegisterView />
    </Suspense>
  );
}
