import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminInstructorRequestsView } from "@/features/admin/components/AdminInstructorRequestsView";
import { ADMIN_INSTRUCTOR_REQUESTS_MOCK_DATA } from "@/features/admin/mocks/adminInstructorRequestsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminInstructorRequestsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminInstructorRequestsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminInstructorRequests" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/instructor-requests",
    locale,
  });
}

export default async function AdminInstructorRequestsPage({
  params,
}: AdminInstructorRequestsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminInstructorRequestsView data={ADMIN_INSTRUCTOR_REQUESTS_MOCK_DATA} />
    </div>
  );
}
