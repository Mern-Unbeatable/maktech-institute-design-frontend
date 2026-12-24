"use client";

import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { cn } from "@/lib/utils/cn";

import { ADMIN_INSTRUCTOR_REQUESTS_MOCK_DATA } from "../mocks/adminInstructorRequestsMockData";
import type {
  AdminInstructorRequestDto,
  AdminInstructorRequestManagementDto,
} from "../types";

const ITEMS_PER_PAGE = 9;
const TABLE_TOP_ID = "admin-instructor-requests-table-top";

export interface AdminInstructorRequestsViewProps {
  data?: AdminInstructorRequestManagementDto;
  className?: string;
}

/**
 * Admin "Instructor Request" table — heading + subtitle, search + speciality filter + Reset
 * (matches Help Center / Promo Codes filter bar), then a common `DataTable` of applicants
 * with summary + common numbered `Pagination` (9/page). Read-only list (no row actions).
 * LAYOUT: Header → search + speciality + Reset → DataTable card.
 */
export function AdminInstructorRequestsView({
  data = ADMIN_INSTRUCTOR_REQUESTS_MOCK_DATA,
  className,
}: AdminInstructorRequestsViewProps) {
  const t = useTranslations("adminInstructorRequests");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [search, setSearch] = useState("");
  const [specialityFilter, setSpecialityFilter] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const specialityOptions = useMemo(() => {
    const unique = new Set(data.requests.map((request) => request.speciality));
    return [...unique].sort((a, b) => a.localeCompare(b));
  }, [data.requests]);

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    return data.requests.filter((request) => {
      if (specialityFilter !== "all" && request.speciality !== specialityFilter) {
        return false;
      }
      if (!query) return true;
      return (
        request.name.toLowerCase().includes(query) ||
        request.email.toLowerCase().includes(query) ||
        request.phone.toLowerCase().includes(query) ||
        request.address.toLowerCase().includes(query) ||
        request.speciality.toLowerCase().includes(query)
      );
    });
  }, [data.requests, search, specialityFilter]);

  const resetFilters = () => {
    setSearch("");
    setSpecialityFilter("all");
    setCurrentPage(1);
  };

  const totalCount = filteredRequests.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageRequests = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredRequests.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredRequests, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const columns: DataTableColumn<AdminInstructorRequestDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      emphasis: "primary",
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

      <div
        id={TABLE_TOP_ID}
        className="scroll-mt-6 flex flex-col gap-3 border-b border-[#E8E9ED] pb-4 sm:flex-row sm:items-center sm:gap-2"
      >
        <label className="relative flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-[8px] border border-[#E8E9ED] bg-white px-3">
          <Search
            className="size-4 shrink-0 text-[#8C919B]"
            aria-hidden="true"
          />
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            className="font-plus-jakarta-sans w-full min-w-0 bg-transparent py-2.5 text-sm text-[#121212] outline-none placeholder:text-[#121212]/50"
          />
        </label>

        <select
          value={specialityFilter}
          onChange={(e) => {
            setSpecialityFilter(e.target.value);
            setCurrentPage(1);
          }}
          aria-label={t("specialityLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[220px]"
        >
          <option value="all">{t("specialityFilter.all")}</option>
          {specialityOptions.map((speciality) => (
            <option key={speciality} value={speciality}>
              {speciality}
            </option>
          ))}
        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="font-plus-jakarta-sans inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E8E9ED] bg-white px-4 text-xs font-bold text-[#343841] transition-colors hover:bg-neutral-50"
        >
          {t("reset")}
        </button>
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
        pagination={{
          page: safePage,
          totalPages,
          onPageChange: setCurrentPage,
          scrollToId: TABLE_TOP_ID,
        }}
      />
    </div>
  );
}
