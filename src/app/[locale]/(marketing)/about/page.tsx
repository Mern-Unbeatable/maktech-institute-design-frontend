import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { AboutView } from "@/features/about";
import { getAboutService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface AboutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: AboutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({
    locale,
    namespace: "aboutPage",
  });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/about",
    locale,
  });
}

/**
 * About Us Page:
 * - 1. Hero: "Empowering Minds Through Learning and Turning Skills into Opportunities." with 98% / 500+ metrics
 * - 2. Mission statement + 5-photo asymmetric collage grid
 * - 3. Common StatsSection: Live classes, mentor feedback, career guidance, portfolio projects
 * - 4. Our Team: Faculty campus showcase with interactive carousel thumbnails
 * - 5. Pedagogical Edge: 6-card learning approach grid
 * - 6. Our Story: Mentorship coding setup, "Built for Real Comprehension" badge, and Founder vision quote
 */
export default async function AboutPage({ params }: AboutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("aboutPage");
  const aboutService = getAboutService();
  const pageData = await aboutService.getAboutPageData(locale);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/about`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <AboutView data={pageData} />
    </>
  );
}

