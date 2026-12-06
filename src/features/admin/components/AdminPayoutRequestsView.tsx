"use client";

import { Check, MoreVertical } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";

import {
  DataTable,
  type DataTableColumn,
  dataTableFooterButtonClass,
} from "@/components/common/DataTable";
import { Badge, type BadgeProps } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import { ADMIN_PAYOUT_REQUESTS_MOCK_DATA } from "../mocks/adminPayoutRequestsMockData";
import type {
  AdminPayoutRequestDto,
  AdminPayoutRequestManagementDto,
  AdminPayoutRequestStatus,
} from "../types";

const ITEMS_PER_PAGE = 10;

type StatusFilter = "all" | AdminPayoutRequestStatus;

const STATUS_FILTERS: readonly StatusFilter[] = ["all", "pending", "approved", "paid", "rejected"];

/** Statuses an admin can move a request to from the row action menu. */
const STATUS_OPTIONS: readonly AdminPayoutRequestStatus[] = [
  "pending",
  "approved",
  "paid",
  "rejected",
];

const STATUS_BADGE_VARIANT: Record<AdminPayoutRequestStatus, NonNullable<BadgeProps["variant"]>> = {
  paid: "success",
  rejected: "danger",
  approved: "info",
  pending: "pending",
};

export interface AdminPayoutRequestsViewProps {
  data?: AdminPayoutRequestManagementDto;
  className?: string;
}

/**
 * Admin "Payout Requests" table — heading + subtitle, a "Sort by" status filter, then a common
 * `DataTable` with name/email, USD earnings and requests, BDT pending amount, account, request date,
 * a status badge and a row action. Footer shows the result summary with Previous / Next controls.
 * LAYOUT: Header → filter row → DataTable card (peach header, summary + Previous/Next footer).
 */
