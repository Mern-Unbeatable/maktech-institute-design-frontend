import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AffiliateOverviewView } from "@/features/affiliate/components/AffiliateOverviewView";
import { AFFILIATE_OVERVIEW_MOCK_DATA } from "@/features/affiliate/mocks/affiliateOverviewMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface DashboardPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: DashboardPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "affiliateOverview" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/affiliate/dashboard",
    locale,
  });
}

export default async function AffiliateDashboardPage({
  params,
}: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AffiliateOverviewView data={AFFILIATE_OVERVIEW_MOCK_DATA} />
    </div>
  );
}
