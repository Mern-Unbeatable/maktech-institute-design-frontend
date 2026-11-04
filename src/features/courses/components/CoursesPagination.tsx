"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CoursesPaginationProps {
  page: number;
  totalPages: number;
  currentType?: string;
  currentCategory?: string;
  className?: string;
}

/**
 * High-fidelity pagination matching exact Figma specification:
 * - « < 1 2 3 ... 10 > »
 * - Every item (including chevrons and ellipsis) is housed in its own rounded-[8px] box
 * - Inactive items: bg-white border border-neutral-200/90 text-neutral-800
 * - Active item: solid brand orange (bg-brand-action text-white font-bold)
 * - Preserves existing URL filter params (type, category)
 * - Smoothly scrolls to the top of the course catalog upon page change
 */
export function CoursesPagination({
  page,
  totalPages,
  currentType,
  currentCategory,
  className,
}: CoursesPaginationProps) {
  const t = useTranslations("coursesPage");

  if (totalPages <= 1) {
    return null;
  }

  // Smoothly scroll back to the top of the course catalog
  const handlePageClick = () => {
    const target = document.getElementById("courses-catalog-top");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  // Helper to build the query URL for a specific page number
  const getPageHref = (pageNum: number) => {
    const params = new URLSearchParams();
    if (currentType && currentType !== "all") {
      params.set("type", currentType);
    }
    if (currentCategory && currentCategory !== "all") {
      params.set("category", currentCategory);
    }
    if (pageNum > 1) {
      params.set("page", String(pageNum));
    }
    const query = params.toString();
    return query ? `/courses?${query}` : "/courses";
  };

  // Build page numbers array with ellipsis logic
  const getPageItems = () => {
    const items: (number | "ellipsis")[] = [];

    // If small page count, render all directly
    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(i);
      }
      return items;
    }

    // Always include page 1
    items.push(1);

    const leftSibling = Math.max(page - 1, 2);
    const rightSibling = Math.min(page + 1, totalPages - 1);

    if (leftSibling > 2) {
      items.push("ellipsis");
    }

    for (let i = leftSibling; i <= rightSibling; i++) {
      items.push(i);
    }

    if (rightSibling < totalPages - 1) {
      items.push("ellipsis");
    }

    // Always include last page
    items.push(totalPages);

    return items;
  };

  const pageItems = getPageItems();

  return (
    <nav
      aria-label="Pagination"
      className={cn("flex items-center justify-center gap-1.5 sm:gap-2", className)}
    >
      {/* 1. First Page Button («) */}
      {page > 1 ? (
        <Link
          href={getPageHref(1)}
          onClick={handlePageClick}
          aria-label={t("firstPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action"
        >
          <ChevronsLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none"
        >
          <ChevronsLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}

      {/* 2. Previous Page Button (<) */}
      {page > 1 ? (
        <Link
          href={getPageHref(page - 1)}
          onClick={handlePageClick}
          aria-label={t("previousPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action"
        >
          <ChevronLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none"
        >
          <ChevronLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}

      {/* 3. Numbered Page Buttons & Ellipsis */}
      {pageItems.map((item, index) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-sm font-medium text-neutral-700 select-none"
            >
              ...
            </span>
          );
        }

        const isCurrent = item === page;

        return (
          <Link
            key={item}
            href={getPageHref(item)}
            onClick={handlePageClick}
            scroll={false}
            aria-label={t("pageNumber", { page: item })}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "flex size-8 sm:size-9 items-center justify-center rounded-[8px] text-sm font-medium transition-all duration-150",
              isCurrent
                ? "bg-brand-action text-white font-bold shadow-xs select-none"
                : "border border-neutral-200/90 bg-white text-neutral-800 hover:border-brand-action hover:text-brand-action",
            )}
          >
            {item}
          </Link>
        );
      })}

      {/* 4. Next Page Button (>) */}
      {page < totalPages ? (
        <Link
          href={getPageHref(page + 1)}
          onClick={handlePageClick}
          aria-label={t("nextPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action"
        >
          <ChevronRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none"
        >
          <ChevronRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}

      {/* 5. Last Page Button (») */}
      {page < totalPages ? (
        <Link
          href={getPageHref(totalPages)}
          onClick={handlePageClick}
          aria-label={t("lastPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action"
        >
          <ChevronsRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none"
        >
          <ChevronsRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}
