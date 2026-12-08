"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

import type {
  AdminAffiliatePerformanceDto,
  AdminAffiliateStatus,
} from "../types";

export type AdminAffiliatePerformanceFilter = "all" | AdminAffiliateStatus;
export type AdminAffiliatePerformanceLimit = 5 | 10;

export interface AdminAffiliatePerformanceCardProps {
  affiliates: AdminAffiliatePerformanceDto[];
  className?: string;
}

const AVATAR_TONES = [
  "bg-gradient-to-br from-[#FD640F] to-[#A83800]",
  "bg-gradient-to-br from-[#1C1C1C] to-[#FD640F]",
  "bg-gradient-to-br from-[#FD640F] to-[#1C1C1C]",
  "bg-gradient-to-br from-[#2A2A2A] to-[#FD640F]",
  "bg-gradient-to-br from-[#A83800] to-[#FD640F]",
] as const;

const STATUS_DOT: Record<AdminAffiliateStatus, string> = {
  active: "bg-[#22C55E]",
  new: "bg-[#FD640F]",
  suspended: "bg-[#9CA3AF]",
};

/**
 * Analytics "Affiliate performance" card — status pills, paid vs pending strip, ranked list.
 * LAYOUT: White `rounded-[14px]` card → header (title/subtitle + Top N) → status pills →
 * commission paid/pending summary → numbered rows (avatar, name, role · sales, commission).
 */
