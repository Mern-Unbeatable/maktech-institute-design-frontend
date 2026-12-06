"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { cn } from "@/lib/utils/cn";

import { ADMIN_BOOK_ORDERS_MOCK_DATA } from "../mocks/adminBookOrdersMockData";
import type { AdminBookOrderDto, AdminBookOrderManagementDto } from "../types";

const ITEMS_PER_PAGE = 10;

const FOOTER_BUTTON_CLASS =
  "font-plus-jakarta-sans h-8 cursor-pointer rounded-[6px] border border-[#FD640F] bg-white px-3.5 text-xs font-medium text-[#FD640F] transition-colors hover:bg-[#FFF2EB] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:bg-white";

export interface AdminBookOrdersViewProps {
  data?: AdminBookOrderManagementDto;
  className?: string;
}

/**
 * Admin "Regular Customer Orders" table — heading + subtitle, then a common `DataTable`
 * with Order ID, customer, email, category, book, items, total and date columns.
 * Footer shows the result summary with Previous / Next controls.
 * LAYOUT: Header → DataTable card (peach header row, summary + Previous/Next footer).
 */
export function AdminBookOrdersView({
  data = ADMIN_BOOK_ORDERS_MOCK_DATA,
  className,
}: AdminBookOrdersViewProps) {
  const t = useTranslations("adminBookOrders");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [currentPage, setCurrentPage] = useState(1);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  // Calendar dates are shown as YYYY-MM-DD in UTC so they never shift by timezone.
  const dateFormatter = useMemo(
    () =>
      new Intl.DateTimeFormat("en-CA", {
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
        timeZone: "UTC",
      }),
    [],
  );

  const orders = data.orders;
  const totalCount = orders.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageOrders = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return orders.slice(start, start + ITEMS_PER_PAGE);
  }, [orders, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const formatTotal = (order: AdminBookOrderDto) => {
    const symbol = order.currency === "USD" ? "$" : "৳";
    return `${symbol}${numberFormatter.format(order.total)}`;
  };

  const columns: DataTableColumn<AdminBookOrderDto>[] = [
    {
      id: "orderId",
      header: t("columns.orderId"),
      cell: (order) => order.orderNumber,
      nowrap: true,
    },
    {
      id: "customerName",
      header: t("columns.customerName"),
      cell: (order) => order.customerName,
      nowrap: true,
    },
    {
      id: "email",
      header: t("columns.email"),
      cell: (order) => order.email,
      nowrap: true,
    },
    {
      id: "category",
      header: t("columns.category"),
      cell: (order) => order.category,
    },
    {
      id: "bookName",
      header: t("columns.bookName"),
      cell: (order) => order.bookName,
    },
    {
      id: "items",
      header: t("columns.items"),
      cell: (order) => numberFormatter.format(order.items),
      nowrap: true,
    },
    {
      id: "total",
      header: t("columns.total"),
      cell: (order) => formatTotal(order),
      nowrap: true,
    },
    {
      id: "date",
      header: t("columns.date"),
      cell: (order) => dateFormatter.format(new Date(order.orderedAt)),
      nowrap: true,
    },
  ];

  const footerActions = (
    <div className="flex items-center gap-2">
      <button
        type="button"
        onClick={() => setCurrentPage(Math.max(1, safePage - 1))}
        disabled={safePage <= 1}
        className={FOOTER_BUTTON_CLASS}
      >
        {t("previous")}
      </button>
      <button
        type="button"
        onClick={() => setCurrentPage(Math.min(totalPages, safePage + 1))}
        disabled={safePage >= totalPages}
        className={FOOTER_BUTTON_CLASS}
      >
        {t("next")}
      </button>
    </div>
  );

  return (
    <div className={cn("flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7", className)}>
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <DataTable
        ariaLabel={t("heading")}
        columns={columns}
        rows={pageOrders}
        getRowKey={(order) => order.id}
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
