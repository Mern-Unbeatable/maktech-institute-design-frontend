"use client";

import {
  Check,
  CheckCircle2,
  ChevronDown,
  CircleCheck,
  Clock,
  Share2,
  Wallet,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import { INSTRUCTOR_EARNINGS_MOCK_DATA } from "../mocks/instructorEarningsMockData";
import type {
  InstructorEarningMetricIcon,
  InstructorEarningsPageDataDto,
  InstructorPaymentHistoryItemDto,
} from "../types";

export interface InstructorEarningsViewProps {
  initialData?: InstructorEarningsPageDataDto;
  pageSize?: number;
  className?: string;
}

const DEFAULT_PAGE_SIZE = 5;
const CHART_MAX_BAR_PX = 180;

const getMetricIcon = (iconName: InstructorEarningMetricIcon) => {
  switch (iconName) {
    case "Wallet":
      return Wallet;
    case "Clock":
      return Clock;
    case "CircleCheck":
      return CircleCheck;
    case "Share2":
      return Share2;
  }
};

export function InstructorEarningsView({
  initialData = INSTRUCTOR_EARNINGS_MOCK_DATA,
  pageSize = DEFAULT_PAGE_SIZE,
  className,
}: InstructorEarningsViewProps) {
  const t = useTranslations("instructorEarnings");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [selectedPeriodId, setSelectedPeriodId] = useState<string>(
    initialData.chartPeriods[0]?.id ?? "last-30-days",
  );
  const [isPeriodOpen, setIsPeriodOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [isWithdrawOpen, setIsWithdrawOpen] = useState<boolean>(false);
  const [withdrawAmount, setWithdrawAmount] = useState<string>("");
  const [bkashNumber, setBkashNumber] = useState<string>("");
  const [paymentHistory, setPaymentHistory] = useState<InstructorPaymentHistoryItemDto[]>(
    initialData.paymentHistory,
  );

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

  const openWithdrawModal = () => {
    setWithdrawAmount("");
    setBkashNumber("");
    setIsWithdrawOpen(true);
  };

  const closeWithdrawModal = () => {
    setIsWithdrawOpen(false);
    setWithdrawAmount("");
    setBkashNumber("");
  };

  const handleWithdrawSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const trimmedAmount = withdrawAmount.trim();
    const trimmedBkash = bkashNumber.trim();
    const numericAmount = Number(trimmedAmount.replace(/[^0-9.]/g, ""));

    if (!trimmedAmount || Number.isNaN(numericAmount) || numericAmount <= 0) {
      showToast(t("withdrawModal.invalidAmountToast"));
      return;
    }

    if (trimmedBkash.replace(/\D/g, "").length < 11) {
      showToast(t("withdrawModal.invalidBkashToast"));
      return;
    }

    const formattedAmount = `৳${numericAmount.toLocaleString("en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    })}`;

    const today = new Date();
    const dateEn = today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });

    const newEntry: InstructorPaymentHistoryItemDto = {
      id: `pay-${Date.now()}`,
      date: dateEn,
      dateBn: formatNumber(dateEn),
      type: "Withdrawal",
      typeBn: "উত্তোলন",
      accountType: "Bkash",
      accountTypeBn: "বিকাশ",
      accountNumber: trimmedBkash,
      amount: formattedAmount,
      amountBn: formatNumber(formattedAmount),
      statusLabel: "Pending",
      statusLabelBn: "পেন্ডিং",
      statusTone: "pending",
    };

    setPaymentHistory((prev) => [newEntry, ...prev]);
    setCurrentPage(1);
    closeWithdrawModal();
    showToast(t("withdrawToast"));
  };

  const activePeriod = useMemo(() => {
    return (
      initialData.chartPeriods.find((period) => period.id === selectedPeriodId) ??
      initialData.chartPeriods[0]
    );
  }, [initialData.chartPeriods, selectedPeriodId]);

  const maxBarValue = useMemo(() => {
    if (!activePeriod || activePeriod.bars.length === 0) return 1;
    return Math.max(...activePeriod.bars.map((bar) => bar.amountValue), 1);
  }, [activePeriod]);

  const totalCount = paymentHistory.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedPayments = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return paymentHistory.slice(start, start + pageSize);
  }, [paymentHistory, safePage, pageSize]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, totalCount);

  const getPaymentField = (
    item: InstructorPaymentHistoryItemDto,
    en: keyof InstructorPaymentHistoryItemDto,
    bn?: keyof InstructorPaymentHistoryItemDto,
  ) => {
    if (isBangla && bn) {
      const bnValue = item[bn];
      if (typeof bnValue === "string" && bnValue.length > 0) return bnValue;
    }
    const enValue = item[en];
    return typeof enValue === "string" ? enValue : "";
  };

  const statusClassName = (tone: InstructorPaymentHistoryItemDto["statusTone"]) => {
    if (tone === "approved") return "text-[#22BB33]";
    if (tone === "pending") return "text-[#DF5000]";
    return "text-[#C93F47]";
  };

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans", className)}>
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header + Withdraw */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
            {t("heading")}
          </h1>
          {/* // FIGMA-DEVIATION: harmonized dashboard subtitle size matching portal pages */}
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78] sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          onClick={openWithdrawModal}
          className="h-[39px] rounded-[9px] border border-transparent px-[15px] font-plus-jakarta-sans text-[13px] font-bold shadow-none"
        >
          {t("withdraw")}
        </Button>
      </div>

      {/* 2. Metrics strip — always 2 cards per row on mobile; 4 across on xl */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4 xl:gap-5">
        {initialData.metrics.map((metric) => {
          const Icon = getMetricIcon(metric.iconName);
          return (
            <div
              key={metric.id}
              className="flex h-full flex-col items-start gap-2.5 rounded-[14px] border border-[#E9E9EC] bg-white p-3.5 shadow-2xs sm:flex-row sm:items-center sm:gap-3.5 sm:p-[18px]"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] text-[#FD640F] sm:size-[42px] sm:rounded-[11px]">
                <Icon className="size-4 sm:size-5" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug text-[#6D6F78] sm:text-xs">
                  {isBangla && metric.labelBn ? metric.labelBn : metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-base font-extrabold leading-tight text-[#121212] tabular-nums sm:text-xl lg:text-2xl">
                  {isBangla && metric.valueBn
                    ? metric.valueBn
                    : formatNumber(metric.value)}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Chart + Next payout */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 xl:gap-6">
        {/* Course-wise earnings chart */}
        <div className="flex flex-col overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white p-4 shadow-2xs sm:p-[22px] xl:col-span-8">
          {/* Title on its own row so it never fights the filter */}
          <h2 className="font-manrope text-base font-medium leading-snug text-[#121212] sm:text-lg">
            {t("chartHeading")}
          </h2>

          {/* Subtitle left + period filter right */}
          <div className="mt-2 flex items-center justify-between gap-3">
            <p className="font-plus-jakarta-sans min-w-0 truncate text-xs text-[#6D6F78]">
              {activePeriod
                ? isBangla && activePeriod.periodCaptionBn
                  ? activePeriod.periodCaptionBn
                  : activePeriod.periodCaption
                : ""}
            </p>

            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setIsPeriodOpen((prev) => !prev)}
                aria-haspopup="listbox"
                aria-expanded={isPeriodOpen}
                className="inline-flex h-8 sm:h-[41px] max-w-[128px] sm:max-w-none sm:min-w-[130px] cursor-pointer items-center justify-between gap-1.5 rounded-[9px] border border-[#E9E9EC] bg-white px-2.5 font-plus-jakarta-sans text-[11px] sm:text-sm font-normal text-[#121212] transition-colors hover:border-neutral-300"
              >
                <span className="truncate">
                  {activePeriod
                    ? isBangla && activePeriod.labelBn
                      ? activePeriod.labelBn
                      : activePeriod.label
                    : t("periodFallback")}
                </span>
                <ChevronDown
                  className={cn(
                    "size-3.5 shrink-0 text-[#121212] transition-transform duration-200",
                    isPeriodOpen && "rotate-180",
                  )}
                  aria-hidden="true"
                />
              </button>

              {isPeriodOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setIsPeriodOpen(false)}
                  />
                  <div
                    role="listbox"
                    className="absolute right-0 top-full z-40 mt-1.5 w-[160px] rounded-[12px] border border-neutral-200 bg-white py-1.5 shadow-xl"
                  >
                    {initialData.chartPeriods.map((period) => {
                      const isSelected = period.id === selectedPeriodId;
                      const label =
                        isBangla && period.labelBn ? period.labelBn : period.label;
                      return (
                        <button
                          key={period.id}
                          type="button"
                          role="option"
                          aria-selected={isSelected}
                          onClick={() => {
                            setSelectedPeriodId(period.id);
                            setIsPeriodOpen(false);
                          }}
                          className={cn(
                            "flex w-full items-center justify-between px-3.5 py-2 text-left text-xs sm:text-[13px] font-medium transition-colors cursor-pointer",
                            isSelected
                              ? "bg-[#FFF2EA] text-[#FD640F]"
                              : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900",
                          )}
                        >
                          <span className="truncate">{label}</span>
                          {isSelected && (
                            <Check className="size-3.5 shrink-0 text-[#FD640F]" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>
          </div>

          {/* Horizontally scrollable bars — prevents clipping on mobile */}
          <div className="mt-5 -mx-1 overflow-x-auto overscroll-x-contain pb-1 [scrollbar-width:thin]">
            <div className="flex min-h-[190px] w-max min-w-full items-end gap-3 px-1 sm:min-h-[210px] sm:gap-4">
              {(activePeriod?.bars ?? []).map((bar) => {
                const heightPx = Math.max(
                  16,
                  Math.round((bar.amountValue / maxBarValue) * CHART_MAX_BAR_PX),
                );
                const label = isBangla && bar.labelBn ? bar.labelBn : bar.label;
                const amount =
                  isBangla && bar.amountLabelBn ? bar.amountLabelBn : bar.amountLabel;

                return (
                  <div
                    key={bar.id}
                    className="flex w-[56px] shrink-0 flex-col items-center justify-end gap-1.5 sm:w-[60px]"
                  >
                    <span
                      className="font-plus-jakarta-sans w-full truncate text-center text-[9px] font-normal leading-tight text-[#121212] sm:text-[10px]"
                      title={label}
                    >
                      {label}
                    </span>
                    <div
                      className="w-10 rounded-t-[7px] rounded-b-[2px] bg-[#FD640F] transition-[height] duration-300 sm:w-[48px]"
                      style={{ height: `${heightPx}px` }}
                      title={`${label}: ${amount}`}
                    />
                    <span className="font-plus-jakarta-sans w-full truncate text-center text-[9px] font-bold leading-tight text-[#121212] tabular-nums sm:text-[10px]">
                      {amount}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Next payout card */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-2xs sm:p-[22px] xl:col-span-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex flex-col gap-1">
              <h2 className="font-manrope text-base font-medium text-[#121212] sm:text-lg">
                {t("nextPayoutHeading")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
                {t("nextPayoutSubtitle")}
              </p>
            </div>
            <span className="inline-flex shrink-0 items-center rounded-[20px] bg-[#FFF3EB] px-2.5 py-1 font-plus-jakarta-sans text-[10px] font-bold leading-tight text-[#DF5000]">
              {isBangla && initialData.nextPayout.statusLabelBn
                ? initialData.nextPayout.statusLabelBn
                : initialData.nextPayout.statusLabel}
            </span>
          </div>

          <div className="mt-8 flex flex-1 flex-col items-center text-center">
            <p className="font-plus-jakarta-sans text-sm text-[#6D6F78]">
              {t("estimatedAmount")}
            </p>
            {/* // FIGMA-DEVIATION: scaled payout amount from 32px to 24-28px for dashboard proportions */}
            <p className="font-manrope mt-2 text-2xl font-extrabold text-[#121212] tabular-nums sm:text-[28px]">
              {isBangla && initialData.nextPayout.estimatedAmountBn
                ? initialData.nextPayout.estimatedAmountBn
                : initialData.nextPayout.estimatedAmount}
            </p>
            <p className="font-plus-jakarta-sans mt-2 text-sm text-[#6D6F78] sm:text-base">
              {isBangla && initialData.nextPayout.expectedByBn
                ? initialData.nextPayout.expectedByBn
                : initialData.nextPayout.expectedBy}
            </p>

            <div className="mt-5 w-full max-w-[283px]">
              <div
                className="h-1.5 w-full overflow-hidden rounded-[10px] bg-[#EEEEEE]"
                role="progressbar"
                aria-valuenow={initialData.nextPayout.progressPercent}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-[10px] bg-[#FD640F] transition-all duration-300"
                  style={{ width: `${initialData.nextPayout.progressPercent}%` }}
                />
              </div>
              <p className="font-plus-jakarta-sans mt-3 text-xs leading-5 text-[#6D6F78]">
                {t("payoutNote")}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 4. Payment History */}
      <div className="flex w-full flex-col gap-5 sm:gap-6">
        {/* // FIGMA-DEVIATION: scaled Payment History heading from 40px to portal title scale */}
        <h2 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
          {t("historyHeading")}
        </h2>

        <div
          id="instructor-earnings-table-top"
          className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs scroll-mt-6"
        >
          {paginatedPayments.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[720px] lg:min-w-full border-collapse text-left">
                <thead className="bg-white">
                  <tr>
                    <th
                      scope="col"
                      className="py-3 pl-4 pr-3 sm:pl-5 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.date")}
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.type")}
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.accountType")}
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.accountNumber")}
                    </th>
                    <th
                      scope="col"
                      className="py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.amount")}
                    </th>
                    <th
                      scope="col"
                      className="py-3 pl-3 pr-4 sm:pr-5 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.status")}
                    </th>
                  </tr>
                </thead>
                {/* // FIGMA-DEVIATION: table body uses My Students font scale (13px/14px), not Figma 16–18px */}
                <tbody>
                  {paginatedPayments.map((item, index) => {
                    const absoluteIndex = (safePage - 1) * pageSize + index;
                    const isAlt = absoluteIndex % 2 === 0;
                    return (
                      <tr
                        key={item.id}
                        className={cn(
                          "transition-colors",
                          isAlt ? "bg-[#FEF5E7]" : "bg-white",
                        )}
                      >
                        <td className="py-3 sm:py-3.5 pl-4 pr-3 sm:pl-5 align-middle font-plus-jakarta-sans text-[13px] sm:text-sm font-normal text-black whitespace-nowrap">
                          {getPaymentField(item, "date", "dateBn")}
                        </td>
                        <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal text-black">
                          {getPaymentField(item, "type", "typeBn")}
                        </td>
                        <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal text-black">
                          {getPaymentField(item, "accountType", "accountTypeBn")}
                        </td>
                        <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal text-black whitespace-nowrap">
                          {item.accountNumber}
                        </td>
                        <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal text-black tabular-nums whitespace-nowrap">
                          {getPaymentField(item, "amount", "amountBn")}
                        </td>
                        <td
                          className={cn(
                            "py-3 sm:py-3.5 pl-3 pr-4 sm:pr-5 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal whitespace-nowrap",
                            statusClassName(item.statusTone),
                          )}
                        >
                          {getPaymentField(item, "statusLabel", "statusLabelBn")}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <Wallet className="size-10 text-neutral-300 mb-3" />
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
                  scrollToId="instructor-earnings-table-top"
                  onPageChange={setCurrentPage}
                  className="w-full sm:w-auto"
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* 5. Withdraw Funds Modal */}
      {isWithdrawOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/45 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="withdraw-funds-modal-title"
          onClick={closeWithdrawModal}
        >
          <form
            className="flex w-full max-w-[420px] flex-col gap-5 rounded-[16px] border border-[#E9E9EC] bg-white p-6 sm:p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleWithdrawSubmit}
          >
            <div className="flex items-center justify-between gap-4">
              <h2
                id="withdraw-funds-modal-title"
                className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
              >
                {t("withdrawModal.title")}
              </h2>
              <button
                type="button"
                onClick={closeWithdrawModal}
                aria-label={t("withdrawModal.closeAria")}
                className="flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F0F0F0] text-[#121212] transition-colors hover:bg-neutral-300"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-2">
                <label
                  htmlFor="withdraw-amount"
                  className="font-plus-jakarta-sans text-sm font-semibold text-[#121212]"
                >
                  {t("withdrawModal.amountLabel")}
                </label>
                <input
                  id="withdraw-amount"
                  type="text"
                  inputMode="decimal"
                  value={withdrawAmount}
                  onChange={(e) => setWithdrawAmount(e.target.value)}
                  placeholder={t("withdrawModal.amountPlaceholder")}
                  autoComplete="off"
                  className="h-11 w-full rounded-[10px] border border-[#E0E0E0] bg-white px-3.5 font-plus-jakarta-sans text-sm text-[#121212] placeholder:text-[#9B9B9F] focus:border-[#FD640F] focus:outline-none focus:ring-2 focus:ring-[#FD640F]/15"
                />
              </div>

              <div className="flex flex-col gap-2">
                <label
                  htmlFor="withdraw-bkash"
                  className="font-plus-jakarta-sans text-sm font-semibold text-[#121212]"
                >
                  {t("withdrawModal.bkashLabel")}
                </label>
                <input
                  id="withdraw-bkash"
                  type="text"
                  inputMode="tel"
                  value={bkashNumber}
                  onChange={(e) => setBkashNumber(e.target.value)}
                  placeholder={t("withdrawModal.bkashPlaceholder")}
                  autoComplete="off"
                  className="h-11 w-full rounded-[10px] border border-[#E0E0E0] bg-white px-3.5 font-plus-jakarta-sans text-sm text-[#121212] placeholder:text-[#9B9B9F] focus:border-[#FD640F] focus:outline-none focus:ring-2 focus:ring-[#FD640F]/15"
                />
              </div>
            </div>

            <div className="mt-1 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={closeWithdrawModal}
                className="inline-flex h-10 min-w-[110px] cursor-pointer items-center justify-center rounded-[10px] border border-[#FD640F] bg-white px-5 font-plus-jakarta-sans text-sm font-semibold text-[#121212] transition-colors hover:bg-[#FFF2EB]"
              >
                {t("withdrawModal.cancel")}
              </button>
              <Button
                type="submit"
                variant="primary"
                className="h-10 min-w-[110px] rounded-[10px] px-5 font-plus-jakarta-sans text-sm font-bold shadow-none"
              >
                {t("withdrawModal.submit")}
              </Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}

export default InstructorEarningsView;
