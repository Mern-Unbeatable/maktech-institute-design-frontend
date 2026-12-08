"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

import type {
  AdminPromoCodeStatus,
  AdminPromoEffectivenessDto,
} from "../types";

export type AdminPromoEffectivenessFilter = "all" | AdminPromoCodeStatus;
export type AdminPromoEffectivenessLimit = 5 | 10;

export interface AdminPromoEffectivenessCardProps {
  promos: AdminPromoEffectivenessDto[];
  className?: string;
}

/**
 * Analytics "Promo code effectiveness" card — status pills, active/expired split,
 * ranked codes by attributed revenue.
 * LAYOUT: White `rounded-[14px]` card → header (title/subtitle + Top N) → status pills →
 * active vs expired summary → rows (code, name · redemptions, discount + revenue).
 */
export function AdminPromoEffectivenessCard({
  promos,
  className,
}: AdminPromoEffectivenessCardProps) {
  const t = useTranslations("adminAnalytics.promoEffectiveness");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [statusFilter, setStatusFilter] =
    useState<AdminPromoEffectivenessFilter>("all");
  const [limit, setLimit] = useState<AdminPromoEffectivenessLimit>(5);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const formatRank = (index: number) => String(index + 1).padStart(2, "0");

  const statusSplit = useMemo(() => {
    return promos.reduce(
      (acc, promo) => {
        if (promo.status === "active") acc.active += 1;
        else if (promo.status === "expired") acc.expired += 1;
        else acc.disabled += 1;
        return acc;
      },
      { active: 0, expired: 0, disabled: 0 },
    );
  }, [promos]);

  const visiblePromos = useMemo(() => {
    const filtered =
      statusFilter === "all"
        ? promos
        : promos.filter((promo) => promo.status === statusFilter);
    return [...filtered]
      .sort((a, b) => b.revenueAttributed - a.revenueAttributed)
      .slice(0, limit);
  }, [promos, statusFilter, limit]);

  const statusFilters: {
    value: AdminPromoEffectivenessFilter;
    label: string;
  }[] = [
    { value: "all", label: t("filters.all") },
    { value: "active", label: t("filters.active") },
    { value: "expired", label: t("filters.expired") },
    { value: "disabled", label: t("filters.disabled") },
  ];

  return (
    <section
      aria-labelledby="admin-promo-effectiveness-heading"
      className={cn(
        "flex min-w-0 flex-col overflow-x-clip rounded-[14px] border border-[#E9E9EC] bg-white shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)]",
        className,
      )}
    >
      <div className="flex flex-col gap-3 border-b border-[#EFEDEF] px-4 py-4 sm:flex-row sm:items-start sm:justify-between sm:px-5">
        <div className="min-w-0 flex-1">
          <h2
            id="admin-promo-effectiveness-heading"
            className="font-manrope text-sm font-semibold leading-snug text-[#121212] sm:text-base"
          >
            {t("heading")}
          </h2>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs leading-snug text-[#6D6F78]">
            {t("subtitle")}
          </p>
        </div>
        <label className="sr-only" htmlFor="admin-promo-effectiveness-limit">
          {t("limitLabel")}
        </label>
        <select
          id="admin-promo-effectiveness-limit"
          value={limit}
          onChange={(event) =>
            setLimit(
              Number(event.target.value) as AdminPromoEffectivenessLimit,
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
              {t("activeCodes")}
            </p>
            <p className="font-manrope mt-0.5 text-sm font-bold leading-tight text-[#121212] tabular-nums sm:text-base">
              {numberFormatter.format(statusSplit.active)}
            </p>
          </div>
          <div className="rounded-[10px] bg-[#F5F6F7] px-3 py-2.5">
            <p className="font-plus-jakarta-sans text-[11px] leading-snug text-[#6D6F78] sm:text-xs">
              {t("expiredCodes")}
            </p>
            <p className="font-manrope mt-0.5 text-sm font-bold leading-tight text-[#121212] tabular-nums sm:text-base">
              {numberFormatter.format(statusSplit.expired)}
            </p>
          </div>
        </div>
      </div>

      <ul className="flex flex-col px-2 pt-2 pb-4 sm:px-3 sm:pb-5">
        {visiblePromos.length === 0 ? (
          <li className="font-plus-jakarta-sans px-3 py-8 text-center text-sm text-[#6D6F78]">
            {t("empty")}
          </li>
        ) : (
          visiblePromos.map((promo, index) => {
            const name = isBangla && promo.nameBn ? promo.nameBn : promo.name;
            return (
              <li
                key={promo.id}
                className="flex flex-col gap-2 border-b border-[#EFEDEF] px-2 py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-3.5 sm:px-2.5"
              >
                <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
                  <span className="font-plus-jakarta-sans w-6 shrink-0 text-xs text-[#9CA3AF] tabular-nums">
                    {formatRank(index)}
                  </span>
                  <div className="hidden size-10 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] px-1 sm:flex">
                    <span className="font-manrope truncate text-[10px] font-bold text-[#FD640F] sm:text-xs">
                      {promo.code.slice(0, 6)}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-manrope break-words text-sm font-semibold text-[#121212]">
                      {promo.code}
                    </p>
                    <p className="font-plus-jakarta-sans mt-0.5 text-xs leading-snug text-[#6D6F78]">
                      {name} ·{" "}
                      {t("redemptions", {
                        count: numberFormatter.format(promo.redemptions),
                      })}
                    </p>
                  </div>
                </div>
                <div className="flex items-baseline justify-between gap-3 pl-8 sm:shrink-0 sm:flex-col sm:items-end sm:justify-center sm:pl-0 sm:text-right">
                  <p className="font-manrope text-sm font-semibold text-[#121212] tabular-nums">
                    ৳{numberFormatter.format(promo.revenueAttributed)}
                  </p>
                  <p className="font-plus-jakarta-sans text-[11px] leading-snug text-[#6D6F78] tabular-nums sm:text-xs">
                    {t("discount", {
                      amount: numberFormatter.format(promo.discountGiven),
                    })}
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
