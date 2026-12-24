"use client";

import { MoreVertical, Search, Users } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { StatTile } from "@/components/common/StatTile";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { ADMIN_AFFILIATES_MOCK_DATA } from "../mocks/adminAffiliatesMockData";
import type {
  AdminAffiliateManagementDto,
  AdminAffiliateStatus,
  AdminManagedAffiliateDto,
} from "../types";

export type AdminAffiliateStatusFilter = "all" | AdminAffiliateStatus;

const ITEMS_PER_PAGE = 7;
const TABLE_TOP_ID = "admin-affiliates-table-top";

const STATUS_BADGE_VARIANT = {
  new: "pending",
  active: "success",
  suspended: "danger",
} as const;

export interface AdminAffiliateManagementViewProps {
  data?: AdminAffiliateManagementDto;
  className?: string;
}

/**
 * Admin Affiliate Management — header, KPI strip, search + status filter, common `DataTable`
 * (Name / Email / Phone / Promo / Discount / Commission / Status / ⋮ Action) + common Pagination.
 * LAYOUT: Header → stats → search + status filter + Reset (matches Instructor Management) → table (7/page) → footer.
 */
export function AdminAffiliateManagementView({
  data = ADMIN_AFFILIATES_MOCK_DATA,
  className,
}: AdminAffiliateManagementViewProps) {
  const t = useTranslations("adminAffiliates");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [affiliates, setAffiliates] = useState(data.affiliates);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<AdminAffiliateStatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openMenuId) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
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

  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const getName = (affiliate: AdminManagedAffiliateDto) =>
    isBangla && affiliate.nameBn ? affiliate.nameBn : affiliate.name;

  const filteredAffiliates = useMemo(() => {
    const query = search.trim().toLowerCase();
    return affiliates.filter((affiliate) => {
      if (statusFilter !== "all" && affiliate.status !== statusFilter) {
        return false;
      }
      if (!query) return true;
      const name = getName(affiliate).toLowerCase();
      return (
        name.includes(query) ||
        affiliate.email.toLowerCase().includes(query) ||
        affiliate.phone.toLowerCase().includes(query) ||
        affiliate.promoName.toLowerCase().includes(query)
      );
    });
  }, [affiliates, search, statusFilter, isBangla]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const totalCount = filteredAffiliates.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedAffiliates = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredAffiliates.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredAffiliates, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const toggleMenu = (
    event: ReactMouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
    event.stopPropagation();
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const handleToggleSuspend = (id: string) => {
    setAffiliates((prev) =>
      prev.map((affiliate) =>
        affiliate.id === id
          ? {
              ...affiliate,
              status:
                affiliate.status === "suspended" ? "active" : "suspended",
            }
          : affiliate,
      ),
    );
    setOpenMenuId(null);
  };

  const handleDelete = async (id: string, name: string) => {
    setOpenMenuId(null);

    const result = await Swal.fire({
      title: t("actions.deleteConfirmTitle"),
      text: t("actions.deleteConfirmText", { name }),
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

    setAffiliates((prev) => prev.filter((affiliate) => affiliate.id !== id));
    setCurrentPage(1);

    await Swal.fire({
      title: t("actions.deleteSuccessTitle"),
      text: t("actions.deleteSuccessText", { name }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const statusLabel = (status: AdminAffiliateStatus) =>
    t(`status.${status}`);

  const menuItemClass =
    "font-plus-jakarta-sans block w-full cursor-pointer px-3 py-2 text-left text-xs font-medium text-[#121212] transition-colors hover:bg-[#FD640F] hover:text-white";

  const columns: DataTableColumn<AdminManagedAffiliateDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      emphasis: "primary",
      nowrap: true,
      cell: (affiliate) => (
        <>
          {getName(affiliate)}{" "}
          <span className="text-[10px] font-normal text-[#0C0C0C]">
            ({t(`roles.${affiliate.role}`)})
          </span>
        </>
      ),
    },
    {
      id: "email",
      header: t("columns.email"),
      nowrap: true,
      cell: (affiliate) => affiliate.email,
    },
    {
      id: "phone",
      header: t("columns.phone"),
      nowrap: true,
      cell: (affiliate) => affiliate.phone,
    },
    {
      id: "promoName",
      header: t("columns.promoName"),
      nowrap: true,
      cell: (affiliate) => affiliate.promoName,
    },
    {
      id: "discount",
      header: t("columns.discount"),
      cell: (affiliate) => `${formatNumber(affiliate.discountPercent)}%`,
    },
    {
      id: "commission",
      header: t("columns.commission"),
      cell: (affiliate) => `${formatNumber(affiliate.commissionPercent)}%`,
    },
    {
      id: "status",
      header: t("columns.status"),
      emphasis: "none",
      cell: (affiliate) => (
        <Badge
          variant={STATUS_BADGE_VARIANT[affiliate.status]}
          className="text-[11px]"
        >
          {statusLabel(affiliate.status)}
        </Badge>
      ),
    },
    {
      id: "action",
      header: t("columns.action"),
      emphasis: "none",
      cell: (affiliate) => {
        const isMenuOpen = openMenuId === affiliate.id;
        const rowIndex = paginatedAffiliates.indexOf(affiliate);
        const opensUpward =
          paginatedAffiliates.length > 3 &&
          rowIndex >= paginatedAffiliates.length - 2;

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
              onClick={(event) => toggleMenu(event, affiliate.id)}
              className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-[#121212] transition-colors hover:bg-black/5"
            >
              <MoreVertical className="size-4" aria-hidden="true" />
            </button>

            {isMenuOpen ? (
              <div
                role="menu"
                className={cn(
                  "absolute right-0 z-20 min-w-37 overflow-hidden rounded-[8px] bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.12)]",
                  opensUpward ? "bottom-full mb-1" : "top-full mt-1",
                )}
              >
                <Link
                  href={`/admin/dashboard/affiliates/${affiliate.id}`}
                  role="menuitem"
                  onClick={() => setOpenMenuId(null)}
                  className="font-plus-jakarta-sans block bg-[#FD640F] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#ea580c]"
                >
                  {t("actions.seeDetails")}
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => handleToggleSuspend(affiliate.id)}
                  className={menuItemClass}
                >
                  {affiliate.status === "suspended"
                    ? t("actions.activate")
                    : t("actions.suspend")}
                </button>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() =>
                    void handleDelete(affiliate.id, getName(affiliate))
                  }
                  className={menuItemClass}
                >
                  {t("actions.delete")}
                </button>
              </div>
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
      <div className="flex min-w-0 flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 max-w-3xl text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {data.stats.map((stat) => (
          <StatTile
            key={stat.id}
            label={t(`stats.${stat.labelKey}`)}
            value={formatNumber(stat.value)}
          />
        ))}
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
            setStatusFilter(e.target.value as AdminAffiliateStatusFilter);
            setCurrentPage(1);
          }}
          aria-label={t("statusLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("status.all")}</option>
          <option value="new">{t("status.new")}</option>
          <option value="active">{t("status.active")}</option>
          <option value="suspended">{t("status.suspended")}</option>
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
        rows={paginatedAffiliates}
        getRowKey={(affiliate) => affiliate.id}
        emptyState={
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Users className="mb-3 size-10 text-neutral-300" />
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
    </div>
  );
}

export default AdminAffiliateManagementView;
