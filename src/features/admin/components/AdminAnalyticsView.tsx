"use client";

import {
  BarChart3,
  BookOpen,
  Layers,
  ShoppingBag,
  TrendingUp,
  Users,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";

import { StatTile } from "@/components/common/StatTile";
import { cn } from "@/lib/utils/cn";

import { ADMIN_ANALYTICS_MOCK_DATA } from "../mocks/adminAnalyticsMockData";
import type {
  AdminAnalyticsDto,
  AdminAnalyticsIconName,
  AdminAnalyticsStatDto,
} from "../types";

import { AdminAffiliatePerformanceCard } from "./AdminAffiliatePerformanceCard";
import { AdminCategoryPerformanceCard } from "./AdminCategoryPerformanceCard";
import { AdminCourseTypeCard } from "./AdminCourseTypeCard";
import { AdminPromoEffectivenessCard } from "./AdminPromoEffectivenessCard";
import { AdminRevenueOverviewCard } from "./AdminRevenueOverviewCard";
import { AdminTopProductsCard } from "./AdminTopProductsCard";

const STAT_ICONS: Record<AdminAnalyticsIconName, LucideIcon> = {
  BarChart3,
  BookOpen,
  ShoppingBag,
  Layers,
  Users,
  TrendingUp,
};

export interface AdminAnalyticsViewProps {
  data?: AdminAnalyticsDto;
  className?: string;
}

/**
 * Admin analytics page — heading, 7 headline StatTiles (with icons), revenue + course-type charts,
 * top products + category performance, then affiliate + promo effectiveness cards.
 * LAYOUT: Header → stats → charts `xl:grid-cols-3` → products/categories `lg:grid-cols-2` →
 * affiliates/promos `lg:grid-cols-2`.
 */
export function AdminAnalyticsView({
  data = ADMIN_ANALYTICS_MOCK_DATA,
  className,
}: AdminAnalyticsViewProps) {
  const t = useTranslations("adminAnalytics");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const formatStatValue = (stat: AdminAnalyticsStatDto): string => {
    switch (stat.format) {
      case "taka":
        return `৳${numberFormatter.format(stat.value)}`;
      case "usd":
        return `$${numberFormatter.format(stat.value)}`;
      case "compact":
        return `${numberFormatter.format(Number((stat.value / 1000).toFixed(1)))}K`;
    }
  };

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 max-w-3xl text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-3.5 2xl:grid-cols-7">
        {data.stats.map((stat) => {
          const Icon = STAT_ICONS[stat.iconName];
          return (
            <StatTile
              key={stat.id}
              label={t(`stats.${stat.id}`)}
              value={formatStatValue(stat)}
              icon={<Icon className="size-4" aria-hidden="true" />}
            />
          );
        })}
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-3">
        <AdminRevenueOverviewCard points={data.revenuePoints} className="xl:col-span-2" />
        <AdminCourseTypeCard
          slices={data.courseTypeSlices}
          paidEnrollmentsValue={data.paidEnrollmentsValue}
        />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
        <AdminTopProductsCard products={data.topProducts} />
        <AdminCategoryPerformanceCard categories={data.categoryPerformance} />
      </div>

      <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-2">
        <AdminAffiliatePerformanceCard affiliates={data.affiliatePerformance} />
        <AdminPromoEffectivenessCard promos={data.promoEffectiveness} />
      </div>
    </div>
  );
}
