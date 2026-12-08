"use client";

import { ChevronDown } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { cn } from "@/lib/utils/cn";

import type { AdminRevenuePointDto } from "../types";

const COURSE_REVENUE_COLOR = "#F59E0B";
const STORE_REVENUE_COLOR = "#10B981";
const REVENUE_Y_TICKS = [80000, 60000, 40000, 20000, 0] as const;

function formatTaka(value: number) {
  return `৳${value.toLocaleString("en-US")}`;
}

function RevenueTooltip({
  active,
  payload,
  courseLabel,
  storeLabel,
}: {
  active?: boolean;
  payload?: Array<{ dataKey?: string | number; value?: number }>;
  courseLabel: string;
  storeLabel: string;
}) {
  if (!active || !payload?.length) return null;

  const course = payload.find((item) => item.dataKey === "courseRevenue")?.value ?? 0;
  const store = payload.find((item) => item.dataKey === "storeRevenue")?.value ?? 0;

  return (
    <div className="rounded-lg bg-white p-2.5 shadow-[0px_4px_5px_rgba(0,0,0,0.15)]">
      <div className="flex flex-col gap-2">
        <div>
          <p className="font-plus-jakarta-sans text-[10px] text-[#545756]">{storeLabel}</p>
          <p className="font-manrope text-sm font-semibold text-[#10B981]">{formatTaka(store)}</p>
        </div>
        <div>
          <p className="font-plus-jakarta-sans text-[10px] text-[#545756]">{courseLabel}</p>
          <p className="font-manrope text-sm font-semibold text-[#F59E0B]">{formatTaka(course)}</p>
        </div>
      </div>
    </div>
  );
}

export interface AdminRevenueOverviewCardProps {
  /** Monthly course + store revenue points. */
  points: AdminRevenuePointDto[];
  className?: string;
  /** Override default "Revenue Overview" heading (e.g. affiliate "Commission Earnings"). */
  heading?: string;
  /** Override chart region aria-label. */
  chartAria?: string;
  /** Override Course Revenue legend label. */
  courseLegend?: string;
  /** Override Store Revenue legend label. */
  storeLegend?: string;
  /** Override period select labels. */
  thisYearLabel?: string;
  thisMonthLabel?: string;
  periodLabel?: string;
}

/**
 * "Revenue Overview" card — period select, sticky Y-axis prices, scrollable Recharts line chart
 * (course vs store revenue per month), and a legend. Shared by admin overview/analytics and
 * affiliate overview (via optional heading/legend props).
 * LAYOUT: White `rounded-[14px]` card → header (heading + period select) → chart (`h-[220→260px]`) → legend.
 */
