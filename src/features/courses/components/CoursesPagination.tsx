"use client";

import { Pagination, type PaginationProps } from "@/components/common/Pagination";

export interface CoursesPaginationProps extends Partial<PaginationProps> {
  page: number;
  totalPages: number;
  currentType?: string;
  currentCategory?: string;
  className?: string;
}

/**
 * CoursesPagination adapter that delegates to the common Pagination component.
 */
export function CoursesPagination({
  page,
  totalPages,
  className,
}: CoursesPaginationProps) {
  return (
    <Pagination
      page={page}
      totalPages={totalPages}
      scrollToId="courses-catalog-top"
      className={className}
    />
  );
}
