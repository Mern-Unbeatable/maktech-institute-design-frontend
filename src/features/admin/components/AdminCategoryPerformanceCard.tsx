"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

import type {
  AdminAnalyticsProductKind,
  AdminCategoryPerformanceDto,
} from "../types";

export interface AdminCategoryPerformanceCardProps {
  categories: AdminCategoryPerformanceDto[];
  className?: string;
}

/**
 * Analytics "Category performance" card — Courses / E-books toggle + progress bars.
 * LAYOUT: White `rounded-[14px]` card → header (title/subtitle + kind pills) →
 * rows (label, orange progress bar, sales · AOV under bar, revenue right).
 */
export function AdminCategoryPerformanceCard({
  categories,
  className,
}: AdminCategoryPerformanceCardProps) {
  const t = useTranslations("adminAnalytics.categoryPerformance");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [kind, setKind] = useState<AdminAnalyticsProductKind>("course");

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const visibleCategories = useMemo(
    () =>
      categories
        .filter((category) => category.kind === kind)
        .sort((a, b) => b.revenue - a.revenue),
    [categories, kind],
  );

  const kindOptions: { value: AdminAnalyticsProductKind; label: string }[] = [
    { value: "course", label: t("kinds.courses") },
    { value: "ebook", label: t("kinds.ebooks") },
  ];

  return (
    <section
      aria-labelledby="admin-category-performance-heading"
      className={cn(
        "flex min-w-0 flex-col overflow-x-clip rounded-[14px] border border-[#E9E9EC] bg-white shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)]",
        className,
      )}
    >
      <div className="flex flex-col gap-3 border-b border-[#EFEDEF] px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div className="min-w-0 flex-1">
          <h2
            id="admin-category-performance-heading"
            className="font-manrope text-sm font-semibold leading-snug text-[#121212] sm:text-base"
          >
            {t("heading")}
          </h2>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs leading-snug text-[#6D6F78]">
            {t("subtitle")}
          </p>
        </div>
        <div
          role="group"
          aria-label={t("kindsLabel")}
          className="grid w-full grid-cols-2 gap-1 self-start rounded-full bg-[#F5F6F7] p-1 sm:inline-grid sm:w-auto"
        >
          {kindOptions.map((option) => {
            const isActive = kind === option.value;
            return (
              <button
                key={option.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setKind(option.value)}
                className={cn(
                  "font-plus-jakarta-sans cursor-pointer rounded-full px-2 py-1.5 text-center text-[11px] font-semibold leading-tight transition-colors sm:px-3 sm:text-sm",
                  isActive
                    ? "bg-white text-[#121212] shadow-sm"
                    : "text-[#6D6F78] hover:text-[#121212]",
                )}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      <ul className="flex flex-col gap-5 px-4 pt-5 pb-5 sm:px-5 sm:pb-6">
        {visibleCategories.length === 0 ? (
          <li className="font-plus-jakarta-sans py-6 text-center text-sm text-[#6D6F78]">
            {t("empty")}
          </li>
        ) : (
          visibleCategories.map((category) => {
            const label =
              isBangla && category.labelBn ? category.labelBn : category.label;
            return (
              <li key={category.id} className="flex flex-col gap-2">
                <div className="flex items-start justify-between gap-3">
                  <p className="font-manrope min-w-0 break-words text-sm font-semibold leading-snug text-[#121212]">
                    {label}
                  </p>
                  <p className="font-manrope shrink-0 text-sm font-semibold text-[#121212] tabular-nums">
                    ৳{numberFormatter.format(category.revenue)}
                  </p>
                </div>
                <div
                  className="h-2.5 w-full overflow-hidden rounded-full bg-[#F0F1F3]"
                  role="meter"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={category.percent}
                  aria-label={t("barAria", { category: label })}
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FD640F] to-[#FF8A4C]"
                    style={{ width: `${Math.min(100, Math.max(0, category.percent))}%` }}
                  />
                </div>
                <p className="font-plus-jakarta-sans text-xs leading-snug text-[#6D6F78]">
                  {t("meta", {
                    sales: numberFormatter.format(category.sales),
                    aov: numberFormatter.format(category.aov),
                  })}
                </p>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}
