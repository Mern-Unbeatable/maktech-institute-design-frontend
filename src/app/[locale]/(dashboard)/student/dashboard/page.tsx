import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { StudentCoursesDashboard } from "@/components/dashboard";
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
    description: "Access your enrolled courses, lectures, class recordings, and explore free courses.",
    pathname: "/student/dashboard",
    locale,
  });
}

export default async function StudentDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const isBangla = locale === "bn";

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <StudentCoursesDashboard isBangla={isBangla} />
    </div>
  );
}
