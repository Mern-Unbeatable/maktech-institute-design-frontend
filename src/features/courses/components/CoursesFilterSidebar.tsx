"use client";

import { SlidersHorizontal, X } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState, useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CoursesFilterSidebarProps {
  currentType?: string;
  currentCategory?: string;
  title?: string;
  availableCountText?: string;
  categories?: Array<{ id: string; label: string }>;
  children?: React.ReactNode;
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
  { id: "video-editing", key: "video-editing" },
  { id: "cyber-security", key: "cyber-security" },
  { id: "industrial-automation", key: "industrial-automation" },
] as const;

/**
 * Filter Sidebar matching Figma Courses Catalog layout:
 * - 2 Separate Cards with #F2F0ED background & rounded-[16px]
 * - Card 1: Course Type (All Type, Online Course, Offline Course, Recorded Course, Free Course)
 * - Card 2: Course Category (All Category, Digital Marketing, Web Development, etc.)
 * - Exact Figma radio buttons: active orange dot with orange ring, inactive solid dark #151515 ring
 * - Sticky on desktop (sticky top-32 self-start)
 * - Mobile/Tablet responsive header trigger & smooth slide-in drawer
 */
export function CoursesFilterSidebar({
  currentType = "free",
  currentCategory = "all",
  title,
  availableCountText,
  categories,
  children,
  className,
}: CoursesFilterSidebarProps) {
  const categoryOptions = [
    { id: "all", label: "" },
    ...(categories ?? CATEGORY_OPTIONS.map((opt) => ({ id: opt.id, label: "" }))),
  ];
  const t = useTranslations("coursesPage");
  const tTypes = useTranslations("coursesPage.types");
  const tCategories = useTranslations("coursesPage.categories");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [isPending, startTransition] = useTransition();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  // Normalise values
  const activeType = currentType || "free";
  const activeCategory = currentCategory || "all";

  // Count filters that differ from the free-class default
  const activeFilterCount =
    (activeType !== "free" ? 1 : 0) + (activeCategory !== "all" ? 1 : 0);

  // Lock body scroll and close on Escape key when drawer is open
  useEffect(() => {
    if (isMobileOpen) {
      const originalOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";

      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === "Escape") {
          setIsMobileOpen(false);
        }
      };

      document.addEventListener("keydown", handleKeyDown);
      return () => {
        document.body.style.overflow = originalOverflow;
        document.removeEventListener("keydown", handleKeyDown);
      };
    }
  }, [isMobileOpen]);

  const handleFilterChange = (filterName: "type" | "category", value: string) => {
    const params = new URLSearchParams(searchParams.toString());

    if (filterName === "type") {
      params.delete("free");
      if (value === "free") {
        params.delete("type");
      } else {
        params.set("type", value);
      }
    } else if (value === "all") {
      params.delete(filterName);
    } else {
      params.set(filterName, value);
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
    <div className="flex flex-col gap-4 font-plus-jakarta-sans">
      {activeFilterCount > 0 && (
        <div className="px-1">
          <button
            type="button"
            onClick={handleResetFilters}
            className="font-plus-jakarta-sans text-xs font-semibold text-brand-action hover:underline cursor-pointer"
          >
            {t("resetFilters")} ({activeFilterCount})
          </button>
        </div>
      )}

      {/* Card 1: Course Type Box */}
      <div className="rounded-[16px] bg-[#F2F0ED] p-5 sm:p-6 transition-colors">
        <h3 className="font-plus-jakarta-sans text-[15px] font-bold text-neutral-900">
          {t("filterTypeHeading")}
        </h3>
        <div
          className="mt-4 flex flex-col gap-3.5"
          role="radiogroup"
          aria-label={t("filterTypeHeading")}
        >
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
                {isSelected ? (
                  <div className="flex size-5 shrink-0 items-center justify-center rounded-full border-[2px] border-brand-action bg-white shadow-xs">
                    <div className="size-2.5 rounded-full bg-brand-action" />
                  </div>
                ) : (
                  <div className="flex size-5 shrink-0 items-center justify-center rounded-full border-[2px] border-neutral-900 bg-transparent transition-colors group-hover:border-brand-action" />
                )}

                <span className="font-plus-jakarta-sans text-[14px] font-medium leading-none text-neutral-900 transition-colors group-hover:text-brand-action">
                  {tTypes(opt.key)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Card 2: Course Category Box */}
      <div className="rounded-[16px] bg-[#F2F0ED] p-5 sm:p-6 transition-colors">
        <h3 className="font-plus-jakarta-sans text-[15px] font-bold text-neutral-900">
          {t("filterCategoryHeading")}
        </h3>
        <div
          className="mt-4 flex flex-col gap-3.5"
          role="radiogroup"
          aria-label={t("filterCategoryHeading")}
        >
          {categoryOptions.map((opt) => {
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
                {isSelected ? (
                  <div className="flex size-5 shrink-0 items-center justify-center rounded-full border-[2px] border-brand-action bg-white shadow-xs">
                    <div className="size-2.5 rounded-full bg-brand-action" />
                  </div>
                ) : (
                  <div className="flex size-5 shrink-0 items-center justify-center rounded-full border-[2px] border-neutral-900 bg-transparent transition-colors group-hover:border-brand-action" />
                )}

                <span className="font-plus-jakarta-sans text-[14px] font-medium leading-none text-neutral-900 transition-colors group-hover:text-brand-action">
                  {opt.id === "all" || !opt.label ? tCategories(opt.id === "all" ? "all" : opt.id) : opt.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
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
      {/* Backdrop with fade transition */}
      <div
        onClick={() => setIsMobileOpen(false)}
        aria-hidden="true"
        className={cn(
          "fixed inset-0 bg-black/50 backdrop-blur-xs transition-opacity duration-300 ease-in-out",
          isMobileOpen ? "opacity-100" : "opacity-0",
        )}
      />

      {/* Sliding Drawer Panel with smooth translateX transition */}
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
              <div className="flex size-8 items-center justify-center rounded-lg bg-brand-action/10 text-brand-action">
                <SlidersHorizontal className="size-4" aria-hidden="true" />
              </div>
              <div>
                <h2 className="font-plus-jakarta-sans text-base font-bold text-neutral-900 leading-tight">
                  {t("filterButton")}
                </h2>
                {activeFilterCount > 0 && (
                  <p className="text-xs text-neutral-500 font-medium">
                    {activeFilterCount} {t("activeFilters").toLowerCase()}
                  </p>
                )}
              </div>
            </div>
            <button
              type="button"
              onClick={() => setIsMobileOpen(false)}
              aria-label={t("closeFilters")}
              className="flex size-8 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 hover:bg-neutral-200 hover:text-neutral-900 transition-colors cursor-pointer"
            >
              <X className="size-4" aria-hidden="true" />
            </button>
          </div>

          {/* Filter Cards */}
          {renderFilterContent()}
        </div>

        {/* Drawer Footer Actions */}
        <div className="mt-8 border-t border-neutral-200/80 pt-4 flex items-center gap-3">
          {activeFilterCount > 0 && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="flex-1 rounded-[10px] border border-neutral-200 py-2.5 text-xs font-semibold text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer font-plus-jakarta-sans text-center"
            >
              {t("resetFilters")}
            </button>
          )}
          <button
            type="button"
            onClick={() => setIsMobileOpen(false)}
            className="flex-1 rounded-[10px] bg-neutral-900 py-2.5 text-xs font-semibold text-white hover:bg-brand-action transition-colors cursor-pointer font-plus-jakarta-sans text-center"
          >
            {t("closeFilters")}
          </button>
        </div>
      </div>
    </div>
  );

  // If children are passed, compose both columns and responsive header trigger inside
  if (children) {
    return (
      <div className={cn("flex flex-col lg:flex-row lg:items-start lg:gap-10 xl:gap-12", className)}>
        {/* Desktop Sticky Sidebar (Hidden on <lg) */}
        <aside
          className={cn(
            "hidden lg:block w-64 xl:w-72 shrink-0 sticky top-32 self-start max-h-[calc(100vh-100px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-opacity font-plus-jakarta-sans",
            isPending && "opacity-70",
          )}
          aria-label="Course Filters"
        >
          {renderFilterContent()}
        </aside>

        {/* Right Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Header Row: Title & Count on left, Filter Button on right for <lg */}
          {(title || availableCountText) && (
            <header className="mb-6 sm:mb-8 flex items-center justify-between gap-4">
              <div>
                {title && (
                  <h1 className="font-manrope text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-900 leading-tight">
                    {title}
                  </h1>
                )}
                {availableCountText && (
                  <p className="mt-1 font-plus-jakarta-sans text-sm font-normal text-neutral-500">
                    {availableCountText}
                  </p>
                )}
              </div>

              {/* Mobile / Tablet Filter Button (Visible on <lg) */}
              <button
                type="button"
                onClick={() => setIsMobileOpen(true)}
                aria-label={t("filterButton")}
                className="flex lg:hidden items-center gap-2 rounded-xl border border-neutral-200 bg-white px-3 sm:px-3.5 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-neutral-800 shadow-xs hover:bg-neutral-50 hover:border-neutral-300 active:scale-95 transition-all cursor-pointer font-plus-jakarta-sans shrink-0"
              >
                <SlidersHorizontal className="size-4 text-brand-action" aria-hidden="true" />
                <span>{t("filterButton")}</span>
                {activeFilterCount > 0 && (
                  <span className="flex size-5 items-center justify-center rounded-full bg-brand-action text-[11px] font-bold text-white leading-none">
                    {activeFilterCount}
                  </span>
                )}
              </button>
            </header>
          )}

          {children}
        </div>

        {/* Mobile / Tablet Smooth Drawer */}
        {mobileDrawer}
      </div>
    );
  }

  // Standalone fallback when children are not provided
  return (
    <>
      {/* Desktop Sticky Sidebar (Hidden on <lg) */}
      <aside
        className={cn(
          "hidden lg:block w-64 xl:w-72 shrink-0 sticky top-32 self-start max-h-[calc(100vh-100px)] overflow-y-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden transition-opacity font-plus-jakarta-sans",
          isPending && "opacity-70",
          className,
        )}
        aria-label="Course Filters"
      >
        {renderFilterContent()}
      </aside>

      {/* Standalone Mobile / Tablet Trigger */}
      <div className="flex items-center justify-between lg:hidden mb-6 py-2 px-3 rounded-lg border border-neutral-200 bg-white shadow-xs font-plus-jakarta-sans">
        <button
          type="button"
          onClick={() => setIsMobileOpen(true)}
          className="flex items-center gap-2 text-sm font-semibold text-neutral-900 focus-visible:outline-none cursor-pointer font-plus-jakarta-sans"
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
            className="font-plus-jakarta-sans text-xs font-semibold text-brand-action hover:underline cursor-pointer"
          >
            {t("resetFilters")}
          </button>
        )}
      </div>

      {/* Mobile Drawer */}
      {mobileDrawer}
    </>
  );
}
