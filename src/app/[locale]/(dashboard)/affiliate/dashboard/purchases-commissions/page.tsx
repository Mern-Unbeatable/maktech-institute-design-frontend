import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AffiliatePurchasesCommissionsView } from "@/features/affiliate/components/AffiliatePurchasesCommissionsView";
import { AFFILIATE_PURCHASES_COMMISSIONS_MOCK_DATA } from "@/features/affiliate/mocks/affiliatePurchasesCommissionsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AffiliatePurchasesCommissionsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AffiliatePurchasesCommissionsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "affiliatePurchasesCommissions",
  });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/affiliate/dashboard/purchases-commissions",
    locale,
  });
}

export default async function AffiliatePurchasesCommissionsPage({
  params,
}: AffiliatePurchasesCommissionsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AffiliatePurchasesCommissionsView
        data={AFFILIATE_PURCHASES_COMMISSIONS_MOCK_DATA}
      />
    </div>
  );
}
