import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminUpsellOffersView } from "@/features/admin/components/AdminUpsellOffersView";
import { ADMIN_UPSELL_OFFERS_MOCK_DATA } from "@/features/admin/mocks/adminUpsellOffersMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminUpsellOffersPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminUpsellOffersPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminUpsellOffers" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/upsell-offers",
    locale,
  });
}

export default async function AdminUpsellOffersPage({
  params,
}: AdminUpsellOffersPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminUpsellOffersView data={ADMIN_UPSELL_OFFERS_MOCK_DATA} />
    </div>
  );
}
