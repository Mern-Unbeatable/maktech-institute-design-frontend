"use client";

import { Tag, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useId } from "react";

import { cn } from "@/lib/utils/cn";

import type { AdminManagedPromoCodeDto, AdminPromoCodeStatus } from "../types";

const STATUS_OPTIONS: AdminPromoCodeStatus[] = ["active", "disabled", "expired"];

const STATUS_LABEL_KEY = {
  active: "actions.setActive",
  disabled: "actions.setDisabled",
  expired: "actions.setExpired",
} as const;

export interface AdminPromoCodeDetailsModalProps {
  /** Promo to show; the modal renders nothing when null */
  promo: AdminManagedPromoCodeDto | null;
  onClose: () => void;
  onStatusChange: (id: string, status: AdminPromoCodeStatus) => void;
  className?: string;
}

/**
 * Promo Code Details modal — read-only summary (name, type, value, expiry, category,
 * courses) plus "Update Order Status" toggles that change the promo's status.
 * LAYOUT: Blur overlay → white card (header with close / body rows / course chips / status toggles).
 */
export function AdminPromoCodeDetailsModal({
  promo,
  onClose,
  onStatusChange,
  className,
}: AdminPromoCodeDetailsModalProps) {
  const t = useTranslations("adminPromoCodes");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const titleId = useId();

  useEffect(() => {
    if (!promo) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [promo, onClose]);

  if (!promo) return null;

  const formatNumber = (num: number): string => {
    const raw = String(num);
    if (!isBangla) return raw;
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return raw.replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  // Calendar dates (yyyy-mm-dd) are formatted in UTC to avoid day shifts.
  const expiryText = new Intl.DateTimeFormat(isBangla ? "bn-BD" : "en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(promo.expiryDate));

  const discountValueText =
    promo.discountType === "percentage"
      ? `${formatNumber(promo.discountValue)}%`
      : `$${formatNumber(promo.discountValue)}`;

  const rows = [
    {
      id: "discountType",
      label: t("details.labels.discountType"),
      value: t(`discountType.${promo.discountType}`),
    },
    {
      id: "discountValue",
      label: t("details.labels.discountValue"),
      value: discountValueText,
    },
    {
      id: "expiryDate",
      label: t("details.labels.expiryDate"),
      value: expiryText,
    },
    {
      id: "applicableCategory",
      label: t("details.labels.applicableCategory"),
      value: promo.applicableCategory,
    },
  ];

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,24,39,0.64)] p-4 backdrop-blur-[3px]",
        className,
      )}
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex w-full max-w-md flex-col overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 px-5 pt-5 pb-4 sm:px-6">
          <h2
            id={titleId}
            className="font-manrope text-lg font-bold tracking-tight text-[#121212]"
          >
            {t("details.title")}
          </h2>
          <button
            type="button"
            aria-label={t("details.close")}
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[6px] text-[#9CA3AF] transition-colors hover:bg-neutral-50 hover:text-[#6B7280]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-5 px-5 pb-6 sm:px-6">
          <div className="flex flex-col gap-1">
            <p className="font-plus-jakarta-sans inline-flex items-center gap-1.5 text-xs text-[#6B7280]">
              <Tag className="size-3.5" aria-hidden="true" />
              <span>{t("details.labels.promoCodeName")}</span>
            </p>
            <p className="font-manrope text-lg font-bold text-[#121212]">
              {promo.name}
            </p>
          </div>

          <dl className="font-plus-jakarta-sans flex flex-col gap-3 text-sm">
            {rows.map((row) => (
              <div
                key={row.id}
                className="flex items-center justify-between gap-4"
              >
                <dt className="text-[#6B7280]">{row.label}</dt>
                <dd className="font-medium text-right text-[#121212]">
                  {row.value}
                </dd>
              </div>
            ))}
          </dl>

          <div className="flex flex-col gap-2">
            <p className="font-plus-jakarta-sans text-sm text-[#6B7280]">
              {t("details.labels.applicableCourse")}
            </p>
            <ul className="flex flex-wrap gap-2">
              {promo.applicableCourses.map((course) => (
                <li
                  key={course}
                  className="font-plus-jakarta-sans inline-flex items-center gap-1.5 rounded-full bg-[#EEF0F3] px-2.5 py-1 text-xs text-[#374151]"
                >
                  <span>{course}</span>
                  <X className="size-3 text-[#6B7280]" aria-hidden="true" />
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2.5">
            <p className="font-plus-jakarta-sans text-sm font-semibold text-[#121212]">
              {t("details.updateStatus")}
            </p>
            <div className="flex flex-wrap gap-2">
              {STATUS_OPTIONS.map((status) => {
                const isSelected = promo.status === status;
                return (
                  <button
                    key={status}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onStatusChange(promo.id, status)}
                    className={cn(
                      "font-plus-jakarta-sans h-9 cursor-pointer rounded-[6px] px-4 text-xs font-semibold transition-colors",
                      isSelected
                        ? "bg-[#FD640F] text-white"
                        : "bg-[#FFF2EB] text-[#121212] hover:bg-[#FFE6D8]",
                    )}
                  >
                    {t(STATUS_LABEL_KEY[status])}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPromoCodeDetailsModal;
