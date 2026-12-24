import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { SubProcessorsView } from "@/features/sub-processors";
import { getSubProcessorsService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface SubProcessorsPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: SubProcessorsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "subProcessorsPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/sub-processors",
    locale,
  });
}

/**
 * Sub-processors Registry Page translated directly from Figma specification:
 * - 1. Hero: CatalogHero with "• DATA PRIVACY & COMPLIANCE REGISTRY", "Sub-processors", subtitle, and registry metadata strip
 * - 2. 8 Numbered Sections (01 to 08) covering sub-processors definition, purposes, interactive providers table, data minimization, transfers, and contact inquiries card
 * - 3. Clean responsive layout adhering to container bounds (inline back to top removed per design feedback)
 */
export default async function SubProcessorsPage({ params }: SubProcessorsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("subProcessorsPage");
  const subProcessorsService = getSubProcessorsService();

  const [sections, tableItems, metadata] = await Promise.all([
    subProcessorsService.getSubProcessorsSections(locale),
    subProcessorsService.getSubProcessorsTableItems(locale),
    subProcessorsService.getSubProcessorsMetadata(locale),
  ]);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/sub-processors`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <SubProcessorsView
        sections={sections}
        tableItems={tableItems}
        metadata={metadata}
      />
    </>
  );
}
