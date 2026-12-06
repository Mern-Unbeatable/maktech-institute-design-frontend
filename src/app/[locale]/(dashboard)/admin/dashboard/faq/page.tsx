import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminFaqManagementView } from "@/features/admin/components/AdminFaqManagementView";
import { ADMIN_FAQ_MOCK_DATA } from "@/features/admin/mocks/adminFaqMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminFaqPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: AdminFaqPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminFaq" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/faq",
    locale,
  });
}

export default async function AdminFaqPage({ params }: AdminFaqPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminFaqManagementView data={ADMIN_FAQ_MOCK_DATA} />
    </div>
  );
}
