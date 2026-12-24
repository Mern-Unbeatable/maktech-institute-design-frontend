"use client";

import {
  CheckCircle2,
  Copy,
  Share2,
  Tag,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import { INSTRUCTOR_AFFILIATE_MOCK_DATA } from "../mocks/instructorAffiliateMockData";
import type {
  InstructorAffiliatePageDataDto,
  InstructorAffiliateUsageItemDto,
} from "../types";

export interface InstructorAffiliateViewProps {
  initialData?: InstructorAffiliatePageDataDto;
  pageSize?: number;
  className?: string;
}

const DEFAULT_PAGE_SIZE = 5;

export function InstructorAffiliateView({
  initialData = INSTRUCTOR_AFFILIATE_MOCK_DATA,
  pageSize = DEFAULT_PAGE_SIZE,
  className,
}: InstructorAffiliateViewProps) {
  const t = useTranslations("instructorAffiliate");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [currentPage, setCurrentPage] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const { promo, usageHistory } = initialData;

  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const copyToClipboard = async (value: string, successMessage: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(successMessage);
    } catch {
      showToast(t("copyFailedToast"));
    }
  };

  const handleCopyCode = () => {
    void copyToClipboard(promo.code, t("codeCopiedToast"));
  };

  const handleCopyShareLink = () => {
    void copyToClipboard(promo.shareUrl, t("linkCopiedToast"));
  };

  const handleShareCode = async () => {
    const shareText = t("shareText", {
      code: promo.code,
      discount: formatNumber(promo.discountPercent),
    });

    if (typeof navigator !== "undefined" && typeof navigator.share === "function") {
      try {
        await navigator.share({
          title: t("heading"),
          text: shareText,
          url: promo.shareUrl,
        });
        return;
      } catch {
        // Fall through to clipboard copy when share is cancelled or unsupported.
      }
    }

    await copyToClipboard(promo.code, t("codeCopiedToast"));
  };

  const totalCount = usageHistory.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedUsage = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return usageHistory.slice(start, start + pageSize);
  }, [usageHistory, safePage, pageSize]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, totalCount);

  const getStudentName = (item: InstructorAffiliateUsageItemDto) =>
    isBangla && item.studentNameBn ? item.studentNameBn : item.studentName;

  const getCourseTitle = (item: InstructorAffiliateUsageItemDto) =>
    isBangla && item.courseTitleBn ? item.courseTitleBn : item.courseTitle;

  const getOrderAmount = (item: InstructorAffiliateUsageItemDto) =>
    isBangla && item.orderAmountBn ? item.orderAmountBn : item.orderAmount;

  const getStudentDiscount = (item: InstructorAffiliateUsageItemDto) =>
    isBangla && item.studentDiscountBn ? item.studentDiscountBn : item.studentDiscount;

  const getPurchaseDate = (item: InstructorAffiliateUsageItemDto) =>
    isBangla && item.purchaseDateBn ? item.purchaseDateBn : item.purchaseDate;

  const statusLabel =
    isBangla && promo.statusLabelBn ? promo.statusLabelBn : promo.statusLabel;

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans", className)}>
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Page Header */}
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
          {t("heading")}
        </h1>
        {/* // FIGMA-DEVIATION: harmonized dashboard subtitle size (12px-14px) matching all portal pages */}
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78] sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      {/* 2. Promo Code Card */}
      <div className="w-full rounded-[14px] border border-[#E9E9EC] bg-white p-5 sm:p-6 lg:p-7 shadow-2xs">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-stretch lg:justify-between lg:gap-8">
          {/* Left: status, code, description, CTAs */}
          <div className="flex min-w-0 flex-1 flex-col gap-3 sm:gap-3.5">
            <Badge
              variant={promo.statusTone === "active" ? "success" : "danger"}
              className="w-fit px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide"
            >
              {statusLabel}
            </Badge>

            <div className="flex flex-col gap-1.5 sm:gap-2">
              <span className="font-plus-jakarta-sans text-xs sm:text-sm font-normal text-[#6D6F78]">
                {t("yourPromoCode")}
              </span>
              <div className="flex items-center gap-2.5 sm:gap-3">
                {/* // FIGMA-DEVIATION: scaled promo code from Figma 30px to 22-28px for dashboard proportions */}
                <span className="font-manrope text-[22px] sm:text-[26px] lg:text-[28px] font-extrabold tracking-[2px] text-[#121212]">
                  {promo.code}
                </span>
                <button
                  type="button"
                  onClick={handleCopyCode}
                  aria-label={t("copyCodeAria")}
                  className="inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#FFF3EB] text-[#FD640F] transition-colors hover:bg-[#FD640F] hover:text-white"
                >
                  <Copy className="size-[18px]" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* // FIGMA-DEVIATION: scaled description from Figma 24px to 14-16px matching portal body copy */}
            <p className="font-plus-jakarta-sans max-w-xl text-sm sm:text-base leading-relaxed text-[#6D6F78]">
              {t.rich("discountDescription", {
                discount: formatNumber(promo.discountPercent),
                highlight: (chunks) => (
                  <span className="font-bold text-[#121212]">{chunks}</span>
                ),
              })}
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1 sm:gap-2.5">
              <Button
                type="button"
                variant="primary"
                onClick={handleCopyShareLink}
                className="h-[39px] rounded-[9px] border border-transparent px-[15px] font-plus-jakarta-sans text-[13px] font-bold shadow-none gap-1.5"
              >
                <Copy className="size-4 shrink-0" aria-hidden="true" />
                <span>{t("copyShareLink")}</span>
              </Button>
              <Button
                type="button"
                variant="outline"
                onClick={() => {
                  void handleShareCode();
                }}
                className="h-[39px] rounded-[9px] border border-[#E9E9EC] bg-white px-[15px] font-plus-jakarta-sans text-[13px] font-bold text-[#121212] shadow-none gap-1.5 hover:bg-[#FAFAFA]"
              >
                <Share2 className="size-4 shrink-0" aria-hidden="true" />
                <span>{t("shareCode")}</span>
              </Button>
            </div>
          </div>

          {/* Right: 2x2 stats */}
          <div className="grid w-full shrink-0 grid-cols-2 gap-3 sm:gap-[10px] lg:w-[390px]">
            {promo.stats.map((stat) => (
              <div
                key={stat.id}
                className="flex flex-col gap-1 rounded-[10px] border border-[#E9E9EC] bg-[#FAFAFA] p-[15px]"
              >
                <span className="font-plus-jakarta-sans text-[14px] font-normal leading-snug text-[#57585e]">
                  {isBangla && stat.labelBn ? stat.labelBn : stat.label}
                </span>
                <span className="font-manrope text-[17px] font-bold leading-tight text-[#121212] tabular-nums">
                  {isBangla && stat.valueBn ? stat.valueBn : formatNumber(stat.value)}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 3. Usage History */}
      <div className="flex w-full flex-col gap-5 sm:gap-6">
        <div className="flex flex-col gap-1">
          <h2 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
            {t("usageHeading")}
          </h2>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78] sm:text-sm">
            {t("usageSubtitle")}
          </p>
        </div>

        <div
          id="instructor-affiliate-table-top"
          className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs scroll-mt-6"
        >
          {paginatedUsage.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[680px] lg:min-w-full border-collapse text-left">
                {/* // FIGMA-DEVIATION: exact #FFF2EB header fill matching My Students table */}
                <thead className="bg-[#FFF2EB]">
                  <tr className="bg-[#FFF2EB]">
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] first:rounded-tl-[12px] py-3 pl-4 pr-3 sm:pl-5 font-plus-jakarta-sans text-xs font-medium uppercase tracking-[0.4px] text-black whitespace-nowrap"
                    >
                      {t("columns.student")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.course")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.orderAmount")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.studentDiscount")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] last:rounded-tr-[12px] py-3 pl-3 pr-4 sm:pr-5 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.purchaseDate")}
                    </th>
                  </tr>
                </thead>

                {/* // FIGMA-DEVIATION: table body font sizes match My Students (13px/14px), not Figma 1920px 20px */}
                <tbody className="divide-y divide-[#E4E4E4]">
                  {paginatedUsage.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-[#FAF8F5]/60"
                    >
                      <td className="py-3 sm:py-3.5 pl-4 pr-3 sm:pl-5 align-middle font-plus-jakarta-sans text-[13px] sm:text-sm font-medium leading-snug text-[#0C0C0C] max-w-[140px] sm:max-w-[180px]">
                        {getStudentName(item)}
                      </td>
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-medium leading-snug text-[#0C0C0C]">
                        {getCourseTitle(item)}
                      </td>
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal leading-snug text-[#121212] whitespace-nowrap tabular-nums">
                        {getOrderAmount(item)}
                      </td>
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal leading-snug text-[#373737] whitespace-nowrap tabular-nums">
                        {getStudentDiscount(item)}
                      </td>
                      <td className="py-3 sm:py-3.5 pl-3 pr-4 sm:pr-5 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal leading-snug text-[#373737] whitespace-nowrap">
                        {getPurchaseDate(item)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <Tag className="size-10 text-neutral-300 mb-3" />
              <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
                {t("emptyState")}
              </p>
            </div>
          )}

          {totalCount > 0 && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-b-[12px] border-t border-[#E9E9EC] bg-[#F2F0ED] px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 sm:text-left">
              <p className="font-plus-jakarta-sans text-xs font-medium text-[#6D6F78] sm:text-[13px] sm:font-normal sm:text-[#121212] shrink-0">
                {t("showingResults", {
                  start: formatNumber(startIdx),
                  end: formatNumber(endIdx),
                  total: formatNumber(totalCount),
                })}
              </p>

              {totalPages > 1 && (
                <Pagination
                  page={safePage}
                  totalPages={totalPages}
                  scrollToId="instructor-affiliate-table-top"
                  onPageChange={setCurrentPage}
                  className="w-full sm:w-auto"
                />
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default InstructorAffiliateView;
