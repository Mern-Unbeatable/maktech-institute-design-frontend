"use client";

import {
  Award,
  Banknote,
  BookOpen,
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

import { useAuth } from "@/features/auth/context/AuthContext";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { ADMIN_DASHBOARD_MOCK_DATA } from "../mocks/adminDashboardMockData";
import type {
  AdminActivityIconName,
  AdminDashboardOverviewDto,
  AdminMetricIconName,
} from "../types";

import { AdminCourseTypeCard } from "./AdminCourseTypeCard";
import { AdminRevenueOverviewCard } from "./AdminRevenueOverviewCard";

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

export interface AdminDashboardOverviewViewProps {
  data?: AdminDashboardOverviewDto;
  className?: string;
}

/**
 * Admin HQ overview — greeting, 10 KPI cards, revenue + course-type charts (shared cards), recent activity.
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

  // Design title uses the HQ admin display name (Alamgir Kabir)
  const displayName = data.adminName || user?.name || "Alamgir Kabir";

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
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] text-[#FD640F] sm:size-10 xl:size-10.5 xl:rounded-[11px]">
                <Icon className="size-4 sm:size-4.5 xl:size-5" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug text-[#6D6F78] sm:text-xs">
                  {isBangla && metric.labelBn ? metric.labelBn : metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-lg font-extrabold leading-tight wrap-break-word text-[#121212] tabular-nums sm:text-xl xl:text-2xl">
                  {metric.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Charts row — stack until xl so revenue chart has room at lg */}
      <div className="grid min-w-0 grid-cols-1 gap-5 sm:gap-6 xl:grid-cols-3">
        <AdminRevenueOverviewCard points={data.revenuePoints} className="xl:col-span-2" />
        <AdminCourseTypeCard
          slices={data.courseTypeSlices}
          paidEnrollmentsValue={data.paidEnrollmentsValue}
        />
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
