import {
  ClipboardCheck,
  Layers,
  Star,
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
    title: locale === "bn" ? "প্রশিক্ষক ড্যাশবোর্ড — ম্যাকটেক" : "Instructor Dashboard — MakTech Institute",
    description: "Manage curriculum modules, batch lectures, and student evaluations.",
    pathname: "/instructor/dashboard",
    locale,
  });
}

export default async function InstructorDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const account = DEMO_ACCOUNTS.instructor;

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
      {/* Top Welcome Strip */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[20px] border border-neutral-200/80 bg-white p-6 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-600">
            Faculty Console
          </span>
          <h1 className="font-manrope text-2xl font-bold text-neutral-900 mt-1">
            Welcome back, {account.name}
          </h1>
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-0.5">
            {account.headline}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-amber-500/10 px-3 py-1 text-xs font-bold text-amber-700">
            Spring 2026 Active Term
          </span>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-amber-50 text-amber-600">
            <Layers className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Active Batches</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">4</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-blue-50 text-blue-600">
            <Users className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Total Enrolled</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">142</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-emerald-50 text-emerald-600">
            <ClipboardCheck className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Graded Reviews</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">38</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-orange-50 text-orange-600">
            <Star className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Student Rating</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">4.9 ★</p>
          </div>
        </div>
      </div>
    </div>
  );
}
