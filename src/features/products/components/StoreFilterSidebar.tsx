"use client";

import { Check, Filter, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState, useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface StoreFilterSidebarProps {
  currentCategory?: string;
  currentMinPrice?: string;
  currentMaxPrice?: string;
  currentQuery?: string;
  eyebrow?: string;
  title?: string;
  subtitleCount?: string;
  children?: React.ReactNode;
  className?: string;
}

const STORE_CATEGORIES = [
  { id: "all", key: "all" },
  { id: "Digital Marketing", key: "digital-marketing" },
  { id: "Web Development", key: "web-development" },
  { id: "AI & Automation", key: "ai-automation" },
  { id: "AI & Data Science", key: "ai-data-science" },
  { id: "Graphics Design", key: "graphic-design" },
  { id: "Cyber Security", key: "cyber-security" },
  { id: "IELTS", key: "ielts" },
  { id: "Mobile App Development", key: "mobile-app-development" },
  { id: "Business & Entrepreneurship", key: "business-entrepreneurship" },
  { id: "Networking & IT Support", key: "networking-it-support" },
  { id: "Other categories", key: "other-categories" },
] as const;

/**
 * Store Filter Sidebar translated directly from Figma specification:
 * - Left column filter panel on desktop (w-60 xl:w-64 sticky top-28 self-start)
 * - Heading: "Filters"
 * - Price range block: numeric inputs for min & max price
 * - Categories block: custom styled checkbox items
 * - "Clear all filters" action
 * - Responsive mobile & tablet header trigger with smooth 300ms slide-in drawer
 */
export function StoreFilterSidebar({
  currentCategory = "all",
  currentMinPrice = "",
  currentMaxPrice = "",
  currentQuery = "",
  eyebrow,
  title,
  subtitleCount,
  children,
  className,
}: StoreFilterSidebarProps) {
  const t = useTranslations("storePage");
  const tCat = useTranslations("storePage.categories");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // State for price range inputs synced with props
  const [minPrice, setMinPrice] = useState(currentMinPrice);
  const [maxPrice, setMaxPrice] = useState(currentMaxPrice);
  const [prevMinPrice, setPrevMinPrice] = useState(currentMinPrice);
  const [prevMaxPrice, setPrevMaxPrice] = useState(currentMaxPrice);

  if (prevMinPrice !== currentMinPrice) {
    setPrevMinPrice(currentMinPrice);
    setMinPrice(currentMinPrice);
  }

  if (prevMaxPrice !== currentMaxPrice) {
    setPrevMaxPrice(currentMaxPrice);
    setMaxPrice(currentMaxPrice);
  }

  // Lock body scroll and Escape key listener when mobile drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") setIsMobileOpen(false);
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isMobileOpen]);

  // Active filter count
  const isCategoryFiltered = currentCategory && currentCategory.toLowerCase() !== "all";
  const isMinPriceFiltered = Boolean(currentMinPrice && currentMinPrice !== "0");
  const isMaxPriceFiltered = Boolean(currentMaxPrice);
  const isQueryFiltered = Boolean(currentQuery);

  const activeFilterCount =
    (isCategoryFiltered ? 1 : 0) +
    (isMinPriceFiltered ? 1 : 0) +
    (isMaxPriceFiltered ? 1 : 0) +
    (isQueryFiltered ? 1 : 0);

  const updateFilters = (updates: Record<string, string | undefined>) => {
    const params = new URLSearchParams(searchParams.toString());

    Object.entries(updates).forEach(([key, val]) => {
      if (!val || val === "all") {
        params.delete(key);
      } else {
        params.set(key, val);
      }
    });

    params.delete("page");

    startTransition(() => {
      const queryString = params.toString();
      const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
      router.push(targetUrl, { scroll: false });
    });
  };

  const handleCategorySelect = (categoryId: string) => {
    updateFilters({ category: categoryId === currentCategory ? "all" : categoryId });
  };

  const handlePriceBlurOrSubmit = () => {
    updateFilters({
      minPrice: minPrice.trim() ? minPrice.trim() : undefined,
      maxPrice: maxPrice.trim() ? maxPrice.trim() : undefined,
    });
  };

  const handleClearAll = () => {
    setMinPrice("");
    setMaxPrice("");
    startTransition(() => {
      router.push(pathname, { scroll: false });
      setIsMobileOpen(false);
    });
  };

  const renderFilterPanel = () => (
    <div className="flex flex-col gap-4 font-plus-jakarta-sans">
      {/* Card 1: Price Range Box */}
      <div className="rounded-[16px] bg-[#F2F0ED] p-5 sm:p-6 transition-colors">
        <h3 className="font-plus-jakarta-sans text-[15px] font-bold text-neutral-900">
          {t("priceRange")}
        </h3>

        <div className="mt-4 flex items-center gap-3">
          <div className="flex-1">
            <label htmlFor="min-price-input" className="block text-[12px] font-medium text-neutral-600 mb-1.5">
              {t("minPrice")}
            </label>
            <input
              id="min-price-input"
              type="number"
              min="0"
              placeholder="0"
              value={minPrice}
              onChange={(e) => setMinPrice(e.target.value)}
              onBlur={handlePriceBlurOrSubmit}
              onKeyDown={(e) => e.key === "Enter" && handlePriceBlurOrSubmit()}
              className="w-full rounded-[10px] border border-neutral-300 bg-white px-3 py-2 text-[14px] font-medium text-neutral-900 focus:border-brand-action focus:outline-none transition-colors"
            />
          </div>

          <span className="text-neutral-400 text-sm mt-6">-</span>

          <div className="flex-1">
            <label htmlFor="max-price-input" className="block text-[12px] font-medium text-neutral-600 mb-1.5">
              {t("maxPrice")}
            </label>
            <input
              id="max-price-input"
              type="number"
              min="0"
              placeholder="1000"
              value={maxPrice}
              onChange={(e) => setMaxPrice(e.target.value)}
              onBlur={handlePriceBlurOrSubmit}
              onKeyDown={(e) => e.key === "Enter" && handlePriceBlurOrSubmit()}
              className="w-full rounded-[10px] border border-neutral-300 bg-white px-3 py-2 text-[14px] font-medium text-neutral-900 focus:border-brand-action focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Card 2: Categories Box */}
      <div className="rounded-[16px] bg-[#F2F0ED] p-5 sm:p-6 transition-colors">
        <h3 className="font-plus-jakarta-sans text-[15px] font-bold text-neutral-900">
          {t("categoriesHeading")}
        </h3>

        <div
          className="mt-4 flex flex-col gap-3.5"
          role="group"
          aria-label={t("categoriesHeading")}
        >
          {STORE_CATEGORIES.map((cat) => {
            const isSelected =
              cat.id === "all"
                ? !currentCategory || currentCategory.toLowerCase() === "all"
                : currentCategory.toLowerCase() === cat.id.toLowerCase();

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleCategorySelect(cat.id)}
                className="group flex cursor-pointer items-center gap-3 text-left focus-visible:outline-none"
              >
                {/* Custom Checkbox matching 20px size of radio */}
                <div
                  className={cn(
                    "flex size-5 shrink-0 items-center justify-center rounded-[5px] border-[2px] transition-colors",
                    isSelected
                      ? "border-brand-action bg-brand-action text-white shadow-xs"
                      : "border-neutral-900 bg-transparent group-hover:border-brand-action",
                  )}
                >
                  {isSelected && <Check className="size-3.5 stroke-[3]" />}
                </div>

                <span
                  className="font-plus-jakarta-sans text-[14px] font-medium leading-none text-neutral-900 transition-colors group-hover:text-brand-action"
                >
                  {tCat(cat.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Bottom Clear all button if any active filter */}
      {activeFilterCount > 0 && (
        <div className="pt-2 px-1">
          <button
            type="button"
            onClick={handleClearAll}
            className="flex items-center gap-1.5 font-plus-jakarta-sans text-xs font-semibold text-brand-action hover:underline cursor-pointer"
          >
            <RotateCcw className="size-3.5" />
            <span>{t("clearAllFilters")} ({activeFilterCount})</span>
          </button>
        </div>
      )}
    </div>
  );

  const mobileDrawer = (
    <div
      className={cn(
        "fixed inset-0 z-50 flex lg:hidden font-plus-jakarta-sans",
        isMobileOpen ? "pointer-events-auto visible" : "pointer-events-none invisible",
      )}
      style={{
        transition: isMobileOpen
          ? "visibility 0s linear 0s"
          : "visibility 0s linear 300ms",
      }}
      aria-hidden={!isMobileOpen}
    >
      {/* Backdrop */}
      <div
        onClick={() => setIsMobileOpen(false)}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ease-in-out",
          isMobileOpen ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Slide-in Drawer Panel */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label={t("filterButton")}
        className={cn(
          "relative ml-auto flex h-full w-[85%] max-w-[340px] flex-col justify-between bg-white p-5 sm:p-6 shadow-2xl overflow-y-auto transition-transform duration-300 ease-out font-plus-jakarta-sans",
          isMobileOpen ? "translate-x-0" : "translate-x-full",
        )}
      >
        <div>
          {/* Drawer Header */}
          <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4 mb-5">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 items-center justify-center rounded-lg bg-[#FD640F]/10 text-[#FD640F]">
                <Filter className="size-4" aria-hidden="true" />
              </div>
              <h2 className="font-plus-jakarta-sans text-base font-bold text-neutral-900 leading-tight">
                {t("filterButton")}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              aria-label={t("closeFilters")}
              className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200 transition-colors cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Filter Panel Content */}
          {renderFilterPanel()}
        </div>

        {/* Drawer Actions */}
        <div className="mt-8 border-t border-neutral-200/80 pt-4 flex items-center gap-3">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="flex-1 rounded-[10px] border border-neutral-200 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer text-center"
            >
              {t("clearAllFilters")}
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="flex-1 rounded-[10px] bg-neutral-900 py-2.5 text-xs font-semibold text-white hover:bg-[#FD640F] transition-colors cursor-pointer text-center"
          >
            {t("closeFilters")}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={cn("flex flex-col lg:flex-row lg:items-start lg:gap-10 xl:gap-12", className)}>
      {/* Desktop Sticky Filters Sidebar */}
      <aside
        className={cn(
          "hidden lg:block w-64 xl:w-72 shrink-0 sticky top-32 self-start max-h-[calc(100vh-100px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-opacity font-plus-jakarta-sans",
          isPending && "opacity-70",
        )}
        aria-label="Book Filters"
      >
        {renderFilterPanel()}
      </aside>

      {/* Main Catalog Area */}
      <div className="flex-1 min-w-0">
        {/* Header: Title first, then count + filter on one row */}
        <header className="mb-6 sm:mb-8 flex flex-col gap-3 sm:gap-4">
          <div>
            {eyebrow && (
              <p className="text-xs font-bold uppercase tracking-wider text-[#FD640F]">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2 className="mt-1 font-manrope text-2xl sm:text-3xl font-bold text-neutral-900 leading-tight">
                {title}
              </h2>
            )}
          </div>

          <div className="flex items-center justify-between gap-3">
            {subtitleCount ? (
              <p className="min-w-0 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500">
                {subtitleCount}
              </p>
            ) : (
              <span />
            )}

            {/* Mobile & Tablet Filter Button (Visible on <lg) */}
            <button
              type="button"
              onClick={() => setIsMobileOpen(true)}
              aria-label={t("filterButton")}
              className="flex lg:hidden items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 sm:px-3.5 py-2 text-xs sm:text-sm font-semibold text-neutral-800 shadow-xs hover:bg-neutral-50 hover:border-neutral-300 active:scale-95 transition-all cursor-pointer shrink-0"
            >
              <SlidersHorizontal className="size-4 text-[#FD640F]" aria-hidden="true" />
              <span>{t("filterButton")}</span>
              {activeFilterCount > 0 && (
                <span className="flex size-5 items-center justify-center rounded-full bg-[#FD640F] text-[11px] font-bold text-white leading-none">
                  {activeFilterCount}
                </span>
              )}
            </button>
          </div>
        </header>

        {children}
      </div>

      {/* Mobile Drawer */}
      {mobileDrawer}
    </div>
  );
}
