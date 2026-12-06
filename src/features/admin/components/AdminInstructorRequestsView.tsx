"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import {
  DataTable,
  DataTablePrevNext,
  type DataTableColumn,
} from "@/components/common/DataTable";
import { cn } from "@/lib/utils/cn";

import { ADMIN_INSTRUCTOR_REQUESTS_MOCK_DATA } from "../mocks/adminInstructorRequestsMockData";
import type {
  AdminInstructorRequestDto,
  AdminInstructorRequestManagementDto,
} from "../types";

const ITEMS_PER_PAGE = 10;

export interface AdminInstructorRequestsViewProps {
  data?: AdminInstructorRequestManagementDto;
  className?: string;
}

/**
 * Admin "Instructor Request" table — heading + subtitle, then a common `DataTable` of applicants
 * (name, phone, email, address, speciality) with a result summary and the common
 * `DataTablePrevNext` footer (10 per page). Read-only list: the design has no row actions or status filter.
 * LAYOUT: Header → DataTable card (peach header, dividers, summary + Previous/Next footer).
 */
export function AdminInstructorRequestsView({
  data = ADMIN_INSTRUCTOR_REQUESTS_MOCK_DATA,
  className,
}: AdminInstructorRequestsViewProps) {
  const t = useTranslations("adminInstructorRequests");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [currentPage, setCurrentPage] = useState(1);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const totalCount = data.requests.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageRequests = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return data.requests.slice(start, start + ITEMS_PER_PAGE);
  }, [data.requests, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const columns: DataTableColumn<AdminInstructorRequestDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      nowrap: true,
      cell: (request) => request.name,
    },
    {
      id: "phone",
      header: t("columns.phone"),
      nowrap: true,
      cell: (request) => request.phone,
    },
    {
      id: "email",
      header: t("columns.email"),
      nowrap: true,
      cell: (request) => request.email,
    },
    {
      id: "address",
      header: t("columns.address"),
      cell: (request) => request.address,
    },
    {
      id: "speciality",
      header: t("columns.speciality"),
      cell: (request) => request.speciality,
    },
  ];

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <DataTable
        ariaLabel={t("heading")}
        columns={columns}
        rows={pageRequests}
        getRowKey={(request) => request.id}
        emptyState={
          <p className="font-plus-jakarta-sans p-8 text-center text-sm text-neutral-500">
            {t("emptyText")}
          </p>
        }
        summary={t("showingResults", {
          start: numberFormatter.format(startIdx),
          end: numberFormatter.format(endIdx),
          total: numberFormatter.format(totalCount),
        })}
        summaryClassName="text-[#FD640F] sm:text-[#FD640F]"
        footerActions={
          <DataTablePrevNext
            previousLabel={t("previous")}
            nextLabel={t("next")}
            onPrevious={() => setCurrentPage(Math.max(1, safePage - 1))}
            onNext={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
            disablePrevious={safePage <= 1}
            disableNext={safePage >= totalPages}
          />
        }
      />
    </div>
  );
}
