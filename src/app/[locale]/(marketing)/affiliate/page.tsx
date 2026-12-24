import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import {
  AffiliateInterestSubmissionDto,
  AffiliateView,
} from "@/features/affiliate";
import { getAffiliateService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface AffiliatePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AffiliatePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "affiliatePage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/affiliate",
    locale,
  });
}

/**
 * Server Action for submitting an Expression of Interest
 */
async function handleInterestSubmission(values: AffiliateInterestSubmissionDto) {
  "use server";
  const affiliateService = getAffiliateService();
  return affiliateService.submitInterest(values);
}

/**
 * Affiliate Program Expression of Interest Page:
 * - 1. Hero Section: 2-column split with title, description, 3 step cards (2x1 grid), and large hero visual
 * - 2. Expression of Interest Section: Centered header, pill badge, white form card with Full Name, Phone, Email, and submit button
 * - 3. Server Components by default with client interactive form
 */
export default async function AffiliatePage({ params }: AffiliatePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("affiliatePage");
  const affiliateService = getAffiliateService();
  const pageData = await affiliateService.getAffiliatePageData(locale);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/affiliate`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <AffiliateView
        data={pageData}
        onSubmitInterest={handleInterestSubmission}
      />
    </>
  );
}

