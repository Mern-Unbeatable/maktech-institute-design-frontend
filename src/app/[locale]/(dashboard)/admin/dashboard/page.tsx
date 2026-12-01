import {
  Activity,
  Award,
  UserCheck,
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
    title: locale === "bn" ? "অ্যাডমিন ড্যাশবোর্ড — ম্যাকটেক" : "Admin Dashboard — MakTech Institute",
    description: "Manage institution operations, admissions, faculty, and academic credentials.",
    pathname: "/admin/dashboard",
    locale,
  });
}

export default async function AdminDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const account = DEMO_ACCOUNTS.admin;

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[20px] border border-neutral-200/80 bg-white p-6 shadow-xs">
        <div>
          <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
            Institution HQ
          </span>
          <h1 className="font-manrope text-2xl font-bold text-neutral-900 mt-1">
            Welcome, {account.name}
          </h1>
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-0.5">
            {account.headline}
          </p>
        </div>

        <div className="flex items-center gap-2">
          <span className="rounded-full bg-neutral-900/10 px-3 py-1 text-xs font-bold text-neutral-900">
            Chief System Administrator
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-neutral-100 text-neutral-900">
            <Users className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Total Students</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">1,248</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-amber-50 text-amber-700">
            <UserCheck className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Active Faculty</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">24</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-emerald-50 text-emerald-600">
            <Award className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">Verified Diplomas</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">894</p>
          </div>
        </div>

        <div className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4">
          <div className="flex size-10 items-center justify-center rounded-[10px] bg-blue-50 text-blue-600">
            <Activity className="size-5" />
          </div>
          <div>
            <span className="font-plus-jakarta-sans text-xs text-neutral-500">System Uptime</span>
            <p className="font-manrope text-2xl font-extrabold text-neutral-900">99.9%</p>
          </div>
        </div>
      </div>
    </div>
  );
}
