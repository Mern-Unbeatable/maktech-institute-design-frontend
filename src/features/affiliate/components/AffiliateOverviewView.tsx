"use client";

import {
  Banknote,
  HandCoins,
  UserPlus,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { AdminRevenueOverviewCard } from "@/features/admin/components/AdminRevenueOverviewCard";
import { cn } from "@/lib/utils/cn";

import { AFFILIATE_OVERVIEW_MOCK_DATA } from "../mocks/affiliateOverviewMockData";
import type {
  AffiliateOverviewMetricIcon,
  AffiliateOverviewPageDataDto,
} from "../types/overview";

import { AffiliatePurchasesCommissionsView } from "./AffiliatePurchasesCommissionsView";

const METRIC_ICONS: Record<AffiliateOverviewMetricIcon, LucideIcon> = {
  Wallet,
  Available: HandCoins,
  Withdraw: Banknote,
  Referrals: UserPlus,
};

export interface AffiliateOverviewViewProps {
  data?: AffiliateOverviewPageDataDto;
  className?: string;
}

/**
 * Affiliate Overview — header, 4 KPI cards, Commission Earnings chart (shared revenue card),
 * and embedded Student Purchases & Commissions table.
 * Typography matches admin dashboard portal scale (not raw Figma 40/32/20).
 * LAYOUT: Header → KPI grid → Commission chart → Purchases section.
 */
export function AffiliateOverviewView({
  data = AFFILIATE_OVERVIEW_MOCK_DATA,
  className,
}: AffiliateOverviewViewProps) {
  const t = useTranslations("affiliateOverview");
  const locale = useLocale();
  const isBangla = locale === "bn";

  return (
    <div
      className={cn(
        "flex w-full min-w-0 flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      {/* // FIGMA-DEVIATION: Figma 40/20 → affiliate portal text-xl/2xl (matches purchases-commissions) */}
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-4">
        {data.metrics.map((metric) => {
          const Icon = METRIC_ICONS[metric.iconName];
          return (
            <div
              key={metric.id}
              className="flex h-full min-w-0 items-center gap-3.5 overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white p-3.5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:gap-4 sm:p-[18px]"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[4px] bg-[#FFF3EC] text-[#FD640F] sm:size-10">
                <Icon className="size-4 sm:size-5" aria-hidden />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug text-[#6D6F78] sm:text-xs">
                  {isBangla ? metric.labelBn : metric.label}
                </span>
                {/* // FIGMA-DEVIATION: Figma 32 → payments-earnings KPI text-xl / sm:text-2xl */}
                <span className="font-manrope mt-0.5 text-xl font-extrabold leading-tight wrap-break-word text-[#121212] tabular-nums sm:text-2xl">
                  {isBangla ? metric.valueBn : metric.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <AdminRevenueOverviewCard
        points={data.commissionPoints}
        heading={t("chart.heading")}
        chartAria={t("chart.aria")}
        courseLegend={t("chart.courseLegend")}
        storeLegend={t("chart.storeLegend")}
        thisYearLabel={t("chart.thisYear")}
        thisMonthLabel={t("chart.thisMonth")}
        periodLabel={t("chart.periodLabel")}
      />

      <AffiliatePurchasesCommissionsView
        variant="section"
        data={{ purchases: data.purchases }}
      />
    </div>
  );
}
