"use client";

import {
  CheckCircle2,
  Clock,
  Copy,
  HandCoins,
  UserPlus,
  Wallet,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState, type ReactNode } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import { AFFILIATE_PAYMENTS_EARNINGS_MOCK_DATA } from "../mocks/affiliatePaymentsEarningsMockData";
import type {
  AffiliateEarningsMetricIcon,
  AffiliatePaymentsEarningsPageDataDto,
  AffiliateWithdrawalRowDto,
  AffiliateWithdrawalStatus,
} from "../types/paymentsEarnings";

import {
  AffiliateWithdrawModal,
  type AffiliateWithdrawFormValues,
} from "./AffiliateWithdrawModal";

const ITEMS_PER_PAGE = 7;
const TABLE_TOP_ID = "affiliate-withdrawal-history-top";

export interface AffiliatePaymentsEarningsViewProps {
  data?: AffiliatePaymentsEarningsPageDataDto;
  className?: string;
}

function MetricIcon({
  name,
  className,
}: {
  name: AffiliateEarningsMetricIcon;
  className?: string;
}) {
  switch (name) {
    case "Available":
      return <HandCoins className={className} aria-hidden />;
    case "Clock":
      return <Clock className={className} aria-hidden />;
    case "Withdrawn":
      return <CheckCircle2 className={className} aria-hidden />;
    case "Referrals":
      return <UserPlus className={className} aria-hidden />;
    case "Wallet":
    default:
      return <Wallet className={className} aria-hidden />;
  }
}

function PaymentMethodCell({
  method,
  label,
}: {
  method: AffiliateWithdrawalRowDto["paymentMethod"];
  label: string;
}) {
  const isBkash = method === "bkash";
  return (
    <div className="inline-flex items-center gap-2.5">
      <span
        className={cn(
          "inline-flex size-[22px] shrink-0 items-center justify-center rounded-[6px] font-plus-jakarta-sans text-[9px] font-extrabold text-white",
          isBkash ? "bg-[#DF1B62]" : "bg-[#F15A24]",
        )}
        aria-hidden
      >
        {isBkash ? "b" : "N"}
      </span>
      <span className="text-[#575451]">{label}</span>
    </div>
  );
}

function StatusPill({
  status,
  label,
}: {
  status: AffiliateWithdrawalStatus;
  label: string;
}) {
  const styles: Record<
    AffiliateWithdrawalStatus,
    { wrap: string; dot: string; text: string }
  > = {
    paid: {
      wrap: "bg-[#EDF8FF]",
      dot: "bg-[#1875A4]",
      text: "text-[#1875A4]",
    },
    rejected: {
      wrap: "bg-[#FFF0F0]",
      dot: "bg-[#D54848]",
      text: "text-[#D54848]",
    },
    pending: {
      wrap: "bg-[#FFF6E5]",
      dot: "bg-[#B76A08]",
      text: "text-[#B76A08]",
    },
  };
  const tone = styles[status];

  return (
    <span
      className={cn(
        "inline-flex h-[22px] items-center gap-1.5 rounded-full px-1.5 font-plus-jakarta-sans text-[10px] font-bold sm:text-[11px]",
        tone.wrap,
        tone.text,
      )}
    >
      <span className={cn("size-1.5 shrink-0 rounded-full", tone.dot)} aria-hidden />
      {label}
    </span>
  );
}

/**
 * Affiliate Payments & Earnings — header (promo chip + Withdraw), 5 KPI cards,
 * Withdrawal History via common DataTable (7/page).
 * Typography scaled to admin instructor-requests / dashboard portal sizes (not Figma 40/20/32).
 * LAYOUT: Header → KPI grid → History card + DataTable.
 */
