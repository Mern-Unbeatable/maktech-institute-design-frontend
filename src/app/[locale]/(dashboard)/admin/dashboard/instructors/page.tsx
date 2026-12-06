import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminInstructorManagementView } from "@/features/admin/components/AdminInstructorManagementView";
import { ADMIN_INSTRUCTORS_MOCK_DATA } from "@/features/admin/mocks/adminInstructorsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminInstructorsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminInstructorsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminInstructors" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/instructors",
    locale,
  });
}

export default async function AdminInstructorsPage({
  params,
}: AdminInstructorsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminInstructorManagementView data={ADMIN_INSTRUCTORS_MOCK_DATA} />
    </div>
  );
}
