import { Check } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

export interface StudentPortalSectionProps {
  id?: string;
  className?: string;
}

interface PortalFeatureItem {
  id: string;
  key: "liveClasses" | "progressTracking" | "resources";
  fallback: string;
}

const PORTAL_FEATURES: PortalFeatureItem[] = [
  {
    id: "live-classes",
    key: "liveClasses",
    fallback: "Join live classes from your dashboard",
  },
  {
    id: "progress-tracking",
    key: "progressTracking",
    fallback: "Track your progress course by course",
  },
  {
    id: "resources",
    key: "resources",
    fallback: "Find your certificates and learning resources",
  },
];

/**
 * Student Portal Section matching exact Figma specification.
 *
 * FIGMA SPECIFICATIONS:
 * - Surface: #020617 (deep slate-950) with 150px vertical padding on desktop (py-20 sm:py-24 lg:py-32 xl:py-[150px])
 * - Ambient Glow:
 *   1. Top-Left: width 384, height 384, left -160, top -160, rgba(249, 115, 22, 0.40), blur 151.75px
 *   2. Bottom-Right: width 384, height 384, rgba(245, 158, 11, 0.10), blur 32px
 * - Eyebrow: #FF5722, 12px, font-bold, Plus Jakarta Sans, uppercase, tracking-[0.6px], leading-4
 * - Heading: white, 40px, font-extrabold (800), Manrope, leading-[48px]
 * - Description: #DBDFE4, 16px, font-normal, Plus Jakarta Sans, leading-6
 * - Bullet Items:
 *   - Icon: 20x20 circle, background rgba(249, 115, 22, 0.20), centered #FF5722 checkmark
 *   - Text: #E2E8F0, 14px, font-normal, Plus Jakarta Sans, leading-5
 * - Mockup: Realistic tablet held by hands showing the student LMS portal dashboard
 */
export function StudentPortalSection({
  id = "student-portal-section",
  className,
}: StudentPortalSectionProps) {
  const t = useTranslations("studentPortal");

  return (
    <Section
      id={id}
      as="section"
      className={cn(
        "relative overflow-hidden bg-[#020617] pt-16 pb-0 sm:pt-20 lg:pt-24 xl:pt-[120px]",
        className,
      )}
    >
      {/* 1. Ambient Background Glow Orbs */}
      {/* Top-Left Orange Radial Glow */}
      <div
        className="pointer-events-none absolute -top-40 -left-40 size-96 rounded-full bg-[#f97316]/40 blur-[150px]"
        aria-hidden="true"
      />
      {/* Bottom-Right Amber Subtle Glow */}
      <div
        className="pointer-events-none absolute right-0 bottom-0 size-96 rounded-full bg-[#f59e0b]/15 blur-[64px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 items-end gap-10 lg:grid-cols-12 lg:gap-8">
          {/* 2. Left Column: Content */}
          <div className="flex flex-col items-start justify-center pb-10 sm:pb-14 lg:col-span-5 lg:pb-24 xl:col-span-5 xl:pb-28">
            {/* Eyebrow */}
            <span className="font-plus-jakarta-sans text-xs leading-4 font-bold tracking-[0.6px] text-[#FF5722] uppercase">
              {t("eyebrow")}
            </span>

            {/* Heading */}
            <h2 className="font-manrope mt-3 text-3xl leading-tight font-extrabold tracking-tight text-white sm:text-4xl lg:text-[40px] lg:leading-[48px]">
              {t("titlePart1")}
              <br className="hidden sm:inline" />
              {t("titlePart2")}
            </h2>

            {/* Subtitle / Description */}
            <p className="font-plus-jakarta-sans mt-4 text-sm leading-6 font-normal text-[#DBDFE4] sm:text-base">
              {t("description")}
            </p>

            {/* 3. Feature Bullet Items */}
            <ul className="mt-8 flex flex-col gap-3.5 sm:mt-9">
              {PORTAL_FEATURES.map((feature) => (
                <li key={feature.id} className="flex items-center gap-3">
                  {/* 20x20 Checkmark Circle (rgba(249, 115, 22, 0.20) with #FF5722 checkmark) */}
                  <div
                    className="flex size-5 shrink-0 items-center justify-center rounded-full bg-[#f97316]/20"
                    aria-hidden="true"
                  >
                    <Check className="size-3 text-[#FF5722]" strokeWidth={3} />
                  </div>

                  {/* Bullet Text */}
                  <span className="font-plus-jakarta-sans text-sm leading-5 font-normal text-[#E2E8F0]">
                    {t(`features.${feature.key}` as never) || feature.fallback}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Right Column: Tablet Mockup Image (Bleeds to bottom flush with section edge) */}
          <div className="flex items-end justify-center lg:col-span-7 lg:justify-end xl:col-span-7">
            <div className="relative flex w-full items-end justify-center lg:-mr-10 lg:justify-end xl:-mr-16 2xl:-mr-24">
              <Image
                src="/student-portal-tablet.png"
                alt={t("imageAlt")}
                width={1314}
                height={730}
                className="-mb-0.5 h-auto w-full max-w-[560px] object-contain object-bottom drop-shadow-2xl sm:max-w-[680px] md:max-w-[780px] lg:max-w-[900px] xl:max-w-[1040px]"
                sizes="(max-width: 1024px) 100vw, 65vw"
                priority={false}
              />
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
