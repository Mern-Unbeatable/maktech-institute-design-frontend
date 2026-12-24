import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminEbookFormView } from "@/features/admin/components/AdminEbookFormView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminNewEbookPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminNewEbookPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminStore.form" });

  return buildMetadata({
    title: t("heading"),
    description: t("subtitle"),
    pathname: "/admin/dashboard/store/new",
    locale,
  });
}

export default async function AdminNewEbookPage({ params }: AdminNewEbookPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminEbookFormView />
    </div>
  );
}
