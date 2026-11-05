"use client";

import { useTranslations } from "next-intl";

import { CatalogHero } from "@/components/common";

export interface StoreHeroProps {
  initialQuery?: string;
  className?: string;
}

/**
 * Store Hero Section (E-Book Store domain wrapper around common CatalogHero):
 * - Passes localized copy from namespace "storePage"
 * - Configures initial query, search labels, and ebook metrics ("12+ Expert guides", "Instant Digital access")
 */
export function StoreHero({ initialQuery = "", className }: StoreHeroProps) {
  const t = useTranslations("storePage");

  return (
    <CatalogHero
      eyebrow={t("heroEyebrow")}
      titlePart1={t("heroTitlePart1")}
      titlePart2={t("heroTitlePart2")}
      subtitle={t("heroSubtitle")}
      initialQuery={initialQuery}
      searchPlaceholder={t("searchPlaceholder")}
      searchButtonText={t("searchButton")}
      searchParamKey="q"
      stats={[
        { value: "12+", label: t("statsGuides") },
        { value: "Instant", label: t("statsAccess") },
      ]}
      className={className}
    />
  );
}
