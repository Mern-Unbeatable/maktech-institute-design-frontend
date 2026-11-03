import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Container, Link, Section } from "@/components/common";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import { HeroBackground } from "./HeroBackground";
import { HeroBadge } from "./HeroBadge";

export interface HeroSectionProps {
  className?: string;
}

/**
 * Production-ready MAKTECH Institute Homepage Hero Section.
 * Strictly translates the Figma design into a responsive, fluid layout.
 * Features:
 * - Exact linear gradient background (#F2C7B4 to #FAF8F5) with Figma /hero_bg_shapes.png flourish overlay
 * - Grounded desk layout flush at the bottom edge (matching Figma artboard)
 * - 3 Staggered floating micro-card badges with exact Figma placement:
 *   1. 100+ Students Learning: top: 10.2%, left: 78.3% (above laptop)
 *   2. Build Real Projects: top: 39.1%, left: 71.2% (indented inward towards code window)
 *   3. Your Future Starts Here: top: 76.1%, left: 80.8% (at desk level next to mug)
 * - Dual-accent Manrope headline:
 *   Line 1: Stop Scrolling.
 *   Line 2: Start Building Your
 *   Line 3: Future.
 * - LCP Next.js Image optimization with priority flag
 * - 100% next-intl i18n support (en, bn)
 */
