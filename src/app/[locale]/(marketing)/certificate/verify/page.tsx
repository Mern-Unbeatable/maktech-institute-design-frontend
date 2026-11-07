import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import {
  CertificateVerificationResultDto,
  VerifyCertificateView,
} from "@/features/certificate";
import { getCertificateService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface VerifyCertificatePageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({
  params,
}: VerifyCertificatePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "verifyCertificatePage",
  });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/certificate/verify",
    locale,
  });
}

/**
 * Certificate Verification Page:
 * - 1. Institutional Hero Section with ambient dark background, badge, and live search input
 * - 2. Quick sample certificate tags for instant 1-click verification testing
 * - 3. Authentic Verification Result card with accredited badge, student details, hash, actions, and framed certificate preview
 * - 4. Not Found state card with troubleshooting guidance and clear search button
 * - 5. 3-step Trust & Security "How Verification Works" cards
 */
export default async function VerifyCertificatePage({
  params,
  searchParams,
}: VerifyCertificatePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const resolvedSearchParams = await searchParams;
  const initialQuery = resolvedSearchParams?.q?.trim() || "";

  const t = await getTranslations("verifyCertificatePage");
  const certificateService = getCertificateService();
  const pageData = await certificateService.getPageData(locale);

  let initialResult: CertificateVerificationResultDto | undefined;
  if (initialQuery) {
    initialResult = await certificateService.verifyCertificate(
      initialQuery,
      locale,
    );
  }

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/certificate/verify`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <VerifyCertificateView
        initialQuery={initialQuery}
        initialResult={initialResult}
        sampleCertificates={pageData.sampleCertificates}
      />
    </>
  );
}
