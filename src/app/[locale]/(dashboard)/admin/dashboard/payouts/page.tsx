import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminPayoutRequestsView } from "@/features/admin/components/AdminPayoutRequestsView";
import { ADMIN_PAYOUT_REQUESTS_MOCK_DATA } from "@/features/admin/mocks/adminPayoutRequestsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminPayoutRequestsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminPayoutRequestsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminPayouts" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/payouts",
    locale,
  });
}

export default async function AdminPayoutRequestsPage({
  params,
}: AdminPayoutRequestsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminPayoutRequestsView data={ADMIN_PAYOUT_REQUESTS_MOCK_DATA} />
    </div>
  );
}