export function HeroSection({ className }: HeroSectionProps) {
  const t = useTranslations("hero");

  return (
    <Section
      as="section"
      className={cn(
        "from-brand-hero-start to-brand-hero-end relative overflow-hidden bg-gradient-to-b pt-6 pb-10 sm:pt-8 md:pb-0 lg:pt-8 lg:pb-0 xl:pt-10",
        className,
      )}
    >
      {/* Figma Vector Petal Flourish Background Overlay */}
      <HeroBackground />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-6 sm:gap-8 md:grid-cols-12 md:gap-4 lg:grid-cols-12 lg:gap-4 xl:gap-6">
          {/* Left Column: Headline, Description, and Action CTAs (Layered above with z-20) */}
          <div className="relative z-20 order-1 flex flex-col items-start gap-3 pb-0 sm:gap-4 md:col-span-5 md:gap-2 md:pb-2 lg:col-span-5 lg:gap-4 lg:pb-6 xl:col-span-5 xl:gap-6 xl:pb-12">
            {/* Eyebrow Pill: Responsive scale across mobile, tablet, laptop, and desktop */}
            <Badge
              variant="hero"
              className="inline-flex items-center gap-1.5 px-2.5 py-1 sm:gap-2 sm:px-3 sm:py-1 md:gap-1.5 md:px-2.5 md:py-1 lg:gap-2 lg:px-3.5 lg:py-1.5 xl:gap-2.5 xl:px-4 xl:py-1.5"
            >
              <span
                className="bg-brand-action size-1.5 shrink-0 rounded-full md:size-1.5 lg:size-2"
                aria-hidden="true"
              />
              <span className="font-sans text-[10px] font-semibold tracking-wider uppercase sm:text-xs md:text-[11px] md:tracking-normal lg:text-xs lg:tracking-wider xl:text-sm">
                {t("eyebrow")}
              </span>
            </Badge>

            {/* Main Headline (H1): Strictly 3 lines matching Figma */}
            <h1 className="font-manrope text-brand-hero-dark text-[28px] leading-[1.14] font-extrabold tracking-tight sm:text-[32px] md:text-[25px] md:leading-[1.14] lg:text-[38px] lg:leading-[1.14] xl:text-[53px] xl:leading-[1.15] 2xl:text-[60px] 2xl:leading-[1.15]">
              <span className="block">
                <span>{t("titlePart1")} </span>
                <span className="text-brand-action">{t("titleAccent1")}</span>
              </span>
              <span className="block sm:whitespace-nowrap">{t("titlePart2")}</span>
              <span className="text-brand-action block sm:whitespace-nowrap">
                {t("titleAccent2")}
              </span>
            </h1>

            {/* Subtitle / Paragraph */}
            <p className="text-brand-hero-text max-w-xl font-sans text-base leading-[26px] font-medium sm:text-lg sm:leading-[28px] md:text-[13px] md:leading-[19px] lg:text-base lg:leading-[25px] xl:text-lg xl:leading-[28px]">
              {t("description")}
            </p>

            {/* CTA Action Buttons: Strictly Side-by-Side (flex-nowrap) */}
            <div className="flex flex-nowrap items-center gap-2 pt-1 sm:gap-2.5 sm:pt-2 md:gap-2 md:pt-1 lg:gap-3 xl:gap-4">
              <Link href="/courses" className="inline-flex shrink-0">
                <Button
                  variant="dark"
                  size="hero"
                  className="group shadow-hero-cta gap-1.5 px-3.5 py-2 text-xs font-bold whitespace-nowrap sm:gap-2 sm:px-4 sm:py-2.5 sm:text-xs md:px-3 md:py-1.5 md:text-[11px] lg:px-4.5 lg:py-2.5 lg:text-xs xl:px-7 xl:py-3.5 xl:text-base"
                >
                  <span>{t("findCourse")}</span>
                  <ArrowRight
                    className="size-3.5 transition-transform duration-200 group-hover:translate-x-1 sm:size-4"
                    aria-hidden="true"
                  />
                </Button>
              </Link>

              <Link href="/courses" className="inline-flex shrink-0">
                <Button
                  variant="actionPill"
                  size="heroSm"
                  className="px-3.5 py-2 text-xs font-bold whitespace-nowrap sm:px-4 sm:py-2.5 sm:text-xs md:px-3 md:py-1.5 md:text-[11px] lg:px-4.5 lg:py-2.5 lg:text-xs xl:px-7 xl:py-3.5 xl:text-base"
                >
                  <span>{t("exploreFreeCourses")}</span>
                </Button>
              </Link>
            </div>
          </div>

          {/* Right Column: Hero Visual Cutout & Floating Badges (Side-by-Side on md, lg, xl) */}
          <div className="relative z-10 order-2 hidden flex-col items-center justify-end md:col-span-7 md:flex md:items-end lg:col-span-7 xl:col-span-7">
            <div className="relative w-full max-w-[580px] sm:max-w-[620px] md:-mr-3 md:w-[108%] md:max-w-none lg:mr-0 lg:w-full lg:max-w-none xl:-mr-8 xl:w-[120%] 2xl:-mr-16 2xl:w-[132%]">
              {/* LCP Cutout Image: Desk sits flush at the bottom edge */}
              <Image
                src="/homepage_hero.webp"
                alt={t("imageAlt")}
                width={1225}
                height={686}
                priority
                className="pointer-events-none relative z-10 h-auto w-full object-contain object-bottom drop-shadow-sm select-none"
              />

              {/* Floating Badges: Calibrated breakpoint-wise across md, lg, xl */}
              {/* Badge 1: 100+ Students Learning (positioned directly above laptop & desk) */}
              <div className="absolute z-20 hidden md:top-[-8%] md:left-[78%] md:block lg:top-[-13%] lg:left-[78%] xl:top-[-4%] xl:left-[78.5%] 2xl:top-[-5%] 2xl:left-[78.5%]">
                <HeroBadge
                  variant="students"
                  count={t("studentsCount")}
                  line1={t("studentsLabelLine1")}
                  line2={t("studentsLabelLine2")}
                />
              </div>

              {/* Badge 2: Build Real Projects (indented inward towards code window) */}
              <div className="absolute z-20 hidden md:top-[39.1%] md:left-[70%] md:block lg:top-[39.1%] lg:left-[70%] xl:top-[39.1%] xl:left-[71.2%] 2xl:top-[39.1%] 2xl:left-[71.2%]">
                <HeroBadge
                  variant="projects"
                  line1={t("projectsLine1")}
                  line2={t("projectsLine2")}
                />
              </div>

              {/* Badge 3: Your Future Starts Here (at desk next to mug) */}
              <div className="absolute z-20 hidden md:top-[76.1%] md:left-[79%] md:block lg:top-[76.1%] lg:left-[80%] xl:top-[76.1%] xl:left-[80.8%] 2xl:top-[76.1%] 2xl:left-[80.8%]">
                <HeroBadge variant="future" line1={t("futureLine1")} line2={t("futureLine2")} />
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
