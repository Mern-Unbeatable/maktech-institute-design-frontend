import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminStudentDetailsLoader } from "@/features/admin/components/AdminStudentDetailsLoader";
import { buildMetadata } from "@/lib/seo";

interface AdminStudentDetailsPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export async function generateMetadata({
  params,
}: AdminStudentDetailsPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "adminStudents.details" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: `/admin/dashboard/students/${id}`,
    locale,
  });
}

export default async function AdminStudentDetailsPage({
  params,
}: AdminStudentDetailsPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminStudentDetailsLoader id={id} />
    </div>
  );
}
