"use client";

import { ArrowLeft, RotateCcw, ShoppingBag } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { CartItemDto } from "../types";
import { CartItemCard } from "./CartItemCard";

export interface CartItemListProps {
  items: CartItemDto[];
  locale: string;
  onRemove: (id: string) => void;
  onToggleSelect: (id: string, isSelected: boolean) => void;
  onToggleSelectAll: (isSelected: boolean) => void;
  onClearCart: () => void;
  className?: string;
}

/**
 * Cart Item List container translated directly from Figma specification:
 * - Subheader bar with "Continue Browsing Courses" on the left and "Clear Entire Cart" on the right
 * - Vertical stack of CartItemCards with 16px gap
 * - Responsive empty cart state when all items are cleared
 */
export function CartItemList({
  items,
  locale,
  onRemove,
  onToggleSelect,
  onToggleSelectAll,
  onClearCart,
  className,
}: CartItemListProps) {
  const t = useTranslations("cart");
  const selectedCount = items.filter((item) => item.isSelected !== false).length;
  const allSelected = items.length > 0 && selectedCount === items.length;

  return (
    <div className={cn("flex flex-col gap-5 sm:gap-6", className)}>
      {/* Sub-header Navigation & Clear Action */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <Link
          href="/courses"
          className="inline-flex items-center gap-2 font-plus-jakarta-sans text-sm font-bold text-[#1B1C1A] hover:text-[#FE6510] transition-colors"
        >
          <ArrowLeft className="size-4 text-[#1B1C1A]" aria-hidden="true" />
          <span>{t("continueBrowsing")}</span>
        </Link>

        {items.length > 0 && (
          <button
            type="button"
            onClick={onClearCart}
            className="inline-flex items-center gap-1.5 font-plus-jakarta-sans text-xs font-semibold text-[#444748] hover:text-[#BA1A1A] transition-colors cursor-pointer"
          >
            <RotateCcw className="size-3.5 text-[#444748]" aria-hidden="true" />
            <span>{t("clearEntireCart")}</span>
          </button>
        )}
      </div>

      {/* Cart Items List */}
      {items.length > 0 ? (
        <div className="flex flex-col gap-4">
          <label className="flex cursor-pointer items-center justify-between gap-3 rounded-[12px] border border-neutral-200/80 bg-white px-4 py-3">
            <span className="inline-flex items-center gap-2.5 font-plus-jakarta-sans text-sm font-semibold text-[#1B1C1A]">
              <input
                type="checkbox"
                checked={allSelected}
                ref={(element) => {
                  if (element) {
                    element.indeterminate =
                      selectedCount > 0 && selectedCount < items.length;
                  }
                }}
                onChange={(event) => onToggleSelectAll(event.target.checked)}
                className="size-5 cursor-pointer rounded border-neutral-300 accent-[#FE6510]"
              />
              <span>{t("selectAll")}</span>
            </span>
            <span className="font-plus-jakarta-sans text-xs font-semibold text-[#444748]">
              {t("selectedCount", {
                selected: selectedCount,
                total: items.length,
              })}
            </span>
          </label>

          {items.map((item) => (
            <CartItemCard
              key={item.id}
              item={item}
              locale={locale}
              onRemove={onRemove}
              onToggleSelect={onToggleSelect}
            />
          ))}
        </div>
      ) : (
        /* Empty Cart State */
        <div className="rounded-[16px] border border-neutral-200/80 bg-white p-8 sm:p-12 text-center flex flex-col items-center justify-center">
          <div className="size-16 rounded-full bg-[#FFDBCD] flex items-center justify-center mb-4">
            <ShoppingBag className="size-8 text-[#FE6510]" aria-hidden="true" />
          </div>
          <h3 className="font-manrope text-xl sm:text-2xl font-bold text-[#1B1C1A]">
            {t("emptyCartTitle")}
          </h3>
          <p className="mt-2 max-w-md font-plus-jakarta-sans text-sm text-[#444748]">
            {t("emptyCartSubtitle")}
          </p>
          <Link
            href="/courses"
            className="mt-6 inline-flex items-center justify-center rounded-[12px] bg-[#FD640F] px-6 py-3 font-plus-jakarta-sans text-sm font-bold text-white shadow-md hover:bg-[#e05609] transition-all"
          >
            {t("browseCourses")}
          </Link>
        </div>
      )}
    </div>
  );
}

