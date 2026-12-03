"use client";

import {
  Award,
  Banknote,
  BookOpen,
  ChevronDown,
  HandCoins,
  Layers,
  Link2,
  ShoppingBag,
  Store,
  UserPlus,
  Users,
  UserStar,
  Wallet,
  type LucideIcon,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import {
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

import { useAuth } from "@/features/auth/context/AuthContext";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { ADMIN_DASHBOARD_MOCK_DATA } from "../mocks/adminDashboardMockData";
import type {
  AdminActivityIconName,
  AdminDashboardOverviewDto,
  AdminMetricIconName,
} from "../types";

const METRIC_ICONS: Record<AdminMetricIconName, LucideIcon> = {
  Banknote,
  Users,
  UserStar,
  BookOpen,
  Wallet,
  Layers,
  Link2,
  ShoppingBag,
  Store,
  HandCoins,
};

const ACTIVITY_ICONS: Record<AdminActivityIconName, LucideIcon> = {
  UserPlus,
  BookOpen,
  HandCoins,
  Award,
};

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

export interface AdminDashboardOverviewViewProps {
  data?: AdminDashboardOverviewDto;
  className?: string;
}

/**
 * Admin HQ overview — greeting, 10 KPI cards, Recharts revenue + course-type charts, recent activity.
 * Typography/colors match instructor + student dashboard patterns.
 */
export function AdminDashboardOverviewView({
  data = ADMIN_DASHBOARD_MOCK_DATA,
  className,
}: AdminDashboardOverviewViewProps) {
  const t = useTranslations("adminDashboard");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const { user } = useAuth();
  const [period, setPeriod] = useState<"this-year" | "this-month">("this-year");

  // Design title uses the HQ admin display name (Alamgir Kabir)
  const displayName = data.adminName || user?.name || "Alamgir Kabir";

  const revenueChartData = useMemo(
    () =>
      data.revenuePoints.map((point) => ({
        month: isBangla && point.monthBn ? point.monthBn : point.month,
        courseRevenue: point.courseRevenue,
        storeRevenue: point.storeRevenue,
      })),
    [data.revenuePoints, isBangla],
  );

  const courseTypeChartData = useMemo(
    () =>
      data.courseTypeSlices.map((slice) => ({
        id: slice.id,
        name: isBangla && slice.labelBn ? slice.labelBn : slice.label,
        value: slice.percent,
        color: slice.color,
      })),
    [data.courseTypeSlices, isBangla],
  );

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-7 sm:gap-8", className)}>
      {/* Greeting — same scale as instructor/student */}
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="font-manrope text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          {t("greeting", { name: displayName })}
        </h1>
        <p className="font-plus-jakarta-sans text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      {/*
        KPI strip — keep 3 cols through lg (sidebar + content is tight at 1024px).
        5-up only from xl where there is enough room for ৳ values.
      */}
      <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 xl:grid-cols-5">
        {data.metrics.map((metric) => {
          const Icon = METRIC_ICONS[metric.iconName];
          return (
            <div
              key={metric.id}
              className="flex h-full min-w-0 flex-col items-start gap-2.5 overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white p-3.5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:gap-3 sm:p-4 xl:flex-row xl:items-center xl:gap-3.5"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] text-[#FD640F] sm:size-10 xl:size-[42px] xl:rounded-[11px]">
                <Icon className="size-4 sm:size-[18px] xl:size-5" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug text-[#6D6F78] sm:text-xs">
                  {isBangla && metric.labelBn ? metric.labelBn : metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-lg font-extrabold leading-tight break-words text-[#121212] tabular-nums sm:text-xl xl:text-2xl">
                  {metric.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts row — stack until xl so revenue chart has room at lg */}
      <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-3">
        {/* Revenue Overview */}
        <section
          aria-labelledby="admin-revenue-heading"
          className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white p-4 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-5 lg:p-6 xl:col-span-2"
        >
          <div className="flex items-start justify-between gap-3">
            <h2
              id="admin-revenue-heading"
              className="font-manrope text-sm font-semibold text-[#121212] sm:text-base"
            >
              {t("revenue.heading")}
            </h2>
            <div className="relative">
              <label className="sr-only" htmlFor="admin-revenue-period">
                {t("revenue.periodLabel")}
              </label>
              <select
                id="admin-revenue-period"
                value={period}
                onChange={(e) =>
                  setPeriod(e.target.value as "this-year" | "this-month")
                }
                className="font-plus-jakarta-sans appearance-none rounded-[6px] border-0 bg-[#F5F6F7] py-1.5 pr-8 pl-2.5 text-xs text-[#4A5154] outline-none sm:text-sm"
              >
                <option value="this-year">{t("revenue.thisYear")}</option>
                <option value="this-month">{t("revenue.thisMonth")}</option>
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
            aria-label={t("revenue.chartAria")}
          >
            {/* Sticky Y prices + scrollable plot below xl; full-width fluid chart from xl */}
            <div className="flex h-[220px] w-max max-w-none sm:h-[240px] lg:h-[260px] xl:w-full">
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

              <div className="h-full w-[600px] shrink-0 pl-2 sm:w-[680px] xl:w-auto xl:min-w-0 xl:flex-1 xl:pl-3">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={revenueChartData}
                    margin={{ top: 8, right: 20, left: 8, bottom: 4 }}
                  >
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
                    <YAxis
                      hide
                      domain={[0, 80000]}
                      ticks={[0, 20000, 40000, 60000, 80000]}
                    />
                    <Tooltip
                      cursor={{ stroke: "rgba(66,47,138,0.55)", strokeWidth: 1.2 }}
                      content={
                        <RevenueTooltip
                          courseLabel={t("revenue.courseLegend")}
                          storeLabel={t("revenue.storeLegend")}
                        />
                      }
                    />
                    <Line
                      type="monotone"
                      dataKey="storeRevenue"
                      name={t("revenue.storeLegend")}
                      stroke={STORE_REVENUE_COLOR}
                      strokeWidth={2.5}
                      dot={false}
                      activeDot={{ r: 6, stroke: "#fff", strokeWidth: 3 }}
                    />
                    <Line
                      type="monotone"
                      dataKey="courseRevenue"
                      name={t("revenue.courseLegend")}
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
                {t("revenue.courseLegend")}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <span className="h-0.5 w-3.5 rounded-full bg-[#10B981]" aria-hidden="true" />
              <span className="font-plus-jakarta-sans text-xs text-[#10B981] sm:text-sm">
                {t("revenue.storeLegend")}
              </span>
            </div>
          </div>
        </section>

        {/* Course type distribution */}
        <section
          aria-labelledby="admin-course-type-heading"
          className="flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)]"
        >
          <div className="border-b border-[#EFEDEF] px-4 py-4 sm:px-5">
            <h2
              id="admin-course-type-heading"
              className="font-manrope text-sm font-semibold text-[#121212] sm:text-base"
            >
              {t("courseTypes.heading")}
            </h2>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
              {t("courseTypes.description")}
            </p>
          </div>

          <div className="relative mx-auto my-2 h-[168px] w-full max-w-[200px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={courseTypeChartData}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={74}
                  stroke="#262626"
                  strokeWidth={1.2}
                  paddingAngle={1}
                >
                  {courseTypeChartData.map((slice) => (
                    <Cell key={slice.id} fill={slice.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="font-plus-jakarta-sans text-[10px] text-[#888888]">
                {t("courseTypes.paidLabel")}
              </span>
              <span className="font-manrope text-base font-bold text-[#121212]">
                {data.paidEnrollmentsValue}
              </span>
            </div>
          </div>

          <ul className="flex flex-col gap-0.5 px-4 pb-4 sm:px-5">
            {data.courseTypeSlices.map((slice) => (
              <li key={slice.id} className="flex items-center gap-2 py-1.5">
                <span
                  className="size-2 shrink-0 rounded-[2px]"
                  style={{ backgroundColor: slice.color }}
                  aria-hidden="true"
                />
                <span className="font-plus-jakarta-sans flex-1 text-xs text-[#666666] sm:text-sm">
                  {isBangla && slice.labelBn ? slice.labelBn : slice.label}
                </span>
                <span className="font-manrope text-[10px] font-bold text-[#121212] sm:text-xs">
                  {slice.percent}%
                </span>
              </li>
            ))}
          </ul>
        </section>
      </div>

      {/* Recent activity */}
      <section
        aria-labelledby="admin-activity-heading"
        className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6"
      >
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2
              id="admin-activity-heading"
              className="font-manrope text-sm font-bold text-[#121212] sm:text-base"
            >
              {t("recentActivity.heading")}
            </h2>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
              {t("recentActivity.description")}
            </p>
          </div>
          <Link
            href="/admin/dashboard/notifications"
            className="font-plus-jakarta-sans text-xs font-bold text-[#FD640F] transition-colors hover:text-[#E85402] sm:text-sm"
          >
            {t("recentActivity.viewAll")}
          </Link>
        </div>

        <ul className="mt-3 divide-y divide-[#F0F0F2]">
          {data.activities.map((activity) => {
            const Icon = ACTIVITY_ICONS[activity.iconName];
            return (
              <li
                key={activity.id}
                className="flex items-center gap-3 py-3 first:pt-2 last:pb-0"
              >
                <div className="flex size-8 shrink-0 items-center justify-center rounded-[9px] bg-[#FFF3EB] text-[#FD640F] sm:size-9">
                  <Icon className="size-4" aria-hidden="true" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-plus-jakarta-sans text-xs font-bold text-[#121212] sm:text-sm">
                    {isBangla && activity.titleBn ? activity.titleBn : activity.title}
                  </p>
                  <p className="font-plus-jakarta-sans mt-0.5 text-[11px] text-[#6D6F78] sm:text-xs">
                    {isBangla && activity.descriptionBn
                      ? activity.descriptionBn
                      : activity.description}
                  </p>
                </div>
                <span className="font-plus-jakarta-sans shrink-0 text-[10px] text-[#9B9FA8] sm:text-xs">
                  {isBangla && activity.timeAgoBn ? activity.timeAgoBn : activity.timeAgo}
                </span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
