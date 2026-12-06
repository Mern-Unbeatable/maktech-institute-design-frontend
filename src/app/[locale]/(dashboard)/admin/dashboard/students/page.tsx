import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminStudentManagementView } from "@/features/admin/components/AdminStudentManagementView";
import { ADMIN_STUDENTS_MOCK_DATA } from "@/features/admin/mocks/adminStudentsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminStudentsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminStudentsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminStudents" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/students",
    locale,
  });
}

export default async function AdminStudentsPage({
  params,
}: AdminStudentsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminStudentManagementView data={ADMIN_STUDENTS_MOCK_DATA} />
    </div>
  );
}
