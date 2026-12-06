"use client";

import { useLocale, useTranslations } from "next-intl";
import { useCallback, useMemo, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import {
  DataTable,
  DataTablePrevNext,
  type DataTableColumn,
} from "@/components/common/DataTable";
import { RowActionMenu } from "@/components/common/RowActionMenu";
import { TableSortSelect } from "@/components/common/TableSortSelect";
import { Badge, type BadgeProps } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import { ADMIN_HELP_CENTER_MOCK_DATA } from "../mocks/adminHelpCenterMockData";

import { AdminHelpRequestDetailsModal } from "./AdminHelpRequestDetailsModal";
import type {
  AdminHelpCenterManagementDto,
  AdminHelpRequestDto,
  AdminHelpRequestStatus,
} from "../types";

const ITEMS_PER_PAGE = 10;

type StatusFilter = "all" | AdminHelpRequestStatus;

const STATUS_FILTERS: readonly StatusFilter[] = ["all", "new", "resolved", "rejected"];

const STATUS_BADGE_VARIANT: Record<AdminHelpRequestStatus, NonNullable<BadgeProps["variant"]>> = {
  new: "info",
  resolved: "success",
  rejected: "danger",
};

export interface AdminHelpCenterViewProps {
  data?: AdminHelpCenterManagementDto;
  className?: string;
}

/**
 * Admin "Help Center" table — heading + subtitle, a "Sort by" status filter, then a common
 * `DataTable` of help requests (name, email, phone, subject, status badge, ⋮ row menu with
 * See Details / Delete / Resolved / Rejected). Footer shows the summary with Previous / Next.
 * LAYOUT: Header → filter row → DataTable card (peach header, summary + Previous/Next footer).
 */
export function AdminHelpCenterView({
  data = ADMIN_HELP_CENTER_MOCK_DATA,
  className,
}: AdminHelpCenterViewProps) {
  const t = useTranslations("adminHelpCenter");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  // Local, mock-first copy of the rows so status changes and deletes show up immediately.
  const [requests, setRequests] = useState(data.requests);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // Looked up from live rows so the modal reflects any status change made after opening.
  const selectedRequest = useMemo(
    () => (selectedId ? (requests.find((request) => request.id === selectedId) ?? null) : null),
    [requests, selectedId],
  );

  const handleCloseDetails = useCallback(() => setSelectedId(null), []);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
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

  const handleStatusChange = (id: string, status: AdminHelpRequestStatus) => {
    setRequests((prev) =>
      prev.map((request) => (request.id === id ? { ...request, status } : request)),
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

  const filterOptions = STATUS_FILTERS.map((filter) => ({
    value: filter,
    label: t(`filter.${filter}`),
  }));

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
        const opensUpward = pageRequests.length > 3 && rowIndex >= pageRequests.length - 2;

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

      <TableSortSelect
        id="admin-help-status-filter"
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

      <AdminHelpRequestDetailsModal request={selectedRequest} onClose={handleCloseDetails} />
    </div>
  );
}
