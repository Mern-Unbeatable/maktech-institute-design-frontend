import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { isDashboardPageEnabled } from "@/config/dashboardFeatureFlags";
import { AdminInstructorDetailsView } from "@/features/admin/components/AdminInstructorDetailsView";
import { getAdminInstructorDetails } from "@/features/admin/mocks/adminInstructorDetailsMockData";
import { ADMIN_INSTRUCTORS_MOCK_DATA } from "@/features/admin/mocks/adminInstructorsMockData";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminInstructorDetailsPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ADMIN_INSTRUCTORS_MOCK_DATA.instructors.map((instructor) => ({
      locale,
      id: instructor.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: AdminInstructorDetailsPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({
    locale,
    namespace: "adminInstructors.details",
  });
  const instructor = getAdminInstructorDetails(id);
  const name =
    locale === "bn" && instructor?.nameBn
      ? instructor.nameBn
      : instructor?.name;

  return buildMetadata({
    title: name ? `${name} — ${t("heading")}` : t("metaTitle"),
    description: t("metaDescription"),
    pathname: `/admin/dashboard/instructors/${id}`,
    locale,
  });
}

export default async function AdminInstructorDetailsPage({
  params,
}: AdminInstructorDetailsPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isDashboardPageEnabled("admin", "instructors")) {
    return (
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <ComingSoonPage title="Instructor Management" />
      </div>
    );
  }

  const t = await getTranslations({
    locale,
    namespace: "adminInstructors.details",
  });
  const instructor = getAdminInstructorDetails(id);
  if (!instructor) notFound();

  return (
    <div className="flex w-full flex-col gap-6 bg-[#F7F7F5] p-4 sm:gap-7 sm:p-6 lg:p-8">
      <Link
        href="/admin/dashboard/instructors"
        className="font-plus-jakarta-sans inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-brand-action"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>{t("back")}</span>
      </Link>

      <AdminInstructorDetailsView data={instructor} />
    </div>
  );
}
