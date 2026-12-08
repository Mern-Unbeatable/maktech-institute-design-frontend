import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { StatCard, type StatItemDto } from "./StatCard";

export const DEFAULT_STATS_ITEMS: StatItemDto[] = [
  {
    id: "students",
    itemKey: "students",
    fallbackValue: "Live",
    fallbackLabel: "Instructor-Led Classes",
    fallbackDescription: "Ask questions and get help while you practise.",
    fallbackHoverTitle: "Learn with live guidance",
    fallbackHoverPoints: [
      "Ask questions in class",
      "Get help while you practise",
      "Stay accountable with live sessions",
    ],
  },
  {
    id: "mentors",
    itemKey: "mentors",
    fallbackValue: "Mentor",
    fallbackLabel: "Project Feedback",
    fallbackDescription: "Find out what's working and what to improve.",
    fallbackHoverTitle: "Clear feedback on your work",
    fallbackHoverPoints: [
      "See what's working",
      "Learn what to improve",
      "Iterate with mentor guidance",
    ],
  },
  {
    id: "placement",
    itemKey: "placement",
    fallbackValue: "Career",
    fallbackLabel: "Guidance for Your Next Step",
    fallbackDescription:
      "Portfolio and CV feedback • Interview practice • Freelance client outreach",
    fallbackHoverTitle: "Support for your next step",
    fallbackHoverPoints: [
      "Portfolio and CV feedback",
      "Interview practice",
      "Freelance client outreach",
    ],
  },
  {
    id: "programs",
    itemKey: "programs",
    fallbackValue: "Projects",
    fallbackLabel: "Work for Your Portfolio",
    fallbackDescription:
      "Turn course assignments into work samples you can share.",
    fallbackHoverTitle: "Portfolio-ready project work",
    fallbackHoverPoints: [
      "Build from course assignments",
      "Create shareable work samples",
      "Show employers and clients what you can do",
    ],
  },
];

export interface StatsSectionProps {
  heading?: string;
  description?: string;
  className?: string;
  items?: StatItemDto[];
}

/**
 * Production Impact Stats Section matching Figma specification.
 * Reusable across Home and About pages.
 *
 * LAYOUT ANATOMY:
 * - Surface: Global #FAF8F5 background.
 * - Section Header: centered stack (title, then subtitle) in the middle of the section.
 * - Stat Grid: 4-column responsive grid on desktop with alternating downward stagger on even cards (Card 2 & 4).
 */
export function StatsSection({
  heading,
  description,
  className,
  items,
}: StatsSectionProps) {
  const t = useTranslations("stats");
  const statsList = items ?? DEFAULT_STATS_ITEMS;

  return (
    <Section
      as="section"
      className={cn(
        "bg-[#FAF8F5] pt-12 pb-14 transition-colors sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-28 xl:pb-32",
        className,
      )}
    >
      <Container>
        {/* Section Header — centered title + subtitle */}
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-3 text-center sm:gap-4">
          <h2 className="font-manrope text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-[36px] lg:leading-[1.22] xl:text-[38px]">
            {heading ? (
              heading
            ) : (
              <>
                <span className="block">
                  {t("headingLine1Prefix")}
                  <span className="text-brand-action">{t("headingLine1Accent")}</span>
                </span>
                <span className="block">
                  {t("headingLine2Prefix")}
                  <span className="text-brand-action">{t("headingLine2Accent")}</span>
                </span>
              </>
            )}
          </h2>
          <p className="font-plus-jakarta-sans max-w-2xl text-sm leading-relaxed text-neutral-700 sm:text-base">
            {description ?? t("description")}
          </p>
        </div>

        {/* Stats grid: 2 cols mobile/tablet, 4 cols desktop */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-5 md:gap-6 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {statsList.map((stat, index) => (
            <StatCard key={stat.id} item={stat} stagger={index % 2 === 1} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

