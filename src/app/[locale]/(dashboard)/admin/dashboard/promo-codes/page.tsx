import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminPromoCodeManagementView } from "@/features/admin/components/AdminPromoCodeManagementView";
import { ADMIN_PROMO_CODES_MOCK_DATA } from "@/features/admin/mocks/adminPromoCodesMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminPromoCodesPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminPromoCodesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminPromoCodes" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/promo-codes",
    locale,
  });
}

export default async function AdminPromoCodesPage({
  params,
}: AdminPromoCodesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminPromoCodeManagementView data={ADMIN_PROMO_CODES_MOCK_DATA} />
    </div>
  );
}
