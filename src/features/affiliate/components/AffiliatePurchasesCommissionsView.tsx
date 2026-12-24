"use client";

import { CheckCircle2, Download } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState, type ReactNode } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import { AFFILIATE_PURCHASES_COMMISSIONS_MOCK_DATA } from "../mocks/affiliatePurchasesCommissionsMockData";
import type {
  AffiliatePurchaseCommissionRowDto,
  AffiliatePurchaseCourseType,
  AffiliatePurchasesCommissionsPageDataDto,
} from "../types/purchasesCommissions";

const ITEMS_PER_PAGE = 7;
const TABLE_TOP_ID = "affiliate-purchases-commissions-top";

export interface AffiliatePurchasesCommissionsViewProps {
  data?: AffiliatePurchasesCommissionsPageDataDto;
  /**
   * `page` — full dashboard page header (h1).
   * `section` — embedded card for Overview (h2 + count subtitle inside white card).
   */
  variant?: "page" | "section";
  className?: string;
}

function CourseTypePill({
  type,
  label,
}: {
  type: AffiliatePurchaseCourseType;
  label: string;
}) {
  // Figma type colors: Live Batch `#D8E4FD`, Recorded `#F4E4FE`, Offline `#CEFFD9`
  const styles: Record<AffiliatePurchaseCourseType, string> = {
    live: "bg-[#D8E4FD] text-[#12161C]",
    recorded: "bg-[#F4E4FE] text-[#12161C]",
    offline: "bg-[#CEFFD9] text-[#12161C]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[6px] px-1.5 py-1.5 font-plus-jakarta-sans text-[11px] font-medium whitespace-nowrap sm:text-xs",
        styles[type],
      )}
    >
      {label}
    </span>
  );
}

/**
 * Affiliate Purchases & Commissions — header + Export, attributed purchases table
 * via common DataTable + numbered Pagination (7/page).
 * LAYOUT: Header (title/subtitle + Export) → DataTable. `variant="section"` wraps in a card for Overview.
 */
export function AffiliatePurchasesCommissionsView({
  data = AFFILIATE_PURCHASES_COMMISSIONS_MOCK_DATA,
  variant = "page",
  className,
}: AffiliatePurchasesCommissionsViewProps) {
  const t = useTranslations("affiliatePurchasesCommissions");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [currentPage, setCurrentPage] = useState(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const typeLabel = (type: AffiliatePurchaseCourseType) => {
    if (type === "live") return t("types.live");
    if (type === "recorded") return t("types.recorded");
    return t("types.offline");
  };

  const handleExportCsv = () => {
    const headers = [
      "Name",
      "Course",
      "Category",
      "Type",
      "Course Price",
      "Discount",
      "Commission",
    ];
    const rows = data.purchases.map((row) => [
      `"${row.studentName.replace(/"/g, '""')}"`,
      `"${row.courseTitle.replace(/"/g, '""')}"`,
      `"${row.category.replace(/"/g, '""')}"`,
      typeLabel(row.courseType),
      `"${row.coursePrice}"`,
      `${row.discountPercent}%`,
      `"${row.commission}"`,
    ]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join(
      "\n",
    );
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "purchases-commissions.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(t("exportedToast"));
  };

  const totalCount = data.purchases.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageRows = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return data.purchases.slice(start, start + ITEMS_PER_PAGE);
  }, [data.purchases, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const columns: DataTableColumn<AffiliatePurchaseCommissionRowDto>[] = [
    {
      id: "name",
      header: t("columns.name"),
      emphasis: "primary",
      nowrap: true,
      cell: (row) => (isBangla ? row.studentNameBn : row.studentName),
    },
    {
      id: "course",
      header: t("columns.course"),
      cell: (row) => (isBangla ? row.courseTitleBn : row.courseTitle),
    },
    {
      id: "category",
      header: t("columns.category"),
      nowrap: true,
      cell: (row) => (isBangla ? row.categoryBn : row.category),
    },
    {
      id: "type",
      header: t("columns.type"),
      emphasis: "none",
      nowrap: true,
      cell: (row) => (
        <CourseTypePill type={row.courseType} label={typeLabel(row.courseType)} />
      ),
    },
    {
      id: "coursePrice",
      header: t("columns.coursePrice"),
      emphasis: "none",
      nowrap: true,
      cell: (row) => (
        <div className="flex flex-col gap-0.5">
          <span className="font-plus-jakarta-sans text-[13px] font-medium text-[#0C0C0C] sm:text-sm">
            {isBangla ? row.coursePriceBn : row.coursePrice}
          </span>
          <span className="font-plus-jakarta-sans text-[11px] text-[#8C919B]">
            {t("paidAmount")}
          </span>
        </div>
      ),
    },
    {
      id: "discount",
      header: t("columns.discount"),
      nowrap: true,
      cell: (row) => `${row.discountPercent}%`,
    },
    {
      id: "commission",
      header: t("columns.commission"),
      emphasis: "none",
      nowrap: true,
      cell: (row) => (
        <span className="font-plus-jakarta-sans text-[13px] font-semibold text-[#168A59] sm:text-sm">
          {isBangla ? row.commissionBn : row.commission}
        </span>
      ),
    },
  ];

  const emptyState: ReactNode = (
    <p className="font-plus-jakarta-sans py-8 text-center text-sm text-neutral-500">
      {t("emptyState")}
    </p>
  );

  const isSection = variant === "section";
  const HeadingTag = isSection ? "h2" : "h1";
  const subtitle = isSection
    ? t("sectionSubtitle", { count: totalCount })
    : t("subtitle");

  const header = (
    <div
      className={cn(
        "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
        isSection && "px-4 pt-5 sm:px-5 sm:pt-5",
      )}
    >
      <div className="flex min-w-0 flex-col gap-1">
        <HeadingTag
          className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl"
        >
          {t("heading")}
        </HeadingTag>
        <p className="font-plus-jakarta-sans max-w-3xl text-xs text-[#6D6E72] sm:text-sm">
          {subtitle}
        </p>
      </div>

      <Button
        type="button"
        variant="lightOutline"
        onClick={handleExportCsv}
        className="h-9 shrink-0 gap-1.5 rounded-[9px] border-[#E9E7E3] px-3.5 font-plus-jakarta-sans text-xs font-bold text-[#3D3B39] shadow-none hover:border-[#FD640F] hover:text-[#FD640F]"
      >
        <Download className="size-3.5 shrink-0" aria-hidden />
        <span>{t("export")}</span>
      </Button>
    </div>
  );

  const table = (
    <div id={TABLE_TOP_ID} className={cn("scroll-mt-6", isSection && "mt-4")}>
      <DataTable
        columns={columns}
        rows={pageRows}
        getRowKey={(row) => row.id}
        ariaLabel={t("heading")}
        emptyState={emptyState}
        summary={t("showingResults", {
          start: startIdx,
          end: endIdx,
          total: totalCount,
        })}
        pagination={{
          page: safePage,
          totalPages,
          onPageChange: setCurrentPage,
          scrollToId: TABLE_TOP_ID,
        }}
        tableClassName="min-w-[860px]"
        className={isSection ? "rounded-none shadow-none" : undefined}
      />
    </div>
  );

  return (
    <div
      className={cn(
        "flex w-full flex-col font-plus-jakarta-sans",
        isSection
          ? "overflow-hidden rounded-[12px] bg-white"
          : "gap-6 sm:gap-7",
        className,
      )}
    >
      {toastMessage ? (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:text-sm animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      ) : null}

      {header}
      {table}
    </div>
  );
}
