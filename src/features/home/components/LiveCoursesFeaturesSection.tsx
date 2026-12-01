import {
  BookOpen,
  Briefcase,
  CirclePlay,
  Code2,
  MessageCircle,
  MonitorPlay,
} from "lucide-react";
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
  icon: typeof MonitorPlay;
  fallbackTitle: string;
  fallbackDescription: string;
}

const FEATURE_ITEMS: FeatureItem[] = [
  {
    id: "live-classes",
    itemKey: "liveClasses",
    icon: MonitorPlay,
    fallbackTitle: "Interactive Live Classes",
    fallbackDescription:
      "Ask questions as they come up and work through examples with your instructor.",
  },
  {
    id: "mentoring",
    itemKey: "mentoring",
    icon: MessageCircle,
    fallbackTitle: "Mentor Feedback",
    fallbackDescription:
      "Get feedback on assignments so you know what to improve before moving on.",
  },
  {
    id: "projects",
    itemKey: "projects",
    icon: Code2,
    fallbackTitle: "Practical Projects",
    fallbackDescription: "Apply each lesson to work you can include in your portfolio.",
  },
  {
    id: "recordings",
    itemKey: "recordings",
    icon: CirclePlay,
    fallbackTitle: "Class Recordings",
    fallbackDescription: "Revisit a difficult topic or catch up on a session you missed.",
  },
  {
    id: "career",
    itemKey: "career",
    icon: Briefcase,
    fallbackTitle: "Career Guidance",
    fallbackDescription:
      "Improve your CV and portfolio, prepare for interviews, or learn how to approach freelance clients.",
  },
  {
    id: "resources",
    itemKey: "resources",
    icon: BookOpen,
    fallbackTitle: "Learning Resources",
    fallbackDescription:
      "Use course notes, assignments and recommended eBooks to practise between classes.",
  },
];

/**
 * Live Courses Value Proposition Section matching Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Surface: #F3F0EC background with 80px vertical padding (py-20).
 * - Header: Left-aligned 2-tier text with:
 *   - Eyebrow: brand-action Plus Jakarta Sans 12px bold uppercase.
 *   - Title: Manrope 40px Extrabold (part 1: #121212, accent: brand-action).
 * - Grid: 3-column responsive layout containing 6 benefit items.
 * - Items: soft stroke icons in brand orange, medium title, normal description.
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
          <span className="font-plus-jakarta-sans text-xs font-bold tracking-[0.05em] text-brand-action uppercase">
            {t("eyebrow")}
          </span>
          <h2 className="font-manrope mt-2.5 text-3xl font-extrabold tracking-tight text-[#121212] sm:text-4xl lg:text-[40px] lg:leading-[48px]">
            <span>{t("titlePart1")}</span>
            <span className="text-brand-action">{t("titleAccent")}</span>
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
                {/* Soft brand icon */}
                <div className="flex size-10 items-center justify-start">
                  <Icon
                    className="size-7 text-brand-action"
                    strokeWidth={1.5}
                    aria-hidden="true"
                  />
                </div>

                {/* Title — medium weight to match calm editorial vibe */}
                <h3 className="font-plus-jakarta-sans text-lg leading-7 font-medium text-[#121212]">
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
