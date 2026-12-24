"use client";

import { Plus } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import { Pagination } from "@/components/common/Pagination";
import { StatTile } from "@/components/common/StatTile";
import { Link } from "@/i18n/navigation";
import { EBookCard } from "@/features/products/components/EBookCard";
import type { ProductDto } from "@/features/products/types";
import { cn } from "@/lib/utils/cn";

import { ADMIN_EBOOK_STORE_MOCK_DATA } from "../mocks/adminEbookStoreMockData";
import type {
  AdminEbookStoreManagementDto,
  AdminManagedEbookDto,
} from "../types";

const ITEMS_PER_PAGE = 15;
const CATALOG_TOP_ID = "admin-ebook-store-top";

export interface AdminEbookStoreViewProps {
  data?: AdminEbookStoreManagementDto;
  className?: string;
}

/**
 * Admin E-Book Store — heading + "Add E-Book" CTA, four KPI tiles, and a 5-up grid of
 * `EBookCard` (admin mode: price, dark "View Details", edit / delete tiles), 15 per page.
 * LAYOUT: Header row → KPI row → card grid → pagination.
 */
export function AdminEbookStoreView({
  data = ADMIN_EBOOK_STORE_MOCK_DATA,
  className,
}: AdminEbookStoreViewProps) {
  const t = useTranslations("adminStore");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [ebooks, setEbooks] = useState<AdminManagedEbookDto[]>(data.ebooks);
  const [currentPage, setCurrentPage] = useState(1);

  const numberFormatter = useMemo(
    () => new Intl.NumberFormat(isBangla ? "bn-BD" : "en-US"),
    [isBangla],
  );

  const publishedCount = useMemo(
    () => ebooks.filter((ebook) => ebook.status === "published").length,
    [ebooks],
  );

  const totalPages = Math.max(1, Math.ceil(ebooks.length / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageEbooks = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return ebooks.slice(start, start + ITEMS_PER_PAGE);
  }, [ebooks, safePage]);

  const stats = [
    { id: "total", label: t("stats.totalEbooks"), value: numberFormatter.format(ebooks.length) },
    { id: "published", label: t("stats.published"), value: numberFormatter.format(publishedCount) },
    { id: "orders", label: t("stats.totalOrders"), value: numberFormatter.format(data.totalOrders) },
    {
      id: "revenue",
      label: t("stats.storeRevenue"),
      value: `৳${numberFormatter.format(data.storeRevenue)}`,
    },
  ];

  const getTitle = (product: ProductDto) =>
    product.title[locale] ?? product.title["en"] ?? "";

  // Edit form has no design yet; the tile is wired so the card contract is complete.
  const handleEdit = (_product: ProductDto) => {};

  const handleDelete = async (product: ProductDto) => {
    const title = getTitle(product);

    const result = await Swal.fire({
      title: t("deleteConfirmTitle"),
      text: t("deleteConfirmText", { title }),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#DC2626",
      cancelButtonColor: "#6B7280",
      confirmButtonText: t("deleteConfirm"),
      cancelButtonText: t("deleteCancel"),
      reverseButtons: true,
      focusCancel: true,
    });

    if (!result.isConfirmed) return;

    setEbooks((prev) => prev.filter((ebook) => ebook.id !== product.id));

    await Swal.fire({
      title: t("deleteSuccessTitle"),
      text: t("deleteSuccessText", { title }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}>
      <div id={CATALOG_TOP_ID} className="scroll-mt-6 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <Link
          href="/admin/dashboard/store/new"
          className="font-plus-jakarta-sans inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#FD640F] px-5 text-sm font-medium text-white shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#ea580c] active:scale-98"
        >
          <Plus className="size-4" aria-hidden="true" />
          {t("addEbook")}
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {stats.map((stat) => (
          <StatTile key={stat.id} label={stat.label} value={stat.value} />
        ))}
      </div>

      {pageEbooks.length === 0 ? (
        <p className="font-plus-jakarta-sans text-sm text-neutral-500">{t("emptyText")}</p>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 2xl:grid-cols-5">
          {pageEbooks.map((ebook) => (
            <EBookCard
              key={ebook.id}
              product={ebook}
              locale={locale}
              viewButtonLabel={t("viewDetails")}
              viewHref={`/admin/dashboard/store/${ebook.id}`}
              onEdit={handleEdit}
              onDelete={handleDelete}
              editAriaLabel={t("editEbook", { title: getTitle(ebook) })}
              deleteAriaLabel={t("deleteEbook", { title: getTitle(ebook) })}
            />
          ))}
        </div>
      )}

      <Pagination
        page={safePage}
        totalPages={totalPages}
        onPageChange={setCurrentPage}
        scrollToId={CATALOG_TOP_ID}
      />
    </div>
  );
}
