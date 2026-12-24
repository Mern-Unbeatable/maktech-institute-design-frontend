import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AffiliatePaymentsEarningsView } from "@/features/affiliate/components/AffiliatePaymentsEarningsView";
import { AFFILIATE_PAYMENTS_EARNINGS_MOCK_DATA } from "@/features/affiliate/mocks/affiliatePaymentsEarningsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AffiliatePaymentsEarningsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AffiliatePaymentsEarningsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "affiliatePaymentsEarnings",
  });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/affiliate/dashboard/payments-earnings",
    locale,
  });
}

export default async function AffiliatePaymentsEarningsPage({
  params,
}: AffiliatePaymentsEarningsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AffiliatePaymentsEarningsView data={AFFILIATE_PAYMENTS_EARNINGS_MOCK_DATA} />
    </div>
  );
}
