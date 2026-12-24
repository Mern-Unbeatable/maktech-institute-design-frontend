import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { isDashboardPageEnabled } from "@/config/dashboardFeatureFlags";
import { AdminAffiliateDetailsView } from "@/features/admin/components/AdminAffiliateDetailsView";
import { getAdminAffiliateDetails } from "@/features/admin/mocks/adminAffiliateDetailsMockData";
import { ADMIN_AFFILIATES_MOCK_DATA } from "@/features/admin/mocks/adminAffiliatesMockData";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminAffiliateDetailsPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ADMIN_AFFILIATES_MOCK_DATA.affiliates.map((affiliate) => ({
      locale,
      id: affiliate.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: AdminAffiliateDetailsPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "adminAffiliates" });
  const affiliate = getAdminAffiliateDetails(id);
  const name =
    locale === "bn" && affiliate?.nameBn ? affiliate.nameBn : affiliate?.name;

  return buildMetadata({
    title: name ? `${name} — ${t("heading")}` : t("details.metaTitle"),
    description: t("details.metaDescription"),
    pathname: `/admin/dashboard/affiliates/${id}`,
    locale,
  });
}

export default async function AdminAffiliateDetailsPage({
  params,
}: AdminAffiliateDetailsPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isDashboardPageEnabled("admin", "affiliates")) {
    return (
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <ComingSoonPage title="Affiliate Management" />
      </div>
    );
  }

  const t = await getTranslations({
    locale,
    namespace: "adminAffiliates.details",
  });
  const affiliate = getAdminAffiliateDetails(id);
  if (!affiliate) notFound();

  return (
    <div className="flex w-full flex-col gap-6 bg-[#F7F7F5] p-4 sm:gap-7 sm:p-6 lg:p-8">
      <Link
        href="/admin/dashboard/affiliates"
        className="font-plus-jakarta-sans inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-neutral-600 transition-colors hover:text-brand-action"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>{t("back")}</span>
      </Link>

      <AdminAffiliateDetailsView data={affiliate} />
    </div>
  );
}
