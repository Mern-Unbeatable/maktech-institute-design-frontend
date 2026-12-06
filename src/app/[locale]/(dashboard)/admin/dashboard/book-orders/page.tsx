import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminBookOrdersView } from "@/features/admin/components/AdminBookOrdersView";
import { ADMIN_BOOK_ORDERS_MOCK_DATA } from "@/features/admin/mocks/adminBookOrdersMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminBookOrdersPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminBookOrdersPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminBookOrders" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/book-orders",
    locale,
  });
}

export default async function AdminBookOrdersPage({ params }: AdminBookOrdersPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminBookOrdersView data={ADMIN_BOOK_ORDERS_MOCK_DATA} />
    </div>
  );
}
