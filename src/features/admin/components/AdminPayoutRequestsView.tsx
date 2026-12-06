"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import {
  DataTable,
  DataTablePrevNext,
  type DataTableColumn,
} from "@/components/common/DataTable";
import { RowActionMenu } from "@/components/common/RowActionMenu";
import { TableSortSelect } from "@/components/common/TableSortSelect";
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
 * a status badge and a status-change row menu. Footer shows the result summary with Previous / Next.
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
  };

  const filterOptions = STATUS_FILTERS.map((filter) => ({
    value: filter,
    label: t(`filter.${filter}`),
  }));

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
        const rowIndex = pageRequests.indexOf(request);
        // Bottom rows open upward so the menu is not clipped by the table.
        const opensUpward = pageRequests.length > 3 && rowIndex >= pageRequests.length - 2;

        return (
          <RowActionMenu
            triggerLabel={t("actionsLabel")}
            menuLabel={t("changeStatus")}
            opensUpward={opensUpward}
            items={STATUS_OPTIONS.map((status) => ({
              id: status,
              label: t(`status.${status}`),
              checked: request.status === status,
              onSelect: () => handleStatusChange(request.id, status),
            }))}
          />
        );
      },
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

      <TableSortSelect
        id="admin-payout-status-filter"
        label={t("sortLabel")}
        value={statusFilter}
        options={filterOptions}
        onChange={(value) => {
          setStatusFilter(value as StatusFilter);
          setCurrentPage(1);
        }}
      />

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
