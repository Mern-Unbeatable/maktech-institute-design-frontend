"use client";

import { CalendarDays, Mail, Phone } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { DataTable, type DataTableColumn } from "@/components/common/DataTable";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import type {
  AdminAffiliateDetailsDto,
  AdminAffiliateReferralCourseDto,
} from "../types";

const PERCENT_OPTIONS = [0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50] as const;

export interface AdminAffiliateDetailsViewProps {
  data: AdminAffiliateDetailsDto;
  className?: string;
}

/**
 * Admin Affiliate Details — heading, profile row (name + promo pill, email / phone / joined),
 * Discount & Commission selects, and a Referral Details table (DataTable).
 * LAYOUT: Header → profile row (left) + selects (right) → Referral Details table.
 */
export function AdminAffiliateDetailsView({
  data,
  className,
}: AdminAffiliateDetailsViewProps) {
  const t = useTranslations("adminAffiliates");
  const tDetails = useTranslations("adminAffiliates.details");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [discountPercent, setDiscountPercent] = useState(data.discountPercent);
  const [commissionPercent, setCommissionPercent] = useState(
    data.commissionPercent,
  );

  const formatNumber = (value: number | string): string => {
    const raw = String(value);
    if (!isBangla) return raw;
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return raw.replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const name = isBangla && data.nameBn ? data.nameBn : data.name;
  const joined =
    isBangla && data.joinedLabelBn ? data.joinedLabelBn : data.joinedLabel;

  const columns: DataTableColumn<AdminAffiliateReferralCourseDto>[] = [
    {
      id: "course",
      header: tDetails("columns.courseName"),
      emphasis: "primary",
      nowrap: true,
      cell: (course) =>
        isBangla && course.nameBn ? course.nameBn : course.name,
    },
    {
      id: "price",
      header: tDetails("columns.price"),
      nowrap: true,
      cell: (course) => `৳${formatNumber(course.price)}`,
    },
    {
      id: "discount",
      header: tDetails("columns.discount"),
      cell: (course) => `${formatNumber(course.discountPercent)}%`,
    },
    {
      id: "commission",
      header: tDetails("columns.commission"),
      cell: (course) => `৳${formatNumber(course.commission)}`,
    },
  ];

  const percentSelects = [
    {
      id: "discount",
      label: tDetails("discountLabel"),
      value: discountPercent,
      onChange: setDiscountPercent,
    },
    {
      id: "commission",
      label: tDetails("commissionLabel"),
      value: commissionPercent,
      onChange: setCommissionPercent,
    },
  ] as const;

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

      <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex min-w-0 flex-col gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-manrope text-lg font-bold text-neutral-900 sm:text-xl">
              {name}
            </h2>
            <Badge variant="action" className="text-[11px]">
              {data.promoName}
            </Badge>
          </div>

          <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-neutral-900">
            <span className="inline-flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-neutral-500" aria-hidden="true" />
              {data.email}
            </span>
            <span className="inline-flex items-center gap-2">
              <Phone className="size-4 shrink-0 text-neutral-500" aria-hidden="true" />
              {data.phone}
            </span>
            <span className="inline-flex items-center gap-2">
              <CalendarDays
                className="size-4 shrink-0 text-neutral-500"
                aria-hidden="true"
              />
              <span>
                <span className="text-neutral-500">{tDetails("joined")} </span>
                {joined}
              </span>
            </span>
          </div>
        </div>

        <div className="flex shrink-0 items-end gap-4">
          {percentSelects.map((select) => (
            <label key={select.id} className="flex flex-col gap-1.5">
              <span className="text-xs font-medium text-neutral-500">
                {select.label}
              </span>
              <select
                value={select.value}
                onChange={(e) => select.onChange(Number(e.target.value))}
                className="font-plus-jakarta-sans h-10 w-28 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#121212] outline-none"
              >
                {PERCENT_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {formatNumber(option)}%
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      </div>

      <div className="flex flex-col gap-3">
        <h3 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
          {tDetails("referralDetails")}
        </h3>
        <DataTable
          ariaLabel={tDetails("referralDetails")}
          columns={columns}
          rows={data.referralCourses}
          getRowKey={(course) => course.id}
          tableClassName="min-w-0"
          emptyState={
            <div className="flex flex-col items-center justify-center p-12 text-center">
              <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
                {tDetails("emptyTitle")}
              </p>
              <p className="font-plus-jakarta-sans mt-1 text-xs text-neutral-500">
                {tDetails("emptyDescription")}
              </p>
            </div>
          }
        />
      </div>
    </div>
  );
}

export default AdminAffiliateDetailsView;
