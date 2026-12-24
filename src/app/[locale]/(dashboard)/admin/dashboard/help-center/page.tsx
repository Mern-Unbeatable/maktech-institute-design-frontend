import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminHelpCenterView } from "@/features/admin/components/AdminHelpCenterView";
import { ADMIN_HELP_CENTER_MOCK_DATA } from "@/features/admin/mocks/adminHelpCenterMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminHelpCenterPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminHelpCenterPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminHelpCenter" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/help-center",
    locale,
  });
}

export default async function AdminHelpCenterPage({ params }: AdminHelpCenterPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminHelpCenterView data={ADMIN_HELP_CENTER_MOCK_DATA} />
    </div>
  );
}
