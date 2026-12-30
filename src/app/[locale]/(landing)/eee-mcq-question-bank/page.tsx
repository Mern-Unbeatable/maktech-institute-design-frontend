import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Footer } from "@/components/layout/Footer";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo";
import { env } from "@/config/env";
import type { EeeFaq } from "@/features/eee-mcq-landing/components/EeeFaqAccordion";
import { EeeLandingView } from "@/features/eee-mcq-landing/components/EeeLandingView";
import { buildMetadata } from "@/lib/seo";

const PATHNAME = "/eee-mcq-question-bank";

interface EeeMcqPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: EeeMcqPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "eeeMcqPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: PATHNAME,
    locale,
  });
}

export default async function EeeMcqPage({ params }: EeeMcqPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("eeeMcqPage");

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: locale === "bn" ? "হোম" : "Home", url: env.NEXT_PUBLIC_APP_URL },
          { name: t("breadcrumb"), url: `${env.NEXT_PUBLIC_APP_URL}${PATHNAME}` },
        ]}
      />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: (t.raw("faq.items") as EeeFaq[]).map((item) => ({
            "@type": "Question",
            name: item.question,
            acceptedAnswer: { "@type": "Answer", text: item.answer },
          })),
        }}
      />
      <EeeLandingView />
      <Footer />
    </>
  );
}
