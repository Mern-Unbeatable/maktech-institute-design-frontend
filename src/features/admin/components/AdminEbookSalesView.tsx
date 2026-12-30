"use client";

import { Mail, Search, ShoppingBag, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { StatTile } from "@/components/common/StatTile";
import { Badge } from "@/components/ui/Badge";
import { formatDate, formatNumber } from "@/lib/utils/formatters";

import {
  type AdminEbookSale,
  type AdminEbookSaleList,
  deleteAdminEbookSale,
  listAdminEbookSales,
} from "../api/adminEbookSalesApi";
import { studentApiErrorMessage } from "../api/adminStudentsApi";
import { AdminEbookSaleFormModal } from "./AdminEbookSaleFormModal";

const PAGE_SIZE = 10;
const TABLE_TOP_ID = "admin-ebook-sales-table-top";

/**
 * Admin EEE MCQ Question Bank sales.
 * LAYOUT: Header → 4 KPI tiles → search → `DataTable` with resend and delete actions.
 */
export function AdminEbookSalesView() {
  const t = useTranslations("adminEbookSales");
  const locale = useLocale();

  const [data, setData] = useState<AdminEbookSaleList | null>(null);
  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");
  const [page, setPage] = useState(1);
  const [reload, setReload] = useState(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [editing, setEditing] = useState<AdminEbookSale | null>(null);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setAppliedSearch(search.trim());
      setPage(1);
    }, 300);
    return () => window.clearTimeout(timer);
  }, [search]);

  useEffect(() => {
    let active = true;
    listAdminEbookSales({ search: appliedSearch || undefined, page, pageSize: PAGE_SIZE })
      .then((result) => {
        if (!active) return;
        setData(result);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (active) setLoadError(studentApiErrorMessage(error, t("loadError")));
      });
    return () => {
      active = false;
    };
  }, [appliedSearch, page, reload, t]);

  const num = (value: number) => formatNumber(value, locale);
  const taka = (minor: number) => `৳${num(minor / 100)}`;

  const handleSent = (sale: AdminEbookSale) => {
    setEditing(null);
    setReload((value) => value + 1);
    void Swal.fire({
      icon: "success",
      title: t("sentTitle"),
      text: t("sentText", { email: sale.buyerEmail }),
      timer: 2200,
      showConfirmButton: false,
    });
  };

  const handleDelete = async (sale: AdminEbookSale) => {
    const result = await Swal.fire({
      title: t("deleteConfirmTitle"),
      text: t("deleteConfirmText", { name: sale.buyerName, order: sale.orderNumber }),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#DC2626",
      cancelButtonColor: "#6B7280",
      confirmButtonText: t("deleteConfirm"),
      cancelButtonText: t("form.cancel"),
      reverseButtons: true,
      focusCancel: true,
    });
    if (!result.isConfirmed) return;

    try {
      await deleteAdminEbookSale(sale.id);
    } catch (error) {
      await Swal.fire({
        title: t("deleteErrorTitle"),
        text: studentApiErrorMessage(error, t("deleteError")),
        icon: "error",
        confirmButtonColor: "#FD640F",
      });
      return;
    }

    // Step back when the last row of a later page is gone.
    if (page > 1 && data?.items.length === 1) setPage(page - 1);
    setReload((value) => value + 1);
    void Swal.fire({
      icon: "success",
      title: t("deletedTitle"),
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const stats = data?.stats;
  const tiles = [
    ["totalSales", stats && num(stats.totalSales)],
    ["revenue", stats && taka(stats.revenueMinor)],
    ["todaySales", stats && num(stats.todaySales)],
    ["notEmailed", stats && num(stats.notEmailed)],
  ] as const;

  const columns: DataTableColumn<AdminEbookSale>[] = [
    {
      id: "buyer",
      header: t("columns.buyer"),
      emphasis: "primary",
      cell: (sale) => (
        <div className="flex flex-col gap-0.5">
          <span>{sale.buyerName}</span>
          <span className="text-brand-muted-text text-xs font-normal">{sale.orderNumber}</span>
        </div>
      ),
    },
    { id: "email", header: t("columns.email"), cell: (sale) => sale.buyerEmail, nowrap: true },
    { id: "phone", header: t("columns.phone"), cell: (sale) => sale.buyerPhone, nowrap: true },
    {
      id: "amount",
      header: t("columns.amount"),
      nowrap: true,
      cell: (sale) => (
        <div className="flex flex-col gap-0.5">
          <span>
            {taka(sale.amountMinor)} · {sale.paymentMethod}
          </span>
          {sale.transactionId ? (
            <span className="text-brand-muted-text text-xs font-normal">{sale.transactionId}</span>
          ) : null}
        </div>
      ),
    },
    {
      id: "date",
      header: t("columns.date"),
      nowrap: true,
      cell: (sale) =>
        formatDate(sale.paidAt, locale, {
          day: "numeric",
          month: "short",
          year: "numeric",
          hour: "numeric",
          minute: "2-digit",
        }),
    },
    {
      id: "status",
      header: t("columns.status"),
      emphasis: "none",
      nowrap: true,
      cell: (sale) => (
        <Badge
          variant={!sale.emailedAt ? "danger" : sale.isManual ? "info" : "success"}
          className="text-[11px]"
        >
          {t(!sale.emailedAt ? "statusFailed" : sale.isManual ? "statusManual" : "statusSent")}
        </Badge>
      ),
    },
    {
      id: "action",
      header: t("columns.action"),
      emphasis: "none",
      nowrap: true,
      cell: (sale) => (
        <div className="inline-flex items-center gap-2">
          <button
            type="button"
            onClick={() => setEditing(sale)}
            className="bg-brand-action hover:bg-brand-action-hover inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[4px] px-2.5 py-1 text-xs font-bold text-white transition-colors"
          >
            <Mail className="size-3.5 shrink-0" aria-hidden="true" />
            {t("resend")}
          </button>
          <button
            type="button"
            onClick={() => void handleDelete(sale)}
            className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[4px] bg-[#FFF0F1] px-2.5 py-1 text-xs font-bold text-[#DC2626] transition-colors hover:bg-[#DC2626] hover:text-white"
          >
            <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
            {t("delete")}
          </button>
        </div>
      ),
    },
  ];

  const rows = data?.items ?? [];
  const start = data ? (data.pagination.page - 1) * PAGE_SIZE + 1 : 0;

  return (
    <div className="font-plus-jakarta-sans flex w-full flex-col gap-6 sm:gap-7">
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="mt-0.5 text-xs text-neutral-500 sm:text-sm">{t("subtitle")}</p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {tiles.map(([key, value]) => (
          <StatTile key={key} label={t(`stats.${key}`)} value={value ?? "–"} />
        ))}
      </div>

      <div id={TABLE_TOP_ID} className="scroll-mt-20 border-b border-[#E8E9ED] pb-4">
        <label className="flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#E8E9ED] bg-white px-3">
          <Search className="size-4 shrink-0 text-[#8C919B]" aria-hidden="true" />
          <span className="sr-only">{t("search")}</span>
          <input
            type="search"
            value={search}
            maxLength={120}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={t("search")}
            className="w-full min-w-0 bg-transparent py-2.5 text-sm text-[#121212] outline-none placeholder:text-[#121212]/50"
          />
        </label>
      </div>

      {loadError ? (
        <p
          role="alert"
          className="rounded-[12px] bg-white px-4 py-6 text-center text-sm text-[#B3261E]"
        >
          {loadError}
        </p>
      ) : (
        <DataTable
          ariaLabel={t("heading")}
          columns={columns}
          rows={rows}
          getRowKey={(sale) => sale.id}
          emptyState={
            data ? (
              <div className="flex flex-col items-center justify-center p-12 text-center">
                <ShoppingBag className="mb-3 size-10 text-neutral-300" aria-hidden="true" />
                <p className="text-sm font-medium text-neutral-600">
                  {t(appliedSearch ? "noMatchTitle" : "emptyTitle")}
                </p>
                <p className="mt-1 text-xs text-neutral-500">
                  {t(appliedSearch ? "noMatchText" : "emptyText")}
                </p>
              </div>
            ) : (
              <div className="flex flex-col gap-3 p-4" aria-busy="true" aria-label={t("loading")}>
                {[1, 2, 3, 4, 5].map((row) => (
                  <div key={row} className="h-12 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
                ))}
              </div>
            )
          }
          summary={t("showingResults", {
            start: num(start),
            end: num(start + rows.length - 1),
            total: num(data?.pagination.totalItems ?? 0),
          })}
          pagination={{
            page: data?.pagination.page ?? 1,
            totalPages: data?.pagination.totalPages ?? 1,
            onPageChange: setPage,
            scrollToId: TABLE_TOP_ID,
          }}
        />
      )}

      <AdminEbookSaleFormModal
        sale={editing}
        onClose={() => setEditing(null)}
        onSent={handleSent}
      />
    </div>
  );
}
