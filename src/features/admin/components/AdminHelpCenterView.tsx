"use client";

import "sweetalert2/dist/sweetalert2.min.css";

import { Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";
import Swal from "sweetalert2";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { RowActionMenu } from "@/components/common/RowActionMenu";
import { Badge, type BadgeProps } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import { ADMIN_HELP_CENTER_MOCK_DATA } from "../mocks/adminHelpCenterMockData";
import type {
  AdminHelpCenterManagementDto,
  AdminHelpRequestDto,
  AdminHelpRequestStatus,
} from "../types";
import { AdminHelpRequestDetailsModal } from "./AdminHelpRequestDetailsModal";

const ITEMS_PER_PAGE = 9;
const TABLE_TOP_ID = "admin-help-center-table-top";

type StatusFilter = "all" | AdminHelpRequestStatus;

const STATUS_BADGE_VARIANT: Record<
  AdminHelpRequestStatus,
  NonNullable<BadgeProps["variant"]>
> = {
  new: "info",
  resolved: "success",
  rejected: "danger",
};

export interface AdminHelpCenterViewProps {
  data?: AdminHelpCenterManagementDto;
  className?: string;
}

/**
 * Admin "Help Center" table — heading + subtitle, search + status filter + Reset
 * (matches Promo Code / Payout filter bar), then a common `DataTable` of help requests
 * (name, email, phone, subject, status badge, ⋮ row menu with See Details / Delete /
 * Resolved / Rejected). Footer shows summary with common numbered pagination (9/page).
 * LAYOUT: Header → search + status + Reset → DataTable card.
 */
export function AdminHelpCenterView({
  data = ADMIN_HELP_CENTER_MOCK_DATA,
  className,
}: AdminHelpCenterViewProps) {
  const t = useTranslations("adminHelpCenter");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  // Local, mock-first copy of the rows so status changes and deletes show up immediately.
  const [requests, setRequests] = useState(data.requests);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Looked up from live rows so the modal reflects any status change made after opening.
  const selectedRequest = useMemo(
    () =>
      selectedId
        ? (requests.find((request) => request.id === selectedId) ?? null)
        : null,
    [requests, selectedId],
  );

  const handleCloseDetails = useCallback(() => setSelectedId(null), []);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const filteredRequests = useMemo(() => {
    const query = search.trim().toLowerCase();
    return requests.filter((request) => {
      if (statusFilter !== "all" && request.status !== statusFilter) return false;
      if (!query) return true;
      return (
        request.name.toLowerCase().includes(query) ||
        request.email.toLowerCase().includes(query) ||
        request.phone.toLowerCase().includes(query) ||
        request.subject.toLowerCase().includes(query)
      );
    });
  }, [requests, search, statusFilter]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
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

  const handleStatusChange = (id: string, status: AdminHelpRequestStatus) => {
    setRequests((prev) =>
      prev.map((request) =>
        request.id === id ? { ...request, status } : request,
      ),
    );
  };

  const handleDelete = async (request: AdminHelpRequestDto) => {
    const result = await Swal.fire({
      title: t("actions.deleteConfirmTitle"),
      text: t("actions.deleteConfirmText", { name: request.name }),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#DC2626",
      cancelButtonColor: "#6B7280",
      confirmButtonText: t("actions.deleteConfirm"),
      cancelButtonText: t("actions.deleteCancel"),
      reverseButtons: true,
      focusCancel: true,
    });

    if (!result.isConfirmed) return;

    setRequests((prev) => prev.filter((item) => item.id !== request.id));
    setCurrentPage(1);

    await Swal.fire({
      title: t("actions.deleteSuccessTitle"),
      text: t("actions.deleteSuccessText", { name: request.name }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const columns: DataTableColumn<AdminHelpRequestDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      nowrap: true,
      cell: (request) => request.name,
    },
    {
      id: "email",
      header: t("columns.email"),
      nowrap: true,
      cell: (request) => request.email,
    },
    {
      id: "phone",
      header: t("columns.phone"),
      nowrap: true,
      cell: (request) => request.phone,
    },
    {
      id: "subject",
      header: t("columns.subject"),
      nowrap: true,
      cell: (request) => request.subject,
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
            triggerLabel={t("actions.openMenu")}
            menuLabel={t("actions.menuLabel")}
            opensUpward={opensUpward}
            items={[
              {
                id: "see-details",
                label: t("actions.seeDetails"),
                tone: "primary",
                onSelect: () => setSelectedId(request.id),
              },
              {
                id: "delete",
                label: t("actions.delete"),
                onSelect: () => handleDelete(request),
              },
              {
                id: "resolved",
                label: t("status.resolved"),
                onSelect: () => handleStatusChange(request.id, "resolved"),
              },
              {
                id: "rejected",
                label: t("status.rejected"),
                onSelect: () => handleStatusChange(request.id, "rejected"),
              },
            ]}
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
          <option value="new">{t("filter.new")}</option>
          <option value="resolved">{t("filter.resolved")}</option>
          <option value="rejected">{t("filter.rejected")}</option>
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

      <AdminHelpRequestDetailsModal
        request={selectedRequest}
        onClose={handleCloseDetails}
      />
    </div>
  );
}
