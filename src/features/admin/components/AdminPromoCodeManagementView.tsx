"use client";

import { MoreVertical, Plus, Search, Ticket } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  useCallback,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import { AnchoredMenu } from "@/components/common/AnchoredMenu";
import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { ADMIN_PROMO_CODES_MOCK_DATA } from "../mocks/adminPromoCodesMockData";
import type {
  AdminManagedPromoCodeDto,
  AdminPromoCodeManagementDto,
  AdminPromoCodeStatus,
} from "../types";

import { AdminPromoCodeDetailsModal } from "./AdminPromoCodeDetailsModal";

export type AdminPromoStatusFilter = "all" | AdminPromoCodeStatus;
export type AdminPromoExpiryFilter = "all" | "expired" | "notExpired";

const ITEMS_PER_PAGE = 9;
const TABLE_TOP_ID = "admin-promo-codes-table-top";

const STATUS_OPTIONS: AdminPromoCodeStatus[] = ["active", "disabled", "expired"];

const STATUS_BADGE_VARIANT = {
  active: "success",
  disabled: "default",
  expired: "danger",
} as const;

const DISABLED_BADGE_CLASS = "bg-[#EEF0F3] text-[#5F6571]";

export interface AdminPromoCodeManagementViewProps {
  data?: AdminPromoCodeManagementDto;
  className?: string;
}

/**
 * Admin Promo Code Management — header + Create CTA (links to the create form),
 * search + status & expiry filters + Reset (matches Instructor/Affiliate filter bar),
 * common `DataTable` (Code / Type / Value / Status / Expiry / ⋮ Action),
 * "See Details" opens the Promo Code Details modal, common Pagination (7/page).
 * LAYOUT: Header row → search + filters + Reset → table → footer.
 */
