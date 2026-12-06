import {
  CreditCard,
  MousePointerClick,
  TrendingUp,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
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
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[20px] border border-neutral-200/80 bg-white p-6 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-700">
            Partner Console
          </span>
          <h1 className="font-manrope text-2xl font-bold text-neutral-900 mt-1">
            Welcome, {account.name}
          </h1>
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-0.5">
            {account.headline}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-emerald-500/10 px-3 py-1 text-xs font-bold text-emerald-700">
            Level 3 Affiliate Tier
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-emerald-50 text-emerald-600">
            <CreditCard className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Total Earnings</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">৳ ২৪,৫০০</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-blue-50 text-blue-600">
            <Users className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Conversions</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">38</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-purple-50 text-purple-600">
            <MousePointerClick className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Link Clicks</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">306</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-orange-50 text-orange-600">
            <TrendingUp className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Conversion Rate</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">12.4%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