export function AdminPayoutRequestsView({
  data = ADMIN_PAYOUT_REQUESTS_MOCK_DATA,
  className,
}: AdminPayoutRequestsViewProps) {
  const t = useTranslations("adminPayouts");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  // Local, mock-first copy of the rows so status changes show up immediately.
  const [requests, setRequests] = useState(data.requests);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  // Close the row menu on outside click or Escape (same behaviour as the affiliate table).
  useEffect(() => {
    if (!openMenuId) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setOpenMenuId(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenuId(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenuId]);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  // Design shows request dates as M/D/YYYY (e.g. 1/20/2026); UTC keeps them stable across timezones.
  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("en-US", {
        year: "numeric",
        month: "numeric",
        day: "numeric",
        timeZone: "UTC",
      }),
    [],
  );

  const filteredRequests = useMemo(
    () =>
      statusFilter === "all"
        ? requests
        : requests.filter((request) => request.status === statusFilter),
    [requests, statusFilter],
  );

  const totalCount = filteredRequests.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageRequests = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredRequests.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredRequests, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const formatUsd = (value: number) => `$${numberFormatter.format(value)}`;
  const formatBdt = (value: number) => `৳${numberFormatter.format(value)}`;

  const handleStatusChange = (id: string, status: AdminPayoutRequestStatus) => {
    setRequests((prev) =>
      prev.map((request) => (request.id === id ? { ...request, status } : request)),
    );
    setOpenMenuId(null);
  };

  const columns: DataTableColumn<AdminPayoutRequestDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      emphasis: "none",
      nowrap: true,
      cell: (request) => (
        <div className="flex flex-col gap-0.5">
          <span className="text-[13px] leading-snug font-medium text-[#0C0C0C] sm:text-sm">
            {request.name}
          </span>
          <span className="text-[11px] leading-snug text-[#6D6F78]">{request.email}</span>
        </div>
      ),
    },
    {
      id: "totalEarnings",
      header: t("columns.totalEarnings"),
      headerClassName: "uppercase",
      nowrap: true,
      cell: (request) => formatUsd(request.totalEarnings),
    },
    {
      id: "requested",
      header: t("columns.requested"),
      nowrap: true,
      cell: (request) => formatUsd(request.requested),
    },
    {
      id: "pending",
      header: t("columns.pending"),
      headerClassName: "uppercase",
      nowrap: true,
      cell: (request) => (
        <span className="text-[#FD640F]">{formatBdt(request.pending)}</span>
      ),
    },
    {
      id: "accountNumber",
      header: t("columns.accountNo"),
      nowrap: true,
      cell: (request) => request.accountNumber,
    },
    {
      id: "requestDate",
      header: t("columns.requestDate"),
      nowrap: true,
      cell: (request) => dateFormatter.format(new Date(request.requestedAt)),
    },
    {
      id: "status",
      header: t("columns.status"),
      headerClassName: "uppercase",
      emphasis: "none",
      nowrap: true,
      cell: (request) => (
        <Badge variant={STATUS_BADGE_VARIANT[request.status]}>
          {t(`status.${request.status}`)}
        </Badge>
      ),
    },
    {
      id: "action",
      header: t("columns.action"),
      headerClassName: "uppercase text-center",
      emphasis: "none",
      className: "text-center",
      cell: (request) => {
        const isMenuOpen = openMenuId === request.id;
        const rowIndex = pageRequests.indexOf(request);
        // Bottom rows open upward so the menu is not clipped by the table.
        const opensUpward = pageRequests.length > 3 && rowIndex >= pageRequests.length - 2;

        return (
          <div className="relative inline-flex" ref={isMenuOpen ? menuRef : undefined}>
            <button
              type="button"
              aria-label={t("actionsLabel")}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              onClick={() => setOpenMenuId(isMenuOpen ? null : request.id)}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full text-[#6D6F78] transition-colors hover:bg-[#FFF2EB] hover:text-[#FD640F]"
            >
              <MoreVertical className="size-4" aria-hidden="true" />
            </button>

            {isMenuOpen ? (
              <div
                role="menu"
                aria-label={t("changeStatus")}
                className={cn(
                  "absolute right-0 z-20 min-w-37 overflow-hidden rounded-[8px] bg-white text-left shadow-[0px_8px_24px_rgba(0,0,0,0.12)]",
                  opensUpward ? "bottom-full mb-1" : "top-full mt-1",
                )}
              >
                {STATUS_OPTIONS.map((status) => {
                  const isCurrent = request.status === status;
                  return (
                    <button
                      key={status}
                      type="button"
                      role="menuitemradio"
                      aria-checked={isCurrent}
                      onClick={() => handleStatusChange(request.id, status)}
                      className={cn(
                        "font-plus-jakarta-sans flex w-full cursor-pointer items-center justify-between gap-3 px-3 py-2 text-xs font-medium whitespace-nowrap transition-colors hover:bg-[#FFF2EB]",
                        isCurrent ? "font-semibold text-[#FD640F]" : "text-[#121212]",
                      )}
                    >
                      {t(`status.${status}`)}
                      {isCurrent ? <Check className="size-3.5" aria-hidden="true" /> : null}
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>
        );
      },
    },
  ];

  const footerActions = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
        disabled={safePage <= 1}
        className={dataTableFooterButtonClass}
      >
        {t("previous")}
      </button>
      <button
        type="button"
        onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
        disabled={safePage >= totalPages}
        className={dataTableFooterButtonClass}
      >
        {t("next")}
      </button>
    </div>
  );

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

      <div className="flex flex-wrap items-center gap-2">
        <label
          htmlFor="admin-payout-status-filter"
          className="font-plus-jakarta-sans text-[11px] font-semibold tracking-wide text-[#6D6F78] uppercase"
        >
          {t("sortLabel")}
        </label>
        <select
          id="admin-payout-status-filter"
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as StatusFilter);
            setCurrentPage(1);
          }}
          className="font-plus-jakarta-sans h-8 cursor-pointer rounded-[6px] border border-[#E8E9ED] bg-white px-2.5 text-xs text-[#121212] outline-none"
        >
          {STATUS_FILTERS.map((filter) => (
            <option key={filter} value={filter}>
              {t(`filter.${filter}`)}
            </option>
          ))}
        </select>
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
        footerActions={footerActions}
      />
    </div>
  );
}
