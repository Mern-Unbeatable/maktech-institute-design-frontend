import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd, JsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { SaeLandingView } from "@/features/sae-landing/components/SaeLandingView";
import type { SaeRichTextDto } from "@/features/sae-landing/types";
import { getSaeLandingService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface SaeAdmissionPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: SaeAdmissionPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "saeAdmissionPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/sae-admission",
    locale,
  });
}

function toPlainText(segments: SaeRichTextDto): string {
  return segments.map((segment) => segment.text).join("");
}

/**
 * SAE (Sub-Assistant Engineer) admission landing page:
 * urgency bar → header → hero + finder → circular board → pain points → system → curriculum → mentors → FAQ → admission form → footer.
 */
export default async function SaeAdmissionPage({
  params,
}: SaeAdmissionPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("saeAdmissionPage");
  const pageData = await getSaeLandingService().getLandingPageData(locale);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/sae-admission`,
    },
  ];

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pageData.faq.items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: toPlainText(item.answer),
      },
    })),
  };

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <JsonLd data={faqJsonLd} />
      <SaeLandingView data={pageData} />
    </>
  );
}