export function AffiliatePaymentsEarningsView({
  data = AFFILIATE_PAYMENTS_EARNINGS_MOCK_DATA,
  className,
}: AffiliatePaymentsEarningsViewProps) {
  const t = useTranslations("affiliatePaymentsEarnings");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [currentPage, setCurrentPage] = useState(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isWithdrawOpen, setIsWithdrawOpen] = useState(false);
  const [withdrawals, setWithdrawals] = useState(data.withdrawals);

  const showToast = (message: string) => {
    setToastMessage(message);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const handleCopyPromo = async () => {
    try {
      await navigator.clipboard.writeText(data.promoCode);
      showToast(t("copiedToast"));
    } catch {
      showToast(t("copyFailedToast"));
    }
  };

  const closeWithdrawModal = () => setIsWithdrawOpen(false);

  const handleWithdrawSubmit = (values: AffiliateWithdrawFormValues) => {
    const formattedAmount = `৳${values.amount.toLocaleString("en-US")}`;
    const today = new Date();
    const dateEn = today.toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
    const isBkash = values.paymentMethod === "bkash";

    const newRow: AffiliateWithdrawalRowDto = {
      id: `wd-${Date.now()}`,
      withdrawalId: `WD-${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}${String(today.getDate()).padStart(2, "0")}`,
      paymentMethod: values.paymentMethod,
      paymentMethodLabel: isBkash ? "bKash" : "Nagad",
      paymentMethodLabelBn: isBkash ? "বিকাশ" : "নগদ",
      accountNumber: values.accountNumber,
      amount: formattedAmount,
      amountBn: formattedAmount,
      requestDate: dateEn,
      requestDateBn: dateEn,
      status: "pending",
      statusLabel: "Pending",
      statusLabelBn: "পেন্ডিং",
    };

    setWithdrawals((prev) => [newRow, ...prev]);
    setCurrentPage(1);
    closeWithdrawModal();
    showToast(t("withdrawToast"));
  };

  const totalCount = withdrawals.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const pageRows = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return withdrawals.slice(start, start + ITEMS_PER_PAGE);
  }, [withdrawals, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const columns: DataTableColumn<AffiliateWithdrawalRowDto>[] = [
    {
      id: "withdrawalId",
      header: t("columns.withdrawalId"),
      emphasis: "primary",
      nowrap: true,
      cell: (row) => row.withdrawalId,
    },
    {
      id: "paymentMethod",
      header: t("columns.paymentMethod"),
      emphasis: "none",
      nowrap: true,
      cell: (row) => (
        <PaymentMethodCell
          method={row.paymentMethod}
          label={
            isBangla ? row.paymentMethodLabelBn : row.paymentMethodLabel
          }
        />
      ),
    },
    {
      id: "accountNumber",
      header: t("columns.accountNumber"),
      nowrap: true,
      cell: (row) => row.accountNumber,
    },
    {
      id: "amount",
      header: t("columns.requestedAmount"),
      emphasis: "primary",
      nowrap: true,
      cell: (row) => (isBangla ? row.amountBn : row.amount),
    },
    {
      id: "requestDate",
      header: t("columns.requestDate"),
      nowrap: true,
      cell: (row) => (isBangla ? row.requestDateBn : row.requestDate),
    },
    {
      id: "status",
      header: t("columns.status"),
      emphasis: "none",
      nowrap: true,
      cell: (row) => (
        <StatusPill
          status={row.status}
          label={isBangla ? row.statusLabelBn : row.statusLabel}
        />
      ),
    },
  ];

  const emptyState: ReactNode = (
    <p className="font-plus-jakarta-sans py-8 text-center text-sm text-neutral-500">
      {t("emptyState")}
    </p>
  );

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      {toastMessage ? (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:text-sm animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      ) : null}

      {/* Header — sizing matches admin instructor-requests */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
        <div className="flex min-w-0 flex-col gap-1">
          {/* // FIGMA-DEVIATION: Figma 40/20 → dashboard portal text-xl/2xl + text-xs/sm */}
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
          <div className="inline-flex items-center gap-2 rounded-[10px] bg-[#FFF1E8] py-2 pr-2 pl-3 outline-1 outline-[#FFD8C1] -outline-offset-1">
            <span className="font-plus-jakarta-sans text-[10px] font-normal uppercase tracking-[0.06em] text-[#9C511F] sm:text-[11px]">
              {t("promoCodeLabel")}
            </span>
            <span className="font-plus-jakarta-sans text-sm font-bold tracking-wide text-[#DC4F00]">
              {data.promoCode}
            </span>
            <button
              type="button"
              onClick={handleCopyPromo}
              aria-label={t("copyPromoAria")}
              className="inline-flex size-7 cursor-pointer items-center justify-center rounded-[7px] bg-white text-[#FD640F] transition-colors hover:bg-[#FFF8F4]"
            >
              <Copy className="size-3.5" aria-hidden />
            </button>
          </div>

          <Button
            type="button"
            variant="primary"
            onClick={() => setIsWithdrawOpen(true)}
            className="h-[39px] rounded-[9px] border-transparent px-5 font-plus-jakarta-sans text-[13px] font-bold shadow-[0px_5px_13px_rgba(253,100,15,0.18)]"
          >
            {t("withdrawNow")}
          </Button>
        </div>
      </div>

      {/* KPI strip — 5 metrics */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-5">
        {data.metrics.map((metric) => (
          <div
            key={metric.id}
            className="relative flex flex-col rounded-[16px] border border-[#E9E7E3] bg-white p-4 shadow-2xs sm:p-[19px]"
          >
            <span className="font-plus-jakarta-sans pr-10 text-[11px] font-semibold uppercase tracking-[0.04em] text-[#6D6E72] sm:text-xs">
              {isBangla ? metric.labelBn : metric.label}
            </span>
            {/* // FIGMA-DEVIATION: Figma 32 → portal text-xl / sm:text-2xl */}
            <span className="font-manrope mt-2.5 text-xl font-extrabold tabular-nums text-[#121212] sm:mt-3.5 sm:text-2xl">
              {isBangla ? metric.valueBn : metric.value}
            </span>
            <div
              className="absolute top-[18px] right-[18px] flex size-9 items-center justify-center rounded-[10px]"
              style={{ backgroundColor: metric.iconBg, color: metric.iconColor }}
            >
              <MetricIcon name={metric.iconName} className="size-4 sm:size-5" />
            </div>
          </div>
        ))}
      </div>

      {/* Withdrawal History */}
      <div id={TABLE_TOP_ID} className="scroll-mt-6 flex flex-col gap-4 sm:gap-5">
        <div className="flex flex-col gap-1">
          <h2 className="font-manrope text-base font-bold text-[#121212] sm:text-lg">
            {t("historyHeading")}
          </h2>
          <p className="font-plus-jakarta-sans text-xs text-[#6D6E72] sm:text-sm">
            {t("historySubtitle")}
          </p>
        </div>

        <DataTable
          columns={columns}
          rows={pageRows}
          getRowKey={(row) => row.id}
          ariaLabel={t("historyHeading")}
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
          tableClassName="min-w-[720px]"
        />
      </div>

      <AffiliateWithdrawModal
        open={isWithdrawOpen}
        onClose={closeWithdrawModal}
        onSubmit={handleWithdrawSubmit}
      />
    </div>
  );
}
