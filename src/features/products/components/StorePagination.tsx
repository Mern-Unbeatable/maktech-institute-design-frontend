"use client";

import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface StorePaginationProps {
  page: number;
  totalPages: number;
  currentCategory?: string;
  currentMinPrice?: string;
  currentMaxPrice?: string;
  currentQuery?: string;
  className?: string;
}

/**
 * Store Pagination matching Figma specification:
 * - « < 1 2 3 ... 10 > »
 * - Every item in its own rounded-[8px] box
 * - Inactive: bg-white border border-neutral-200/90 text-neutral-800
 * - Active: solid brand orange (#FD640F)
 * - Preserves existing URL parameters (query, category, minPrice, maxPrice)
 * - Smooth scroll back to catalog top
 */
export function StorePagination({
  page,
  totalPages,
  currentCategory,
  currentMinPrice,
  currentMaxPrice,
  currentQuery,
  className,
}: StorePaginationProps) {
  const t = useTranslations("coursesPage");
  const searchParams = useSearchParams();

  if (totalPages <= 1) {
    return null;
  }

  const handlePageClick = () => {
    const target = document.getElementById("store-catalog-top");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const getPageHref = (pageNum: number) => {
    const params = new URLSearchParams(searchParams.toString());

    if (currentQuery) params.set("q", currentQuery);
    if (currentCategory && currentCategory !== "all") params.set("category", currentCategory);
    if (currentMinPrice) params.set("minPrice", currentMinPrice);
    if (currentMaxPrice) params.set("maxPrice", currentMaxPrice);

    if (pageNum > 1) {
      params.set("page", String(pageNum));
    } else {
      params.delete("page");
    }

    const query = params.toString();
    return query ? `/store?${query}` : "/store";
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
      aria-label="Store pagination"
      className={cn("flex items-center justify-center gap-1.5 sm:gap-2 font-plus-jakarta-sans", className)}
    >
      {/* First Page Button */}
      <Link
        href={getPageHref(1)}
        onClick={handlePageClick}
        aria-label={t("firstPage")}
        aria-disabled={page <= 1}
        className={cn(
          "flex size-9 sm:size-10 items-center justify-center rounded-[8px] border text-xs font-semibold transition-all duration-150",
          page <= 1
            ? "pointer-events-none border-neutral-200/60 bg-neutral-100/50 text-neutral-400 opacity-60"
            : "border-neutral-200/90 bg-white text-neutral-800 hover:border-[#FD640F] hover:text-[#FD640F] shadow-2xs",
        )}
      >
        <ChevronsLeft className="size-4" aria-hidden="true" />
      </Link>

      {/* Prev Page Button */}
      <Link
        href={getPageHref(Math.max(1, page - 1))}
        onClick={handlePageClick}
        aria-label={t("previousPage")}
        aria-disabled={page <= 1}
        className={cn(
          "flex size-9 sm:size-10 items-center justify-center rounded-[8px] border text-xs font-semibold transition-all duration-150",
          page <= 1
            ? "pointer-events-none border-neutral-200/60 bg-neutral-100/50 text-neutral-400 opacity-60"
            : "border-neutral-200/90 bg-white text-neutral-800 hover:border-[#FD640F] hover:text-[#FD640F] shadow-2xs",
        )}
      >
        <ChevronLeft className="size-4" aria-hidden="true" />
      </Link>

      {/* Page Numbers */}
      {pageItems.map((item, idx) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${idx}`}
              className="flex size-9 sm:size-10 items-center justify-center rounded-[8px] border border-neutral-200/90 bg-white text-xs font-semibold text-neutral-500 select-none shadow-2xs"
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
            aria-current={isCurrent ? "page" : undefined}
            aria-label={t("pageNumber", { page: item })}
            className={cn(
              "flex size-9 sm:size-10 items-center justify-center rounded-[8px] text-xs font-semibold transition-all duration-150",
              isCurrent
                ? "bg-[#FD640F] text-white shadow-xs font-bold"
                : "border border-neutral-200/90 bg-white text-neutral-800 hover:border-[#FD640F] hover:text-[#FD640F] shadow-2xs",
            )}
          >
            {item}
          </Link>
        );
      })}

      {/* Next Page Button */}
      <Link
        href={getPageHref(Math.min(totalPages, page + 1))}
        onClick={handlePageClick}
        aria-label={t("nextPage")}
        aria-disabled={page >= totalPages}
        className={cn(
          "flex size-9 sm:size-10 items-center justify-center rounded-[8px] border text-xs font-semibold transition-all duration-150",
          page >= totalPages
            ? "pointer-events-none border-neutral-200/60 bg-neutral-100/50 text-neutral-400 opacity-60"
            : "border-neutral-200/90 bg-white text-neutral-800 hover:border-[#FD640F] hover:text-[#FD640F] shadow-2xs",
        )}
      >
        <ChevronRight className="size-4" aria-hidden="true" />
      </Link>

      {/* Last Page Button */}
      <Link
        href={getPageHref(totalPages)}
        onClick={handlePageClick}
        aria-label={t("lastPage")}
        aria-disabled={page >= totalPages}
        className={cn(
          "flex size-9 sm:size-10 items-center justify-center rounded-[8px] border text-xs font-semibold transition-all duration-150",
          page >= totalPages
            ? "pointer-events-none border-neutral-200/60 bg-neutral-100/50 text-neutral-400 opacity-60"
            : "border-neutral-200/90 bg-white text-neutral-800 hover:border-[#FD640F] hover:text-[#FD640F] shadow-2xs",
        )}
      >
        <ChevronsRight className="size-4" aria-hidden="true" />
      </Link>
    </nav>
  );
}
