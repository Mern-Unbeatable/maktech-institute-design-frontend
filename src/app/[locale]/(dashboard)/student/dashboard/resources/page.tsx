import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { StudentResourcesView } from "@/features/student/components/StudentResourcesView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentResourcesPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentResourcesPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Learning Resources — Student Portal",
    description:
      "Access PDFs, images, workbooks, and materials from your enrolled courses.",
    pathname: "/student/dashboard/resources",
    locale,
  });
}

export default async function StudentResourcesPage({
  params,
}: StudentResourcesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
      <StudentResourcesView />
    </div>
  );
}

