import { BarChart3, Briefcase, Layers, Users, Video, Zap } from "lucide-react";
import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

export interface LiveCoursesFeaturesSectionProps {
  id?: string;
  className?: string;
}

interface FeatureItem {
  id: string;
  itemKey: string;
  icon: typeof Users;
  fallbackTitle: string;
  fallbackDescription: string;
}

const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "live-classes",
    itemKey: "liveClasses",
    icon: Users,
    fallbackTitle: "Interactive live classes",
    fallbackDescription: "Ask questions and get answers in real time.",
  },
  {
    id: "mentoring",
    itemKey: "mentoring",
    icon: Zap,
    fallbackTitle: "Expert mentoring",
    fallbackDescription: "Guidance from industry leaders throughout your journey.",
  },
  {
    id: "projects",
    itemKey: "projects",
    icon: Layers,
    fallbackTitle: "Practical projects",
    fallbackDescription: "Build portfolio work as you learn, not just after.",
  },
  {
    id: "recordings",
    itemKey: "recordings",
    icon: Video,
    fallbackTitle: "Class recordings",
    fallbackDescription: "Rewatch every session whenever you need, with lifetime access.",
  },
  {
    id: "career",
    itemKey: "career",
    icon: Briefcase,
    fallbackTitle: "Career guidance",
    fallbackDescription: "Advice on portfolios, CVs and freelance client acquisition.",
  },
  {
    id: "resources",
    itemKey: "resources",
    icon: BarChart3,
    fallbackTitle: "Learning resources",
    fallbackDescription: "Notes, assignments and recommended curated eBooks.",
  },
];

/**
 * Live Courses Value Proposition Section matching Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Surface: #F3F0EC background with 80px vertical padding (py-20).
 * - Header: Left-aligned 2-tier text with:
 *   - Eyebrow: #FF5722 Plus Jakarta Sans 12px bold uppercase (tracking 0.6px).
 *   - Title: Manrope 40px Extrabold (part 1: #121212, accent: #FF5722).
 * - Grid: 3-column responsive layout (gap-x-16 gap-y-12) containing 6 benefit items.
 * - Items: 40x40 #FF5722 icon, 18px bold title (#121212), 14px description (#2F2F2F).
 */
export function LiveCoursesFeaturesSection({
  id = "live-features-section",
  className,
}: LiveCoursesFeaturesSectionProps) {
  const t = useTranslations("liveFeatures");

  return (
    <Section id={id} as="section" className={cn("bg-[#F3F0EC] py-16 sm:py-20 lg:py-20", className)}>
      <Container>
        {/* Section Header */}
        <div className="max-w-3xl">
          <span className="font-plus-jakarta-sans text-xs font-bold tracking-[0.05em] text-[#FF5722] uppercase">
            {t("eyebrow")}
          </span>
          <h2 className="font-manrope mt-2.5 text-3xl font-extrabold tracking-tight text-[#121212] sm:text-4xl lg:text-[40px] lg:leading-[48px]">
            <span>{t("titlePart1")}</span>
            <span className="text-[#FF5722]">{t("titleAccent")}</span>
          </h2>
        </div>

        {/* 6-Item 3-Column Responsive Grid */}
        <div className="mt-12 grid grid-cols-1 gap-x-10 gap-y-10 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-16 lg:gap-y-12">
          {FEATURE_ITEMS.map((item) => {
            const Icon = item.icon;
            const title = t(`items.${item.itemKey}.title` as never) || item.fallbackTitle;
            const description =
              t(`items.${item.itemKey}.description` as never) || item.fallbackDescription;

            return (
              <div key={item.id} className="flex flex-col items-start gap-3 text-left">
                {/* 40x40 Icon Box */}
                <div className="flex size-10 items-center justify-start">
                  <Icon className="size-7 text-[#FF5722]" strokeWidth={1.85} aria-hidden="true" />
                </div>

                {/* Title */}
                <h3 className="font-plus-jakarta-sans text-lg leading-7 font-bold text-[#121212]">
                  {title}
                </h3>

                {/* Description */}
                <p className="font-plus-jakarta-sans text-sm leading-[22.75px] font-normal text-[#2F2F2F]">
                  {description}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}
