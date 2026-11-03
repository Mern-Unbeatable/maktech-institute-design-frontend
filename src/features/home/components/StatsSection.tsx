import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { MOCK_STATS_ITEMS } from "../mocks/statsData";
import type { StatItemDto } from "../types";
import { StatCard } from "./StatCard";

export interface StatsSectionProps {
  className?: string;
  items?: StatItemDto[];
}

/**
 * Production Impact Stats Section matching Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Surface: Global #FAF8F5 background seamlessly continuing from hero base.
 * - Section Header: 2-column flex layout (Title left, Description right) aligned with grid.
 * - Stat Grid: 4-column responsive grid on desktop with alternating downward stagger on even cards (Card 2 & 4).
 */
export function StatsSection({ className, items }: StatsSectionProps) {
  const t = useTranslations("stats");
  const statsList = items ?? MOCK_STATS_ITEMS;

  return (
    <Section
      as="section"
      className={cn(
        "bg-[#FAF8F5] pt-12 pb-14 transition-colors sm:pt-16 sm:pb-18 lg:pt-20 lg:pb-28 xl:pb-32",
        className,
      )}
    >
      <Container>
        {/* Section Header Row */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end md:gap-8 lg:gap-12">
          <h2 className="font-manrope max-w-[640px] text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-[36px] lg:leading-[1.22] xl:text-[38px]">
            {t("heading")}
          </h2>
          <p className="font-plus-jakarta-sans max-w-[460px] text-sm leading-relaxed text-neutral-700 sm:text-base md:pb-1">
            {t("description")}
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