export function AdminAffiliatePerformanceCard({
  affiliates,
  className,
}: AdminAffiliatePerformanceCardProps) {
  const t = useTranslations("adminAnalytics.affiliatePerformance");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [statusFilter, setStatusFilter] =
    useState<AdminAffiliatePerformanceFilter>("all");
  const [limit, setLimit] = useState<AdminAffiliatePerformanceLimit>(5);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const formatRank = (index: number) => String(index + 1).padStart(2, "0");

  const commissionTotals = useMemo(() => {
    return affiliates.reduce(
      (acc, affiliate) => {
        acc.paid += affiliate.commissionPaid;
        acc.pending += affiliate.commissionPending;
        return acc;
      },
      { paid: 0, pending: 0 },
    );
  }, [affiliates]);

  const visibleAffiliates = useMemo(() => {
    const filtered =
      statusFilter === "all"
        ? affiliates
        : affiliates.filter((affiliate) => affiliate.status === statusFilter);
    return [...filtered]
      .sort((a, b) => b.referredSales - a.referredSales)
      .slice(0, limit);
  }, [affiliates, statusFilter, limit]);

  const statusFilters: {
    value: AdminAffiliatePerformanceFilter;
    label: string;
  }[] = [
    { value: "all", label: t("filters.all") },
    { value: "active", label: t("filters.active") },
    { value: "new", label: t("filters.new") },
    { value: "suspended", label: t("filters.suspended") },
  ];

  return (
    <section
      aria-labelledby="admin-affiliate-performance-heading"
      className={cn(
        "flex min-w-0 flex-col overflow-x-clip rounded-[14px] border border-[#E9E9EC] bg-white shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)]",
        className,
      )}
    >
      <div className="flex flex-col gap-3 border-b border-[#EFEDEF] px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div className="min-w-0 flex-1">
          <h2
            id="admin-affiliate-performance-heading"
            className="font-manrope text-sm font-semibold leading-snug text-[#121212] sm:text-base"
          >
            {t("heading")}
          </h2>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs leading-snug text-[#6D6F78]">
            {t("subtitle")}
          </p>
        </div>
        <label className="sr-only" htmlFor="admin-affiliate-performance-limit">
          {t("limitLabel")}
        </label>
        <select
          id="admin-affiliate-performance-limit"
          value={limit}
          onChange={(event) =>
            setLimit(
              Number(event.target.value) as AdminAffiliatePerformanceLimit,
            )
          }
          className="font-plus-jakarta-sans w-fit shrink-0 cursor-pointer self-end rounded-[6px] border-0 bg-[#F5F6F7] py-1.5 pr-2.5 pl-2.5 text-xs text-[#4A5154] outline-none sm:self-start sm:text-sm"
        >
          <option value={5}>{t("top5")}</option>
          <option value={10}>{t("top10")}</option>
        </select>
      </div>

      <div className="flex flex-col gap-3 px-4 pt-4 pb-1 sm:px-5">
        <div
          role="group"
          aria-label={t("filtersLabel")}
          className="grid w-full grid-cols-4 gap-1 rounded-full bg-[#F5F6F7] p-1"
        >
          {statusFilters.map((filter) => {
            const isActive = statusFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setStatusFilter(filter.value)}
                className={cn(
                  "font-plus-jakarta-sans cursor-pointer rounded-full px-1 py-1.5 text-center text-[10px] font-semibold leading-tight transition-colors sm:px-2 sm:text-sm",
                  isActive
                    ? "bg-white text-[#121212] shadow-sm"
                    : "text-[#6D6F78] hover:text-[#121212]",
                )}
              >
                {filter.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 gap-2 sm:gap-3">
          <div className="rounded-[10px] bg-[#FFF3EB] px-3 py-2.5">
            <p className="font-plus-jakarta-sans text-[11px] leading-snug text-[#A83800] sm:text-xs">
              {t("commissionPaid")}
            </p>
            <p className="font-manrope mt-0.5 text-sm font-bold leading-tight text-[#121212] tabular-nums sm:text-base">
              ৳{numberFormatter.format(commissionTotals.paid)}
            </p>
          </div>
          <div className="rounded-[10px] bg-[#F5F6F7] px-3 py-2.5">
            <p className="font-plus-jakarta-sans text-[11px] leading-snug text-[#6D6F78] sm:text-xs">
              {t("commissionPending")}
            </p>
            <p className="font-manrope mt-0.5 text-sm font-bold leading-tight text-[#121212] tabular-nums sm:text-base">
              ৳{numberFormatter.format(commissionTotals.pending)}
            </p>
          </div>
        </div>
      </div>

      <ul className="flex flex-col px-2 pt-2 pb-4 sm:px-3 sm:pb-5">
        {visibleAffiliates.length === 0 ? (
          <li className="font-plus-jakarta-sans px-3 py-8 text-center text-sm text-[#6D6F78]">
            {t("empty")}
          </li>
        ) : (
          visibleAffiliates.map((affiliate, index) => {
            const name =
              isBangla && affiliate.nameBn ? affiliate.nameBn : affiliate.name;
            const tone = AVATAR_TONES[index % AVATAR_TONES.length];
            return (
              <li
                key={affiliate.id}
                className="flex flex-col gap-2 border-b border-[#EFEDEF] px-2 py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-3.5 sm:px-2.5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
                  <span className="font-plus-jakarta-sans w-6 shrink-0 text-xs text-[#9CA3AF] tabular-nums">
                    {formatRank(index)}
                  </span>
                  <div
                    className={cn(
                      "flex size-9 shrink-0 items-center justify-center rounded-[10px] text-xs font-bold text-white sm:size-10",
                      tone,
                    )}
                    aria-hidden="true"
                  >
                    {affiliate.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <p className="font-manrope break-words text-sm font-semibold text-[#121212]">
                        {name}
                      </p>
                      <span
                        className={cn(
                          "size-1.5 shrink-0 rounded-full",
                          STATUS_DOT[affiliate.status],
                        )}
                        title={t(`statuses.${affiliate.status}`)}
                        aria-label={t(`statuses.${affiliate.status}`)}
                      />
                    </div>
                    <p className="font-plus-jakarta-sans mt-0.5 text-xs leading-snug text-[#6D6F78]">
                      {t(`roles.${affiliate.role}`)} ·{" "}
                      {t("referredSales", {
                        amount: numberFormatter.format(affiliate.referredSales),
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-3 pl-8 sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:pl-0 sm:text-right">
                  <p className="font-manrope text-sm font-semibold text-[#121212] tabular-nums">
                    ৳{numberFormatter.format(affiliate.commission)}
                  </p>
                  <p className="font-plus-jakarta-sans text-[11px] leading-snug text-[#6D6F78] sm:text-xs">
                    {t("commissionLabel")}
                  </p>
                </div>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}
