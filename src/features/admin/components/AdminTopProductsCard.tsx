"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

import type { AdminAnalyticsProductKind, AdminTopProductDto } from "../types";

export type AdminTopProductsFilter = "all" | AdminAnalyticsProductKind;
export type AdminTopProductsLimit = 5 | 10;

export interface AdminTopProductsCardProps {
  products: AdminTopProductDto[];
  className?: string;
}

const AVATAR_TONES = [
  "bg-gradient-to-br from-[#FD640F] to-[#A83800]",
  "bg-gradient-to-br from-[#1C1C1C] to-[#FD640F]",
  "bg-gradient-to-br from-[#FD640F] to-[#1C1C1C]",
  "bg-gradient-to-br from-[#2A2A2A] to-[#FD640F]",
  "bg-gradient-to-br from-[#A83800] to-[#FD640F]",
] as const;

/**
 * Analytics "Top performing products" card — product-kind pills, Top N select, ranked list.
 * LAYOUT: White `rounded-[14px]` card → header (title/subtitle + Top N) → pill filter →
 * numbered rows (avatar initials, name, kind · purchases, revenue).
 */
export function AdminTopProductsCard({
  products,
  className,
}: AdminTopProductsCardProps) {
  const t = useTranslations("adminAnalytics.topProducts");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [kindFilter, setKindFilter] = useState<AdminTopProductsFilter>("all");
  const [limit, setLimit] = useState<AdminTopProductsLimit>(5);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const formatRank = (index: number) =>
    String(index + 1).padStart(2, "0");

  const visibleProducts = useMemo(() => {
    const filtered =
      kindFilter === "all"
        ? products
        : products.filter((product) => product.kind === kindFilter);
    return [...filtered]
      .sort((a, b) => b.revenue - a.revenue)
      .slice(0, limit);
  }, [products, kindFilter, limit]);

  const kindFilters: { value: AdminTopProductsFilter; label: string }[] = [
    { value: "all", label: t("filters.all") },
    { value: "course", label: t("filters.courses") },
    { value: "ebook", label: t("filters.ebooks") },
  ];

  return (
    <section
      aria-labelledby="admin-top-products-heading"
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3 border-b border-[#EFEDEF] px-4 py-4 sm:px-5">
        <div className="min-w-0">
          <h2
            id="admin-top-products-heading"
            className="font-manrope text-sm font-semibold text-[#121212] sm:text-base"
          >
            {t("heading")}
          </h2>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
            {t("subtitle")}
          </p>
        </div>
        <label className="sr-only" htmlFor="admin-top-products-limit">
          {t("limitLabel")}
        </label>
        <select
          id="admin-top-products-limit"
          value={limit}
          onChange={(event) =>
            setLimit(Number(event.target.value) as AdminTopProductsLimit)
          }
          className="font-plus-jakarta-sans shrink-0 cursor-pointer rounded-[6px] border-0 bg-[#F5F6F7] py-1.5 pr-2.5 pl-2.5 text-xs text-[#4A5154] outline-none sm:text-sm"
        >
          <option value={5}>{t("top5")}</option>
          <option value={10}>{t("top10")}</option>
        </select>
      </div>

      <div className="px-4 pt-4 sm:px-5">
        <div
          role="group"
          aria-label={t("filtersLabel")}
          className="flex w-full gap-1 overflow-x-auto rounded-full bg-[#F5F6F7] p-1 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {kindFilters.map((filter) => {
            const isActive = kindFilter === filter.value;
            return (
              <button
                key={filter.value}
                type="button"
                aria-pressed={isActive}
                onClick={() => setKindFilter(filter.value)}
                className={cn(
                  "font-plus-jakarta-sans min-w-0 flex-1 cursor-pointer whitespace-nowrap rounded-full px-2 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-sm",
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
      </div>

      <ul className="flex flex-col px-2 py-2 sm:px-3 sm:py-3">
        {visibleProducts.length === 0 ? (
          <li className="font-plus-jakarta-sans px-3 py-8 text-center text-sm text-[#6D6F78]">
            {t("empty")}
          </li>
        ) : (
          visibleProducts.map((product, index) => {
            const name =
              isBangla && product.nameBn ? product.nameBn : product.name;
            const tone = AVATAR_TONES[index % AVATAR_TONES.length];
            return (
              <li
                key={product.id}
                className="flex items-center gap-3 border-b border-[#EFEDEF] px-2 py-3 last:border-b-0 sm:gap-3.5 sm:px-2.5"
              >
                <span className="font-plus-jakarta-sans w-6 shrink-0 text-xs text-[#9CA3AF] tabular-nums">
                  {formatRank(index)}
                </span>
                <div
                  className={cn(
                    "flex size-10 shrink-0 items-center justify-center rounded-[10px] text-xs font-bold text-white",
                    tone,
                  )}
                  aria-hidden="true"
                >
                  {product.initials}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-manrope truncate text-sm font-semibold text-[#121212]">
                    {name}
                  </p>
                  <p className="font-plus-jakarta-sans mt-0.5 truncate text-xs text-[#6D6F78]">
                    {t(`kinds.${product.kind}`)} ·{" "}
                    {t("purchases", {
                      count: numberFormatter.format(product.purchases),
                    })}
                  </p>
                </div>
                <p className="font-manrope shrink-0 text-sm font-semibold text-[#121212] tabular-nums">
                  ৳{numberFormatter.format(product.revenue)}
                </p>
              </li>
            );
          })
        )}
      </ul>
    </section>
  );
}