export function AdminRevenueOverviewCard({
  points,
  className,
  heading,
  chartAria,
  courseLegend,
  storeLegend,
  thisYearLabel,
  thisMonthLabel,
  periodLabel,
}: AdminRevenueOverviewCardProps) {
  const t = useTranslations("adminDashboard");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const [period, setPeriod] = useState<"this-year" | "this-month">("this-year");

  const resolvedHeading = heading ?? t("revenue.heading");
  const resolvedChartAria = chartAria ?? t("revenue.chartAria");
  const resolvedCourseLegend = courseLegend ?? t("revenue.courseLegend");
  const resolvedStoreLegend = storeLegend ?? t("revenue.storeLegend");
  const resolvedThisYear = thisYearLabel ?? t("revenue.thisYear");
  const resolvedThisMonth = thisMonthLabel ?? t("revenue.thisMonth");
  const resolvedPeriodLabel = periodLabel ?? t("revenue.periodLabel");

  const revenueChartData = useMemo(
    () =>
      points.map((point) => ({
        month: isBangla && point.monthBn ? point.monthBn : point.month,
        courseRevenue: point.courseRevenue,
        storeRevenue: point.storeRevenue,
      })),
    [points, isBangla],
  );

  return (
    <section
      aria-labelledby="admin-revenue-heading"
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white p-4 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-5 lg:p-6",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <h2
          id="admin-revenue-heading"
          className="font-manrope text-sm font-semibold text-[#121212] sm:text-base"
        >
          {resolvedHeading}
        </h2>
        <div className="relative">
          <label className="sr-only" htmlFor="admin-revenue-period">
            {resolvedPeriodLabel}
          </label>
          <select
            id="admin-revenue-period"
            value={period}
            onChange={(e) => setPeriod(e.target.value as "this-year" | "this-month")}
            className="font-plus-jakarta-sans appearance-none rounded-[6px] border-0 bg-[#F5F6F7] py-1.5 pr-8 pl-2.5 text-xs text-[#4A5154] outline-none sm:text-sm"
          >
            <option value="this-year">{resolvedThisYear}</option>
            <option value="this-month">{resolvedThisMonth}</option>
          </select>
          <ChevronDown
            className="pointer-events-none absolute top-1/2 right-2 size-3.5 -translate-y-1/2 text-[#4A5154]"
            aria-hidden="true"
          />
        </div>
      </div>

      <div
        className="mt-5 min-w-0 overflow-x-auto overscroll-x-contain touch-pan-x pb-1 [scrollbar-width:thin]"
        role="region"
        aria-label={resolvedChartAria}
      >
        {/* Sticky Y prices + scrollable plot below xl; full-width fluid chart from xl */}
        <div className="flex h-55 w-max max-w-none sm:h-60 lg:h-65 xl:w-full">
          <div className="sticky left-0 z-10 flex w-14 shrink-0 flex-col justify-between bg-white pt-2 pb-7 pr-1.5 shadow-[4px_0_8px_-6px_rgba(18,18,18,0.18)] sm:w-16 sm:pt-2.5 sm:pb-8">
            {REVENUE_Y_TICKS.map((tick) => (
              <span
                key={tick}
                className="font-plus-jakarta-sans text-right text-[10px] leading-none text-[#666666] sm:text-[11px]"
              >
                {tick === 0 ? "0" : formatTaka(tick)}
              </span>
            ))}
          </div>

          <div className="h-full w-150 shrink-0 pl-2 sm:w-170 xl:w-auto xl:min-w-0 xl:flex-1 xl:pl-3">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueChartData} margin={{ top: 8, right: 20, left: 8, bottom: 4 }}>
                <CartesianGrid stroke="#EEF0F3" vertical={false} />
                <XAxis
                  dataKey="month"
                  tickLine={false}
                  axisLine={false}
                  tick={{ fill: "#616874", fontSize: 12 }}
                  dy={8}
                  interval={0}
                  padding={{ left: 18, right: 18 }}
                />
                {/* Domain kept for scale; labels rendered in sticky column */}
                <YAxis hide domain={[0, 80000]} ticks={[0, 20000, 40000, 60000, 80000]} />
                <Tooltip
                  cursor={{ stroke: "rgba(66,47,138,0.55)", strokeWidth: 1.2 }}
                  content={
                    <RevenueTooltip
                      courseLabel={resolvedCourseLegend}
                      storeLabel={resolvedStoreLegend}
                    />
                  }
                />
                <Line
                  type="monotone"
                  dataKey="storeRevenue"
                  name={resolvedStoreLegend}
                  stroke={STORE_REVENUE_COLOR}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 6, stroke: "#fff", strokeWidth: 3 }}
                />
                <Line
                  type="monotone"
                  dataKey="courseRevenue"
                  name={resolvedCourseLegend}
                  stroke={COURSE_REVENUE_COLOR}
                  strokeWidth={2.5}
                  dot={false}
                  activeDot={{ r: 6, stroke: "#fff", strokeWidth: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-5">
        <div className="flex items-center gap-2">
          <span className="h-0.5 w-3.5 rounded-full bg-[#F59E0B]" aria-hidden="true" />
          <span className="font-plus-jakarta-sans text-xs text-[#F59E0B] sm:text-sm">
            {resolvedCourseLegend}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="h-0.5 w-3.5 rounded-full bg-[#10B981]" aria-hidden="true" />
          <span className="font-plus-jakarta-sans text-xs text-[#10B981] sm:text-sm">
            {resolvedStoreLegend}
          </span>
        </div>
      </div>
    </section>
  );
}
