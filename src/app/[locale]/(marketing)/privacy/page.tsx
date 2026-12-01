import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { PrivacyView } from "@/features/privacy";
import { getPrivacyService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface PrivacyPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "privacyPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/privacy",
    locale,
  });
}

/**
 * Privacy Policy Page translated directly from Figma specification:
 * - 1. Hero: CatalogHero with "• DATA PRIVACY & SECURITY POLICY", "Privacy Policy", subtitle, and metadata strip (Last Updated, Read Time, Policy Code)
 * - 2. 12 Numbered Privacy Sections (01 to 12) covering data collection, usage, cookies, security, rights with DPO callout, and contact desk card
 * - 3. Bottom metadata & legal note (Version 3.4.2, Ref code, legal note disclaimer)
 */
export default async function PrivacyPage({ params }: PrivacyPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("privacyPage");
  const privacyService = getPrivacyService();

  const [sections, metadata] = await Promise.all([
    privacyService.getPrivacySections(locale),
    privacyService.getPrivacyMetadata(locale),
  ]);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/privacy`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <PrivacyView sections={sections} metadata={metadata} />
    </>
  );
}

