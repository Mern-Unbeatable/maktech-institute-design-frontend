import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { TermsView } from "@/features/terms";
import { getTermsService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface TermsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: TermsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "termsPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/terms",
    locale,
  });
}

/**
 * Terms & Conditions Page translated from Figma specification:
 * - 1. Hero: CatalogHero with "• INSTITUTIONAL POLICY", "Terms & Conditions", subtitle, and legal metadata
 * - 2. Notice Box: Binding agreement declaration card
 * - 3. 13 Numbered Terms Clauses (01 to 13) with orange index prefix, bold title, and comprehensive content
 * - 4. Bottom action bar: Back to Top button + Document Version 3.4.1 + Legal placeholder disclaimer
 */
export default async function TermsPage({ params }: TermsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("termsPage");
  const termsService = getTermsService();

  const [sections, metadata] = await Promise.all([
    termsService.getTermsSections(locale),
    termsService.getTermsMetadata(locale),
  ]);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/terms`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <TermsView sections={sections} metadata={metadata} />
    </>
  );
}

