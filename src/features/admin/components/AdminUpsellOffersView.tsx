"use client";

import "sweetalert2/dist/sweetalert2.min.css";

import { Plus, Search, Sparkles } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import Swal from "sweetalert2";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { RowActionMenu } from "@/components/common/RowActionMenu";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import { ADMIN_UPSELL_OFFERS_MOCK_DATA } from "../mocks/adminUpsellOffersMockData";
import type {
  AdminUpsellOfferDto,
  AdminUpsellOfferManagementDto,
  AdminUpsellStatus,
} from "../types";
import { AdminUpsellOfferFormModal } from "./AdminUpsellOfferFormModal";

const ITEMS_PER_PAGE = 7;
const TABLE_TOP_ID = "admin-upsell-offers-table-top";

type StatusFilter = "all" | AdminUpsellStatus;

export interface AdminUpsellOffersViewProps {
  data?: AdminUpsellOfferManagementDto;
  className?: string;
}

/**
 * Admin Checkout Upsell Offers — manage “buy A, get B for ৳X” rules.
 * LAYOUT: Header + Create → search/status/Reset → DataTable (7/page) → Create/Edit modal.
 */
export function AdminUpsellOffersView({
  data = ADMIN_UPSELL_OFFERS_MOCK_DATA,
  className,
}: AdminUpsellOffersViewProps) {
  const t = useTranslations("adminUpsellOffers");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [offers, setOffers] = useState(data.offers);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<StatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [formOpen, setFormOpen] = useState(false);
  const [formMode, setFormMode] = useState<"create" | "edit">("create");
  const [editingOffer, setEditingOffer] = useState<AdminUpsellOfferDto | null>(
    null,
  );

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const filteredOffers = useMemo(() => {
    const query = search.trim().toLowerCase();
    return offers.filter((offer) => {
      if (statusFilter !== "all" && offer.status !== statusFilter) return false;
      if (!query) return true;
      return (
        offer.offerCourseTitle.toLowerCase().includes(query) ||
        offer.offerCourseTitleBn.includes(query) ||
        offer.triggerCategoryLabel.toLowerCase().includes(query) ||
        (offer.triggerCourseTitle?.toLowerCase().includes(query) ?? false) ||
        offer.triggerType.toLowerCase().includes(query)
      );
    });
  }, [offers, search, statusFilter]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const totalCount = filteredOffers.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageRows = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredOffers.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredOffers, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const openCreate = () => {
    setFormMode("create");
    setEditingOffer(null);
    setFormOpen(true);
  };

  const openEdit = (offer: AdminUpsellOfferDto) => {
    setFormMode("edit");
    setEditingOffer(offer);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
    setEditingOffer(null);
  };

  const handleSave = (offer: AdminUpsellOfferDto) => {
    setOffers((prev) => {
      const exists = prev.some((item) => item.id === offer.id);
      if (exists) {
        return prev.map((item) => (item.id === offer.id ? offer : item));
      }
      return [offer, ...prev];
    });
    setCurrentPage(1);
    closeForm();
  };

  const handleSetStatus = (id: string, status: AdminUpsellStatus) => {
    setOffers((prev) =>
      prev.map((offer) => (offer.id === id ? { ...offer, status } : offer)),
    );
  };

  const handleDelete = async (offer: AdminUpsellOfferDto) => {
    const title = isBangla ? offer.offerCourseTitleBn : offer.offerCourseTitle;
    const result = await Swal.fire({
      title: t("actions.deleteConfirmTitle"),
      text: t("actions.deleteConfirmText", { title }),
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

    setOffers((prev) => prev.filter((item) => item.id !== offer.id));
    setCurrentPage(1);

    await Swal.fire({
      title: t("actions.deleteSuccessTitle"),
      text: t("actions.deleteSuccessText", { title }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const triggerLabel = (offer: AdminUpsellOfferDto) => {
    if (offer.triggerType === "course") {
      return isBangla
        ? (offer.triggerCourseTitleBn ?? offer.triggerCourseTitle ?? "—")
        : (offer.triggerCourseTitle ?? "—");
    }
    return isBangla
      ? offer.triggerCategoryLabelBn
      : offer.triggerCategoryLabel;
  };

  const columns: DataTableColumn<AdminUpsellOfferDto>[] = [
    {
      id: "trigger",
      header: t("columns.trigger"),
      emphasis: "none",
      cell: (offer) => (
        <div className="flex min-w-0 flex-col gap-0.5">
          <span className="font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-wide text-[#FD640F]">
            {t(`triggerType.${offer.triggerType}`)}
          </span>
          <span className="font-plus-jakarta-sans text-[13px] font-medium text-[#0C0C0C] sm:text-sm">
            {triggerLabel(offer)}
          </span>
        </div>
      ),
    },
    {
      id: "offerCourse",
      header: t("columns.offerCourse"),
      emphasis: "primary",
      cell: (offer) =>
        isBangla ? offer.offerCourseTitleBn : offer.offerCourseTitle,
    },
    {
      id: "originalPrice",
      header: t("columns.originalPrice"),
      nowrap: true,
      cell: (offer) => `৳${numberFormatter.format(offer.originalPrice)}`,
    },
    {
      id: "upsellPrice",
      header: t("columns.upsellPrice"),
      emphasis: "none",
      nowrap: true,
      cell: (offer) => (
        <span className="font-plus-jakarta-sans text-[13px] font-semibold text-[#FD640F] sm:text-sm">
          ৳{numberFormatter.format(offer.discountedPrice)}
        </span>
      ),
    },
    {
      id: "discount",
      header: t("columns.discount"),
      nowrap: true,
      cell: (offer) => {
        if (offer.originalPrice <= 0) return "—";
        const percent = Math.round(
          ((offer.originalPrice - offer.discountedPrice) / offer.originalPrice) *
            100,
        );
        return `${percent}%`;
      },
    },
    {
      id: "status",
      header: t("columns.status"),
      emphasis: "none",
      nowrap: true,
      cell: (offer) => (
        <Badge variant={offer.status === "active" ? "success" : "neutral"}>
          {t(`status.${offer.status}`)}
        </Badge>
      ),
    },
    {
      id: "action",
      header: t("columns.action"),
      emphasis: "none",
      nowrap: true,
      className: "text-center",
      headerClassName: "text-center",
      cell: (offer) => {
        const rowIndex = pageRows.findIndex((row) => row.id === offer.id);
        const opensUpward = rowIndex >= Math.max(0, pageRows.length - 2);
        return (
          <RowActionMenu
            triggerLabel={t("actions.openMenu")}
            menuLabel={t("actions.menuLabel")}
            opensUpward={opensUpward}
            items={[
              {
                id: "edit",
                label: t("actions.edit"),
                tone: "primary",
                onSelect: () => openEdit(offer),
              },
              {
                id: "activate",
                label: t("actions.setActive"),
                onSelect: () => handleSetStatus(offer.id, "active"),
              },
              {
                id: "disable",
                label: t("actions.setDisabled"),
                onSelect: () => handleSetStatus(offer.id, "disabled"),
              },
              {
                id: "delete",
                label: t("actions.delete"),
                onSelect: () => {
                  void handleDelete(offer);
                },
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
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={openCreate}
          className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#FD640F] px-4 font-plus-jakarta-sans text-sm font-bold text-white shadow-[inset_0_-2px_0_rgba(0,0,0,0.12)] transition-colors hover:bg-[#e05508]"
        >
          <Plus className="size-4" aria-hidden />
          <span>{t("createOffer")}</span>
        </button>
      </div>

      <div
        id={TABLE_TOP_ID}
        className="scroll-mt-6 flex flex-col gap-3 border-b border-[#E8E9ED] pb-4 sm:flex-row sm:items-center sm:gap-2"
      >
        <label className="relative flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-[8px] border border-[#E8E9ED] bg-white px-3">
          <Search className="size-4 shrink-0 text-[#8C919B]" aria-hidden />
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            className="w-full bg-transparent font-plus-jakarta-sans text-sm text-[#121212] outline-none placeholder:text-[#8C919B]"
          />
        </label>

        <select
          aria-label={t("statusLabel")}
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as StatusFilter);
            setCurrentPage(1);
          }}
          className="min-h-[44px] w-full rounded-[8px] border border-[#E8E9ED] bg-white px-3 font-plus-jakarta-sans text-sm text-[#121212] sm:w-[166px]"
        >
          <option value="all">{t("status.all")}</option>
          <option value="active">{t("status.active")}</option>
          <option value="disabled">{t("status.disabled")}</option>
        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-[8px] border border-[#E8E9ED] bg-white px-4 font-plus-jakarta-sans text-sm font-semibold text-[#121212] transition-colors hover:bg-[#F7F7F5]"
        >
          {t("reset")}
        </button>
      </div>

      <DataTable
        ariaLabel={t("heading")}
        columns={columns}
        rows={pageRows}
        getRowKey={(offer) => offer.id}
        emptyState={
          <div className="flex flex-col items-center justify-center gap-2 py-12 text-center">
            <Sparkles className="size-8 text-neutral-300" aria-hidden />
            <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-700">
              {t("emptyTitle")}
            </p>
            <p className="font-plus-jakarta-sans text-xs text-neutral-500">
              {t("emptyDescription")}
            </p>
          </div>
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
        tableClassName="min-w-[860px]"
      />

      <AdminUpsellOfferFormModal
        open={formOpen}
        mode={formMode}
        initialOffer={editingOffer}
        courseOptions={data.courseOptions}
        categoryOptions={data.categoryOptions}
        onClose={closeForm}
        onSave={handleSave}
      />
    </div>
  );
}
