import { BookOpen, Layers } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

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
    title: locale === "bn" ? "আমার কোর্সসমূহ — শিক্ষার্থী ড্যাশবোর্ড" : "My Courses — Student Portal",
    description: "Access and manage your enrolled courses, syllabus, and study materials.",
    pathname: "/student/dashboard",
    locale,
  });
}

export default async function StudentDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const account = DEMO_ACCOUNTS.student;
  const isBangla = locale === "bn";

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 font-plus-jakarta-sans">
          <span>{isBangla ? "শিক্ষার্থী পোর্টাল" : "Student Portal"}</span>
          <span>/</span>
          <span className="text-neutral-900 font-bold">
            {isBangla ? "আমার কোর্সসমূহ" : "My Courses"}
          </span>
        </div>

        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-brand-action transition-colors"
        >
          <BookOpen className="size-3.5" />
          <span>{isBangla ? "সকল কোর্স দেখুন" : "Explore All Courses"}</span>
        </Link>
      </div>

      {/* Main Card (Matches subpage empty state structure) */}
      <div className="rounded-[20px] border border-neutral-200/80 bg-white p-6 sm:p-8 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] flex flex-col gap-6">
        {/* Header Strip */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-brand-action/10 text-brand-action">
              <Layers className="size-6" />
            </div>
            <div>
              <h1 className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
                {isBangla ? "আমার রেজিস্ট্রিকৃত কোর্সসমূহ" : "My Enrolled Courses"}
              </h1>
              <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-1">
                {isBangla
                  ? "আপনার এনরোল করা কারিকুলাম, ক্লাস রেকর্ডিং এবং স্টাডি মেটেরিয়াল অ্যাক্সেস করুন।"
                  : "Access your enrolled curriculum, live lectures, class recordings, and study materials."}
              </p>
            </div>
          </div>

          <div className="rounded-[10px] bg-[#FAF8F5] px-3.5 py-2 border border-neutral-200/80 text-xs font-medium text-neutral-700 shrink-0">
            <span className="text-neutral-400 block text-[10px] uppercase font-bold">
              {isBangla ? "শিক্ষার্থী:" : "Student:"}
            </span>
            <span className="font-bold text-neutral-900">{account.name}</span>
          </div>
        </div>

        {/* Workspace Active / Empty Content Box */}
        <div className="rounded-[14px] border border-dashed border-neutral-300 bg-[#FAF8F5] p-8 sm:p-12 text-center flex flex-col items-center justify-center">
          <Layers className="size-10 text-brand-action/40 mb-3" />
          <h3 className="font-manrope text-base font-bold text-neutral-800">
            {isBangla ? "মাই কোর্সেস অ্যাক্টিভ ওয়ার্কস্পেস" : "My Courses Active Workspace"}
          </h3>
          <p className="font-plus-jakarta-sans text-xs text-neutral-500 max-w-md mt-1">
            {isBangla
              ? `${account.name}-এর সকল কোর্স রেকর্ড ও লাইভ অ্যাক্টিভিটি ডেটা ম্যাকটেক ব্যাকএন্ডের সাথে সিঙ্ক হচ্ছে।`
              : `All records and live activity data for ${account.name} are synchronized with MakTech Institute backend.`}
          </p>
        </div>
      </div>
    </div>
  );
}
