import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  CatalogHero,
  ContactDirectCard,
  ContactForm,
  Container,
  LocationMapSection,
  Section,
} from "@/components/common";
import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { buildMetadata } from "@/lib/seo";

interface ContactPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contactPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/contact",
    locale,
  });
}

/**
 * Contact Us Page translated directly from Figma specification:
 * - 1. Top Hero: Universal CatalogHero (dark surface, ambient warm orange glow, 3 top badges, Manrope heading, 4-column glassmorphic stats bar)
 * - 2. "We're Here to Help" Section: 2-column split (Left: ContactDirectCard; Right: Reusable ContactForm)
 * - 3. "Find Us Near You" Section: Reusable LocationMapSection (Left: Office details card; Right: Interactive Google Map centered at Jamuna Future Park / Progati Sarani)
 */
export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("contactPage");

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/contact`,
    },
  ];

  const heroEyebrowPills = (
    <div className="flex items-center justify-center gap-2 sm:gap-2.5 flex-wrap">
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-neutral-300">
        <span className="size-1.5 rounded-full bg-[#FD640F]" />
        {t("hero.eyebrowPill1")}
      </span>
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-neutral-300">
        <span className="size-1.5 rounded-full bg-[#FD640F]" />
        {t("hero.eyebrowPill2")}
      </span>
      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-[11px] font-semibold text-neutral-300">
        <span className="size-1.5 rounded-full bg-[#FD640F]" />
        {t("hero.eyebrowPill3")}
      </span>
    </div>
  );

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />

      {/* 1. Hero Section using common CatalogHero */}
      <CatalogHero
        eyebrow={heroEyebrowPills}
        titlePart1={t("hero.titlePart1")}
        titlePart2={t("hero.titlePart2")}
        subtitle={t("hero.subtitle")}
        showSearch={false}
        statsVariant="bar"
        stats={[
          {
            value: t("hero.statsPhone"),
            label: t("hero.statsPhoneLabel"),
          },
          {
            value: t("hero.statsHours"),
            label: t("hero.statsHoursLabel"),
          },
          {
            value: t("hero.statsAdvising"),
            label: t("hero.statsAdvisingLabel"),
          },
          {
            value: t("hero.statsAccreditation"),
            label: t("hero.statsAccreditationLabel"),
          },
        ]}
      />

      {/* 2. "We're Here to Help" Section */}
      <Section as="section" className="bg-[#FAF8F5] py-14 sm:py-20 lg:py-24">
        <Container>
          {/* Section Header */}
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="font-plus-jakarta-sans text-xs font-bold uppercase tracking-[2px] text-[#FD640F] mb-2">
              — {t("help.eyebrow")}
            </p>
            <h2 className="font-manrope text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1B1C1A] tracking-tight leading-tight">
              {t("help.title")}
            </h2>
            <p className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-600 mt-3 leading-relaxed">
              {t("help.description")}
            </p>
          </div>

          {/* 2-Column Split: Direct Contact Card (Left 5) & Reusable Contact Form (Right 7) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex">
              <ContactDirectCard className="w-full h-full" />
            </div>
            <div className="lg:col-span-7 flex">
              <ContactForm className="w-full h-full" />
            </div>
          </div>
        </Container>
      </Section>

      {/* 3. Reusable "Find Us Near You" Location Map Section */}
      <div className="bg-[#FAF8F5] border-t border-neutral-200/60">
        <LocationMapSection />
      </div>
    </>
  );
}

