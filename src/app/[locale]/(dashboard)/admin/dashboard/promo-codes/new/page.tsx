import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminCreatePromoCodeView } from "@/features/admin/components/AdminCreatePromoCodeView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminCreatePromoCodePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminCreatePromoCodePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "adminPromoCodes.form",
  });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/promo-codes/new",
    locale,
  });
}

export default async function AdminCreatePromoCodePage({
  params,
}: AdminCreatePromoCodePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminCreatePromoCodeView />
    </div>
  );
}
