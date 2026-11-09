import { ArrowLeft, Home, Share2, TrendingUp } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { Container, Section } from "@/components/common";
import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface DashboardPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: DashboardPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: locale === "bn" ? "অ্যাফিলিয়েট ড্যাশবোর্ড — ম্যাকটেক" : "Affiliate Dashboard — MakTech Institute",
    description: "Track your referral links, conversion statistics and monthly commission earnings.",
    pathname: "/affiliate/dashboard",
    locale,
  });
}

export default async function AffiliateDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const account = DEMO_ACCOUNTS.affiliate;

  return (
    <Section as="main" className="min-h-[calc(100vh-140px)] bg-[#FAF8F5] py-12 sm:py-16">
      <Container className="max-w-4xl">
        <div className="flex items-center justify-between border-b border-neutral-200/80 pb-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-emerald-800">
            <TrendingUp className="size-4" />
            <span>Partner Console Dashboard</span>
          </div>

          <Link
            href="/login"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-neutral-600 hover:text-brand-action transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            <span>Switch Role / Logout</span>
          </Link>
        </div>

        <div className="mt-8 rounded-[24px] border border-neutral-200/90 bg-white p-6 sm:p-10 shadow-[0px_4px_30px_rgba(0,0,0,0.03)]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
                Partner Earnings
              </span>
              <h1 className="font-manrope text-2xl sm:text-3xl font-extrabold text-neutral-900 mt-1">
                Welcome, {account.name}!
              </h1>
              <p className="font-plus-jakarta-sans text-sm text-neutral-600 mt-1">
                {account.headline}
              </p>
            </div>

            <div className="rounded-[14px] bg-[#FAF8F5] border border-neutral-200/80 p-3.5 text-xs font-medium text-neutral-700">
              <span className="font-bold text-neutral-900 block">Authenticated Partner:</span>
              <span className="font-mono text-neutral-600">{account.email}</span>
            </div>
          </div>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="rounded-[16px] border border-neutral-200/80 bg-[#FAF8F5] p-4 text-center">
              <span className="font-manrope text-2xl font-bold text-emerald-600">৳ ২৪,৫০০</span>
              <p className="font-plus-jakarta-sans text-xs text-neutral-600 mt-1">Total Commission</p>
            </div>
            <div className="rounded-[16px] border border-neutral-200/80 bg-[#FAF8F5] p-4 text-center">
              <span className="font-manrope text-2xl font-bold text-neutral-900">38</span>
              <p className="font-plus-jakarta-sans text-xs text-neutral-600 mt-1">Referred Students</p>
            </div>
            <div className="rounded-[16px] border border-neutral-200/80 bg-[#FAF8F5] p-4 text-center">
              <span className="font-manrope text-2xl font-bold text-brand-action">12.4%</span>
              <p className="font-plus-jakarta-sans text-xs text-neutral-600 mt-1">Conversion Rate</p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3 pt-6 border-t border-neutral-200/80">
            <Link
              href="/affiliate"
              className="inline-flex items-center gap-2 rounded-[10px] bg-neutral-900 px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-neutral-800 transition-colors"
            >
              <Share2 className="size-4" />
              <span>Partner Program Rules</span>
            </Link>

            <Link
              href="/"
              className="inline-flex items-center gap-2 rounded-[10px] border border-neutral-300 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-neutral-800 hover:border-brand-action hover:text-brand-action transition-colors"
            >
              <Home className="size-4" />
              <span>Return Home</span>
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
