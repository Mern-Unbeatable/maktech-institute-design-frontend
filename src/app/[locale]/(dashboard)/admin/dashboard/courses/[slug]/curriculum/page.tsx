import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminCourseEditView } from "@/features/admin/components/AdminCourseEditView";
import { buildMetadata } from "@/lib/seo";

interface AdminCurriculumCoursePageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: AdminCurriculumCoursePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "adminCourseForm" });

  return buildMetadata({
    title: t("curriculumMetaTitle"),
    description: t("curriculumSubtitle"),
    pathname: `/admin/dashboard/courses/${slug}/curriculum`,
    locale,
  });
}

export default async function AdminCurriculumCoursePage({
  params,
}: AdminCurriculumCoursePageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminCourseEditView slug={slug} section="curriculum" />
    </div>
  );
}
