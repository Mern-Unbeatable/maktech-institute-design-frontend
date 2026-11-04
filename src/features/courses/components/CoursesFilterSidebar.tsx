"use client";

import { Filter, SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useState, useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CoursesFilterSidebarProps {
  currentType?: string;
  currentCategory?: string;
  className?: string;
}

const TYPE_OPTIONS = [
  { id: "all", key: "all" },
  { id: "online", key: "online" },
  { id: "offline", key: "offline" },
  { id: "recorded", key: "recorded" },
  { id: "free", key: "free" },
] as const;

const CATEGORY_OPTIONS = [
  { id: "all", key: "all" },
  { id: "digital-marketing", key: "digital-marketing" },
  { id: "web-development", key: "web-development" },
  { id: "mobile-app-development", key: "mobile-app-development" },
  { id: "networking-it-support", key: "networking-it-support" },
  { id: "ai-data-science", key: "ai-data-science" },
  { id: "ai-automation", key: "ai-automation" },
  { id: "graphic-design", key: "graphic-design" },
  { id: "cyber-security", key: "cyber-security" },
] as const;

/**
 * Filter Sidebar matching Figma Courses Catalog layout:
 * - Top Group: Course Type (All Type, Online Course, Offline Course, Recorded Course, Free Course)
 * - Bottom Group: Course Category (All Category, Digital Marketing, Web Development, etc.)
 * - Figma-matched custom orange radio button with dot indicator
 * - Mobile responsive drawer toggle
 */
export function CoursesFilterSidebar({
  currentType = "all",
  currentCategory = "all",
  className,
}: CoursesFilterSidebarProps) {
  const t = useTranslations("coursesPage");
  const tTypes = useTranslations("coursesPage.types");
  const tCategories = useTranslations("coursesPage.categories");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Normalise values
  const activeType = currentType || "all";
  const activeCategory = currentCategory || "all";

  // Count active non-default filters
  const activeFilterCount =
    (activeType !== "all" ? 1 : 0) + (activeCategory !== "all" ? 1 : 0);

  const handleFilterChange = (filterName: "type" | "category", value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (value === "all") {
      params.delete(filterName);
      if (filterName === "type") {
        params.delete("free");
      }
    } else {
      params.set(filterName, value);
      if (filterName === "type" && value === "free") {
        params.delete("free");
      }
    }

    // Reset pagination on filter change
    params.delete("page");

    startTransition(() => {
      const queryString = params.toString();
      const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
      router.push(targetUrl, { scroll: false });
    });
  };

  const handleResetFilters = () => {
    startTransition(() => {
      router.push(pathname, { scroll: false });
      setIsMobileOpen(false);
    });
  };

  const renderFilterContent = () => (
    <div className="flex flex-col">
      {/* Group 1: Course Type */}
      <div>
        <h3 className="font-manrope text-sm font-semibold tracking-wide text-neutral-500">
          {t("filterTypeHeading")}
        </h3>
        <div className="mt-4 flex flex-col gap-3" role="radiogroup" aria-label={t("filterTypeHeading")}>
          {TYPE_OPTIONS.map((opt) => {
            const isSelected = activeType === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleFilterChange("type", opt.id)}
                className="group flex cursor-pointer items-center gap-3 text-left focus-visible:outline-none"
              >
                {/* Figma Custom Radio Circle */}
                <div
                  className={cn(
                    "flex size-4.5 shrink-0 items-center justify-center rounded-full border transition-all duration-150",
                    isSelected
                      ? "border-brand-action bg-white shadow-xs"
                      : "border-neutral-300 bg-white group-hover:border-neutral-400",
                  )}
                >
                  {isSelected && (
                    <div className="size-2 rounded-full bg-brand-action" />
                  )}
                </div>

                <span
                  className={cn(
                    "text-sm leading-tight transition-colors",
                    isSelected
                      ? "font-semibold text-neutral-900"
                      : "font-normal text-neutral-600 group-hover:text-neutral-900",
                  )}
                >
                  {tTypes(opt.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Group 2: Course Category */}
      <div className="mt-8">
        <h3 className="font-manrope text-sm font-semibold tracking-wide text-neutral-500">
          {t("filterCategoryHeading")}
        </h3>
        <div className="mt-4 flex flex-col gap-3" role="radiogroup" aria-label={t("filterCategoryHeading")}>
          {CATEGORY_OPTIONS.map((opt) => {
            const isSelected = activeCategory === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                onClick={() => handleFilterChange("category", opt.id)}
                className="group flex cursor-pointer items-center gap-3 text-left focus-visible:outline-none"
              >
                {/* Figma Custom Radio Circle */}
                <div
                  className={cn(
                    "flex size-4.5 shrink-0 items-center justify-center rounded-full border transition-all duration-150",
                    isSelected
                      ? "border-brand-action bg-white shadow-xs"
                      : "border-neutral-300 bg-white group-hover:border-neutral-400",
                  )}
                >
                  {isSelected && (
                    <div className="size-2 rounded-full bg-brand-action" />
                  )}
                </div>

                <span
                  className={cn(
                    "text-sm leading-tight transition-colors",
                    isSelected
                      ? "font-semibold text-neutral-900"
                      : "font-normal text-neutral-600 group-hover:text-neutral-900",
                  )}
                >
                  {tCategories(opt.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Reset Filters button if any filter is active */}
      {activeFilterCount > 0 && (
        <div className="mt-8 pt-4 border-t border-neutral-200">
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-xs font-semibold text-brand-action hover:underline cursor-pointer"
          >
            {t("resetFilters")} ({activeFilterCount})
          </button>
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Sticky/Static Sidebar (Hidden on <lg) */}
      <aside
        className={cn(
          "hidden lg:block w-56 xl:w-64 shrink-0 transition-opacity",
          isPending && "opacity-70",
          className,
        )}
        aria-label="Course Filters"
      >
        {renderFilterContent()}
      </aside>

      {/* Mobile / Tablet Filter Toggle Trigger Bar (Visible on <lg) */}
      <div className="flex items-center justify-between lg:hidden mb-6 py-2 px-3 rounded-lg border border-neutral-200 bg-white shadow-xs">
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          className="flex items-center gap-2 text-sm font-semibold text-neutral-900 focus-visible:outline-none cursor-pointer"
        >
          <SlidersHorizontal className="size-4 text-brand-action" aria-hidden="true" />
          <span>{t("filterButton")}</span>
          {activeFilterCount > 0 && (
            <span className="flex size-5 items-center justify-center rounded-full bg-brand-action text-[11px] font-bold text-white">
              {activeFilterCount}
            </span>
          )}
        </button>

        {activeFilterCount > 0 && (
          <button
            type="button"
            onClick={handleResetFilters}
            className="text-xs font-semibold text-brand-action hover:underline cursor-pointer"
          >
            {t("resetFilters")}
          </button>
        )}
      </div>

      {/* Mobile Drawer Backdrop and Off-Canvas Modal */}
      {isMobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            onClick={() => setIsMobileOpen(false)}
            aria-hidden="true"
            className="fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity animate-fade-in"
          />

          <div
            role="dialog"
            aria-modal="true"
            aria-label={t("filterButton")}
            className="relative ml-auto flex h-full w-[85%] max-w-[320px] flex-col justify-between bg-white p-6 shadow-2xl overflow-y-auto"
          >
            <div>
              <div className="flex items-center justify-between border-b border-neutral-200 pb-4 mb-6">
                <div className="flex items-center gap-2">
                  <Filter className="size-5 text-brand-action" aria-hidden="true" />
                  <h2 className="font-manrope text-base font-bold text-neutral-900">
                    {t("filterButton")}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsMobileOpen(false)}
                  aria-label={t("closeFilters")}
                  className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200 cursor-pointer"
                >
                  <X className="size-4" aria-hidden="true" />
                </button>
              </div>

              {renderFilterContent()}
            </div>

            <div className="mt-8 border-t border-neutral-200 pt-4">
              <button
                type="button"
                onClick={() => setIsMobileOpen(false)}
                className="w-full rounded-[10px] bg-neutral-900 py-3 text-sm font-semibold text-white hover:bg-brand-action transition-colors cursor-pointer"
              >
                {t("closeFilters")}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
