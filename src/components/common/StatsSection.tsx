import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { StatCard, type StatItemDto } from "./StatCard";

export const DEFAULT_STATS_ITEMS: StatItemDto[] = [
  {
    id: "students",
    itemKey: "students",
    fallbackValue: "38,000+",
    fallbackLabel: "Students Trained",
    fallbackDescription: "Enrolled in top IT & skill-focused courses",
    fallbackHoverTitle: "A growing community of builders",
    fallbackHoverPoints: [
      "Live + recorded learning paths",
      "Project-based skill practice",
      "Peer support across batches",
    ],
  },
  {
    id: "mentors",
    itemKey: "mentors",
    fallbackValue: "120+",
    fallbackLabel: "Industry Mentors",
    fallbackDescription: "Learn directly from expert tech professionals",
    fallbackHoverTitle: "Guidance from working professionals",
    fallbackHoverPoints: [
      "Weekly live mentor sessions",
      "Code reviews & feedback loops",
      "Career and portfolio coaching",
    ],
  },
  {
    id: "placement",
    itemKey: "placement",
    fallbackValue: "92%",
    fallbackLabel: "Placement Support Rate",
    fallbackDescription: "Students placed in top companies & freelancing",
    fallbackHoverTitle: "Outcomes that move careers forward",
    fallbackHoverPoints: [
      "Interview prep & mock sessions",
      "Job and freelance referrals",
      "Alumni hiring network access",
    ],
  },
  {
    id: "programs",
    itemKey: "programs",
    fallbackValue: "18",
    fallbackLabel: "Career-Ready Programs",
    fallbackDescription: "Specialized courses designed for modern job market",
    fallbackHoverTitle: "Programs built for real job roles",
    fallbackHoverPoints: [
      "Role-based curriculum tracks",
      "Capstone & portfolio projects",
      "Updated for modern tool stacks",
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

        {/* 4-Card Responsive Staggered Grid (2 cards per row on mobile) */}
        <div className="mt-8 grid grid-cols-2 gap-3 sm:mt-16 sm:gap-6 md:grid-cols-4 lg:mt-20 lg:grid-cols-4 lg:gap-6">
          {statsList.map((stat, index) => (
            <StatCard key={stat.id} item={stat} stagger={index % 2 === 1} />
          ))}
        </div>
      </Container>
    </Section>
  );
}

