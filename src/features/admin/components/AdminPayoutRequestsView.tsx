"use client";

import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { RowActionMenu } from "@/components/common/RowActionMenu";
import { Badge, type BadgeProps } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import { ADMIN_PAYOUT_REQUESTS_MOCK_DATA } from "../mocks/adminPayoutRequestsMockData";
import type {
  AdminAffiliateRole,
  AdminPayoutRequestDto,
  AdminPayoutRequestManagementDto,
  AdminPayoutRequestStatus,
} from "../types";

const ITEMS_PER_PAGE = 8;
const TABLE_TOP_ID = "admin-payouts-table-top";

type StatusFilter = "all" | AdminPayoutRequestStatus;
type RoleFilter = "all" | AdminAffiliateRole;

/** Statuses an admin can move a request to from the row action menu. */
const STATUS_OPTIONS: readonly AdminPayoutRequestStatus[] = [
  "pending",
  "approved",
  "paid",
  "rejected",
];

const STATUS_BADGE_VARIANT: Record<
  AdminPayoutRequestStatus,
  NonNullable<BadgeProps["variant"]>
> = {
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
 * Admin "Payout Requests" table — heading, search + status/role filters + Reset
 * (matches Promo Code Management), then a common `DataTable` with name (+ role),
 * email, USD earnings/requests, BDT pending, account, date, status badge, and
 * status-change row menu. Footer shows summary + numbered pagination (8/page).
 * LAYOUT: Header → search + filters + Reset → DataTable card.
 */
export function AdminPayoutRequestsView({
  data = ADMIN_PAYOUT_REQUESTS_MOCK_DATA,
  className,
}: AdminPayoutRequestsViewProps) {
  const t = useTranslations("adminPayouts");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [roleFilter, setRoleFilter] = useState<RoleFilter>("all");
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

  const getName = (request: AdminPayoutRequestDto) =>
    isBangla && request.nameBn ? request.nameBn : request.name;

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    return requests.filter((request) => {
      if (statusFilter !== "all" && request.status !== statusFilter) return false;
      if (roleFilter !== "all" && request.role !== roleFilter) return false;
      if (!query) return true;
      const displayName =
        isBangla && request.nameBn ? request.nameBn : request.name;
      return (
        displayName.toLowerCase().includes(query) ||
        request.email.toLowerCase().includes(query) ||
        request.accountNumber.toLowerCase().includes(query)
      );
    });
  }, [requests, search, statusFilter, roleFilter, isBangla]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setRoleFilter("all");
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

  const formatUsd = (value: number) => `$${numberFormatter.format(value)}`;
  const formatBdt = (value: number) => `৳${numberFormatter.format(value)}`;

  const handleStatusChange = (id: string, status: AdminPayoutRequestStatus) => {
    setRequests((prev) =>
      prev.map((request) => (request.id === id ? { ...request, status } : request)),
    );
  };

  const columns: DataTableColumn<AdminPayoutRequestDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      emphasis: "none",
      nowrap: true,
      cell: (request) => (
        <>
          {getName(request)}{" "}
          <span className="text-[10px] font-semibold text-[#FD640F]">
            ({t(`roles.${request.role}`)})
          </span>
        </>
      ),
    },
    {
      id: "email",
      header: t("columns.email"),
      nowrap: true,
      cell: (request) => request.email,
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
        const opensUpward =
          pageRequests.length > 3 && rowIndex >= pageRequests.length - 2;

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
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as StatusFilter);
            setCurrentPage(1);
          }}
          aria-label={t("statusLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("filter.all")}</option>
          <option value="pending">{t("filter.pending")}</option>
          <option value="approved">{t("filter.approved")}</option>
          <option value="paid">{t("filter.paid")}</option>
          <option value="rejected">{t("filter.rejected")}</option>
        </select>

        <select
          value={roleFilter}
          onChange={(e) => {
            setRoleFilter(e.target.value as RoleFilter);
            setCurrentPage(1);
          }}
          aria-label={t("roleLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("roleFilter.all")}</option>
          <option value="instructor">{t("roles.instructor")}</option>
          <option value="affiliate">{t("roles.affiliate")}</option>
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
        }}
      />
    </div>
  );
}