export function AdminPromoCodeManagementView({
  data = ADMIN_PROMO_CODES_MOCK_DATA,
  className,
}: AdminPromoCodeManagementViewProps) {
  const t = useTranslations("adminPromoCodes");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [promoCodes, setPromoCodes] = useState(data.promoCodes);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<AdminPromoStatusFilter>("all");
  const [expiryFilter, setExpiryFilter] = useState<AdminPromoExpiryFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [detailsId, setDetailsId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  const closeMenu = useCallback(() => setOpenMenuId(null), []);

  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  // Expiry dates are calendar dates (yyyy-mm-dd), so format in UTC to avoid day shifts.
  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat(isBangla ? "bn-BD" : "en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
        timeZone: "UTC",
      }),
    [isBangla],
  );

  const filteredPromoCodes = useMemo(() => {
    const query = search.trim().toLowerCase();
    return promoCodes.filter((promo) => {
      if (statusFilter !== "all" && promo.status !== statusFilter) return false;
      if (expiryFilter === "expired" && promo.status !== "expired") return false;
      if (expiryFilter === "notExpired" && promo.status === "expired") return false;
      if (!query) return true;
      return (
        promo.code.toLowerCase().includes(query) ||
        promo.name.toLowerCase().includes(query) ||
        promo.applicableCategory.toLowerCase().includes(query)
      );
    });
  }, [promoCodes, search, statusFilter, expiryFilter]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setExpiryFilter("all");
    setCurrentPage(1);
  };

  const totalCount = filteredPromoCodes.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedPromoCodes = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredPromoCodes.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredPromoCodes, safePage]);

  const selectedPromo = useMemo(
    () =>
      detailsId
        ? (promoCodes.find((promo) => promo.id === detailsId) ?? null)
        : null,
    [detailsId, promoCodes],
  );

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const toggleMenu = (
    event: ReactMouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
    event.stopPropagation();
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const handleSetStatus = (id: string, status: AdminPromoCodeStatus) => {
    setPromoCodes((prev) =>
      prev.map((promo) => (promo.id === id ? { ...promo, status } : promo)),
    );
    setOpenMenuId(null);
  };

  const handleDelete = async (id: string, code: string) => {
    setOpenMenuId(null);

    const result = await Swal.fire({
      title: t("actions.deleteConfirmTitle"),
      text: t("actions.deleteConfirmText", { code }),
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

    setPromoCodes((prev) => prev.filter((promo) => promo.id !== id));
    setCurrentPage(1);

    await Swal.fire({
      title: t("actions.deleteSuccessTitle"),
      text: t("actions.deleteSuccessText", { code }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const menuItemClass =
    "font-plus-jakarta-sans block w-full cursor-pointer px-3 py-2 text-left text-xs font-medium text-[#121212] transition-colors hover:bg-[#FD640F] hover:text-white";

  const columns: DataTableColumn<AdminManagedPromoCodeDto>[] = [
    {
      id: "code",
      header: t("columns.code"),
      nowrap: true,
      cell: (promo) => promo.code,
    },
    {
      id: "discountType",
      header: t("columns.discountType"),
      nowrap: true,
      cell: (promo) => t(`discountType.${promo.discountType}`),
    },
    {
      id: "discountValue",
      header: t("columns.discountValue"),
      nowrap: true,
      cell: (promo) =>
        promo.discountType === "percentage"
          ? `${formatNumber(promo.discountValue)}%`
          : `$${formatNumber(promo.discountValue)}`,
    },
    {
      id: "status",
      header: t("columns.status"),
      emphasis: "none",
      cell: (promo) => (
        <Badge
          variant={STATUS_BADGE_VARIANT[promo.status]}
          className={cn(
            "text-[11px]",
            promo.status === "disabled" && DISABLED_BADGE_CLASS,
          )}
        >
          {t(`status.${promo.status}`)}
        </Badge>
      ),
    },
    {
      id: "expiryDate",
      header: t("columns.expiryDate"),
      nowrap: true,
      cell: (promo) => dateFormatter.format(new Date(promo.expiryDate)),
    },
    {
      id: "action",
      header: t("columns.action"),
      emphasis: "none",
      cell: (promo) => {
        const isMenuOpen = openMenuId === promo.id;
        return (
          <div
            className="relative inline-flex"
            ref={isMenuOpen ? menuRef : undefined}
          >
            <button
              type="button"
              aria-label={t("actions.openMenu")}
              aria-expanded={isMenuOpen}
              aria-haspopup="menu"
              onClick={(event) => toggleMenu(event, promo.id)}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-[#121212] transition-colors hover:bg-black/5"
            >
              <MoreVertical className="size-4" aria-hidden="true" />
            </button>

            {isMenuOpen ? (
              <AnchoredMenu
                anchorRef={menuRef}
                onClose={closeMenu}
                className="min-w-37 overflow-hidden rounded-[8px] bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
              >
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => {
                    setDetailsId(promo.id);
                    setOpenMenuId(null);
                  }}
                  className="font-plus-jakarta-sans block w-full cursor-pointer bg-[#FD640F] px-3 py-2 text-left text-xs font-medium text-white transition-colors hover:bg-[#ea580c]"
                >
                  {t("actions.seeDetails")}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => setOpenMenuId(null)}
                  className={menuItemClass}
                >
                  {t("actions.edit")}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => void handleDelete(promo.id, promo.code)}
                  className={menuItemClass}
                >
                  {t("actions.delete")}
                </button>

                <div className="my-1 border-t border-[#E9E9EC]" role="separator" />
                <p className="font-plus-jakarta-sans px-3 pt-1 pb-0.5 text-[11px] font-semibold text-[#8C919B]">
                  {t("actions.statusHeading")}
                </p>
                {STATUS_OPTIONS.map((status) => {
                  const labelKey =
                    status === "active"
                      ? "actions.setActive"
                      : status === "disabled"
                        ? "actions.setDisabled"
                        : "actions.setExpired";
                  return (
                    <button
                      key={status}
                      type="button"
                      role="menuitem"
                      disabled={promo.status === status}
                      onClick={() => handleSetStatus(promo.id, status)}
                      className={cn(
                        menuItemClass,
                        "disabled:cursor-default disabled:text-[#FD640F] disabled:font-bold disabled:hover:bg-transparent disabled:hover:text-[#FD640F]",
                      )}
                    >
                      {t(labelKey)}
                    </button>
                  );
                })}
              </AnchoredMenu>
            ) : null}
          </div>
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
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 max-w-3xl text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <Link
          href="/admin/dashboard/promo-codes/new"
          className="font-plus-jakarta-sans inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#FD640F] px-5 text-sm font-medium text-white shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#ea580c] active:scale-98"
        >
          <Plus className="size-5 shrink-0" aria-hidden="true" />
          <span>{t("createPromoCode")}</span>
        </Link>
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
            setStatusFilter(e.target.value as AdminPromoStatusFilter);
            setCurrentPage(1);
          }}
          aria-label={t("statusLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("status.all")}</option>
          <option value="active">{t("status.active")}</option>
          <option value="disabled">{t("status.disabled")}</option>
          <option value="expired">{t("status.expired")}</option>
        </select>

        <select
          value={expiryFilter}
          onChange={(e) => {
            setExpiryFilter(e.target.value as AdminPromoExpiryFilter);
            setCurrentPage(1);
          }}
          aria-label={t("expiryLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("expiry.all")}</option>
          <option value="expired">{t("expiry.expired")}</option>
          <option value="notExpired">{t("expiry.notExpired")}</option>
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
        rows={paginatedPromoCodes}
        getRowKey={(promo) => promo.id}
        emptyState={
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Ticket className="mb-3 size-10 text-neutral-300" aria-hidden="true" />
            <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
              {t("emptyTitle")}
            </p>
            <p className="font-plus-jakarta-sans mt-1 text-xs text-neutral-500">
              {t("emptyDescription")}
            </p>
          </div>
        }
        summary={t("showingResults", {
          start: formatNumber(startIdx),
          end: formatNumber(endIdx),
          total: formatNumber(totalCount),
        })}
        pagination={{
          page: safePage,
          totalPages,
          onPageChange: setCurrentPage,
          scrollToId: TABLE_TOP_ID,
        }}
      />

      <AdminPromoCodeDetailsModal
        promo={selectedPromo}
        onClose={() => setDetailsId(null)}
        onStatusChange={handleSetStatus}
      />
    </div>
  );
}

export default AdminPromoCodeManagementView;
