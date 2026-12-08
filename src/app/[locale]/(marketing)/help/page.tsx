import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { HelpCenterView } from "@/features/help";
import { getHelpService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface HelpPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ q?: string }>;
}

export async function generateMetadata({ params }: HelpPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "helpPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/help",
    locale,
  });
}

/**
 * Help Center & Knowledge Base Page:
 * - 1. Hero: CatalogHero with "How Can We Help You?", centered search bar, and popular search chips
 * - 2. FAQ Section: 8-category sidebar navigation on left (General, Enrollment, Live, Pre-Recorded, Free, Payments, Account, Certificates) + Accordion questions on right
 * - 3. "We're Here to Help" Section: Reusing common ContactDirectCard and ContactForm
 */
export default async function HelpPage({ params, searchParams }: HelpPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const resolvedSearchParams = await searchParams;
  const initialQuery = resolvedSearchParams.q ?? "";

  const t = await getTranslations("helpPage");
  const helpService = getHelpService();

  const [categories, faqs] = await Promise.all([
    helpService.getCategories(locale),
    helpService.getAllFaqs(locale),
  ]);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/help`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Suspense
        fallback={
          <div className="min-h-screen bg-[#FAF8F5] flex items-center justify-center">
            <div className="size-8 rounded-full border-2 border-[#FD640F] border-t-transparent animate-spin" />
          </div>
        }
      >
        <HelpCenterView
          categories={categories}
          faqs={faqs}
          initialQuery={initialQuery}
        />
      </Suspense>
    </>
  );
}

