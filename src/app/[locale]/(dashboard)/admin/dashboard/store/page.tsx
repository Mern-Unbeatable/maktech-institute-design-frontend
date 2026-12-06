import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminEbookStoreView } from "@/features/admin/components/AdminEbookStoreView";
import { ADMIN_EBOOK_STORE_MOCK_DATA } from "@/features/admin/mocks/adminEbookStoreMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminStorePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminStorePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminStore" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/store",
    locale,
  });
}

export default async function AdminStorePage({ params }: AdminStorePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminEbookStoreView data={ADMIN_EBOOK_STORE_MOCK_DATA} />
    </div>
  );
}
