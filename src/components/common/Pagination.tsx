"use client";

import {
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface PaginationProps {
  /** Current active page number (1-based) */
  page: number;
  /** Total number of pages */
  totalPages: number;
  /** Optional base pathname. Defaults to the current active pathname */
  baseUrl?: string;
  /** Optional element ID to smoothly scroll to when page changes */
  scrollToId?: string;
  /** Optional callback invoked on page change */
  onPageChange?: (page: number) => void;
  /** Optional custom outer styling */
  className?: string;
}

/**
 * Universal Common Pagination component matching Figma specification:
 * - Layout: « < 1 2 3 ... 10 > »
 * - Every item is housed in its own rounded-[8px] box
 * - Inactive items: bg-white border border-neutral-200/90 text-neutral-800
 * - Active item: solid brand orange (bg-brand-action text-white font-bold)
 * - Automatically preserves all current URL search query parameters (filters, sorting, search queries)
 * - Smoothly scrolls to target ID or top of window
 */
export function Pagination({
  page,
  totalPages,
  baseUrl,
  scrollToId,
  onPageChange,
  className,
}: PaginationProps) {
  const t = useTranslations("common.pagination");
  const pathname = usePathname();
  const searchParams = useSearchParams();

  if (totalPages <= 1) {
    return null;
  }

  const handlePageClick = (e: React.MouseEvent, targetPage: number) => {
    if (onPageChange) {
      e.preventDefault();
      onPageChange(targetPage);
    }
    if (scrollToId) {
      const target = document.getElementById(scrollToId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const getPageHref = (pageNum: number) => {
    const params = new URLSearchParams(searchParams.toString());
    if (pageNum > 1) {
      params.set("page", String(pageNum));
    } else {
      params.delete("page");
    }
    const query = params.toString();
    const base = baseUrl ?? pathname;
    return query ? `${base}?${query}` : base;
  };

  const getPageItems = () => {
    const items: (number | "ellipsis")[] = [];

    if (totalPages <= 5) {
      for (let i = 1; i <= totalPages; i++) {
        items.push(i);
      }
      return items;
    }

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

    items.push(totalPages);
    return items;
  };

  const pageItems = getPageItems();

  return (
    <nav
      role="navigation"
      aria-label={t("ariaLabel")}
      className={cn(
        "flex flex-wrap items-center justify-center gap-1.5 sm:gap-2 font-plus-jakarta-sans",
        className,
      )}
    >
      {/* 1. First Page Button («) */}
      {page > 1 ? (
        <Link
          href={getPageHref(1)}
          onClick={(e) => handlePageClick(e, 1)}
          aria-label={t("firstPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action shadow-2xs"
        >
          <ChevronsLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none select-none"
        >
          <ChevronsLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}

      {/* 2. Previous Page Button (<) */}
      {page > 1 ? (
        <Link
          href={getPageHref(page - 1)}
          onClick={(e) => handlePageClick(e, page - 1)}
          aria-label={t("previousPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action shadow-2xs"
        >
          <ChevronLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none select-none"
        >
          <ChevronLeft className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}

      {/* 3. Page Numbers & Ellipsis */}
      {pageItems.map((item, index) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-xs sm:text-sm font-medium text-neutral-700 select-none shadow-2xs"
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
            onClick={(e) => handlePageClick(e, item)}
            aria-current={isCurrent ? "page" : undefined}
            aria-label={t("pageNumber", { page: item })}
            scroll={false}
            className={cn(
              "flex size-8 sm:size-9 items-center justify-center rounded-[8px] text-xs sm:text-sm font-semibold transition-all duration-150",
              isCurrent
                ? "bg-brand-action text-white shadow-xs font-bold"
                : "border border-neutral-200/90 bg-white text-neutral-800 hover:border-brand-action hover:text-brand-action shadow-2xs",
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
          onClick={(e) => handlePageClick(e, page + 1)}
          aria-label={t("nextPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action shadow-2xs"
        >
          <ChevronRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none select-none"
        >
          <ChevronRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}

      {/* 5. Last Page Button (») */}
      {page < totalPages ? (
        <Link
          href={getPageHref(totalPages)}
          onClick={(e) => handlePageClick(e, totalPages)}
          aria-label={t("lastPage")}
          scroll={false}
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-neutral-800 transition-colors hover:border-brand-action hover:text-brand-action shadow-2xs"
        >
          <ChevronsRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 sm:size-9 items-center justify-center rounded-[8px] border border-neutral-200/50 bg-white/60 text-neutral-300 pointer-events-none select-none"
        >
          <ChevronsRight className="size-3.5 sm:size-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}

