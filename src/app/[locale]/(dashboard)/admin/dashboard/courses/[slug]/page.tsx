import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { AdminCourseDetailsLoader } from "@/features/admin/components/AdminCourseDetailsLoader";
import { buildMetadata } from "@/lib/seo";

interface AdminCourseDetailsPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({
  params,
}: AdminCourseDetailsPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "adminCourseDetails" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: `/admin/dashboard/courses/${slug}`,
    locale,
  });
}

export default async function AdminCourseDetailsPage({
  params,
}: AdminCourseDetailsPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <Suspense fallback={null}>
        <AdminCourseDetailsLoader slug={slug} />
      </Suspense>
    </div>
  );
}
