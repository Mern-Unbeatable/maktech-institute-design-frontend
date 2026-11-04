import { ChevronLeft, ChevronRight } from "lucide-react";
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
 * Pagination component matching Figma specification:
 * - `<  1  [2]  3  ...  15  >`
 * - Active page with solid brand orange box/pill
 * - Left and right chevrons with accessible disabled states
 * - Preserves existing URL filter params (type, category)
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
    if (totalPages <= 7) {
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
      {/* Previous Page Chevron Button */}
      {page > 1 ? (
        <Link
          href={getPageHref(page - 1)}
          aria-label={t("previousPage")}
          scroll={false}
          className="flex size-8 items-center justify-center rounded-[6px] text-neutral-600 transition-colors hover:bg-neutral-200/60 hover:text-neutral-900"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-[6px] text-neutral-300 pointer-events-none"
        >
          <ChevronLeft className="size-4" aria-hidden="true" />
        </span>
      )}

      {/* Numbered Page Buttons & Ellipsis */}
      {pageItems.map((item, index) => {
        if (item === "ellipsis") {
          return (
            <span
              key={`ellipsis-${index}`}
              aria-hidden="true"
              className="flex size-8 items-center justify-center text-sm font-medium text-neutral-400 select-none"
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
            scroll={false}
            aria-label={t("pageNumber", { page: item })}
            aria-current={isCurrent ? "page" : undefined}
            className={cn(
              "flex size-8 items-center justify-center rounded-[6px] text-sm font-medium transition-all duration-150",
              isCurrent
                ? "bg-brand-action text-white font-bold shadow-xs select-none"
                : "text-neutral-600 hover:bg-neutral-200/60 hover:text-neutral-900",
            )}
          >
            {item}
          </Link>
        );
      })}

      {/* Next Page Chevron Button */}
      {page < totalPages ? (
        <Link
          href={getPageHref(page + 1)}
          aria-label={t("nextPage")}
          scroll={false}
          className="flex size-8 items-center justify-center rounded-[6px] text-neutral-600 transition-colors hover:bg-neutral-200/60 hover:text-neutral-900"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </Link>
      ) : (
        <span
          aria-hidden="true"
          className="flex size-8 items-center justify-center rounded-[6px] text-neutral-300 pointer-events-none"
        >
          <ChevronRight className="size-4" aria-hidden="true" />
        </span>
      )}
    </nav>
  );
}

