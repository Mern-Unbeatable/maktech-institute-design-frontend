import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminEbookSalesView } from "@/features/admin/components/AdminEbookSalesView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminEbookSalesPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: AdminEbookSalesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminEbookSales" });

  return buildMetadata({
    title: t("heading"),
    description: t("subtitle"),
    pathname: "/admin/dashboard/eee-mcq-sales",
    locale,
  });
}

export default async function AdminEbookSalesPage({ params }: AdminEbookSalesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminEbookSalesView />
    </div>
  );
}
