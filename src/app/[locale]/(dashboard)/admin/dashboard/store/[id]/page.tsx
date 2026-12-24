import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { isDashboardPageEnabled } from "@/config/dashboardFeatureFlags";
import { ADMIN_EBOOK_STORE_MOCK_DATA, getAdminEbookById } from "@/features/admin/mocks/adminEbookStoreMockData";
import { BookDetailsHero, BookInfoSection } from "@/features/products";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminEbookDetailsPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ADMIN_EBOOK_STORE_MOCK_DATA.ebooks.map((ebook) => ({ locale, id: ebook.id })),
  );
}

export async function generateMetadata({
  params,
}: AdminEbookDetailsPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const ebook = getAdminEbookById(id);
  const t = await getTranslations({ locale, namespace: "adminStore" });

  if (!ebook) {
    return buildMetadata({
      title: t("metaTitle"),
      description: t("metaDescription"),
      pathname: "/admin/dashboard/store",
      locale,
    });
  }

  const title = ebook.title[locale] ?? ebook.title["en"] ?? "";
  const description = ebook.description[locale] ?? ebook.description["en"] ?? "";

  return buildMetadata({
    title,
    description,
    pathname: `/admin/dashboard/store/${id}`,
    locale,
  });
}

/**
 * Admin e-book details: reuses the public store hero and info sections,
 * with the back link pointing to the admin store list.
 */
export default async function AdminEbookDetailsPage({ params }: AdminEbookDetailsPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isDashboardPageEnabled("admin", "store")) {
    return (
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <ComingSoonPage title="Store" />
      </div>
    );
  }

  const ebook = getAdminEbookById(id);

  if (!ebook) {
    notFound();
  }

  return (
    // Horizontal padding comes from Container; wrapper only adds the dashboard background and top offset.
    <div className="w-full bg-[#F7F7F5] pt-4 sm:pt-6 lg:pt-8">
      <BookDetailsHero
        book={ebook}
        locale={locale}
        backHref="/admin/dashboard/store"
        variant="admin"
      />
      <BookInfoSection book={ebook} locale={locale} variant="admin" />
    </div>
  );
}
