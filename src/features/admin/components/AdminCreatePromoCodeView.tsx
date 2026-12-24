"use client";

import { ArrowLeft, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { DatePicker } from "@/components/ui/DatePicker";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import {
  ADMIN_PROMO_CATEGORY_OPTIONS,
  ADMIN_PROMO_COURSE_OPTIONS,
} from "../mocks/adminPromoCodesMockData";
import type { AdminPromoDiscountType } from "../types";

const FIELD_LABEL = "font-plus-jakarta-sans text-xs font-medium text-[#1F2937]";
const FIELD_CONTROL =
  "font-plus-jakarta-sans h-10 w-full rounded-[8px] border border-[#C0C0C0] bg-white px-3 text-sm text-[#374151] outline-none placeholder:text-[#9CA3AF] focus:border-[#FD640F]";

const DISCOUNT_TYPES: AdminPromoDiscountType[] = ["percentage", "fixed"];

export interface AdminCreatePromoCodeViewProps {
  className?: string;
}

/**
 * Create Promo Code form — back link, Promo Code, Discount Type toggle,
 * Expiry Date (shared DatePicker) + Discount Value, Applicable Category select,
 * Applicable Course select with removable chips.
 * LAYOUT: Back link → heading → stacked fields (full width).
 * NOTE: No save action in design yet; state is local to the form.
 */
export function AdminCreatePromoCodeView({
  className,
}: AdminCreatePromoCodeViewProps) {
  const t = useTranslations("adminPromoCodes.form");

  const [code, setCode] = useState("");
  const [discountType, setDiscountType] =
    useState<AdminPromoDiscountType>("percentage");
  const [expiryDate, setExpiryDate] = useState("");
  const [discountValue, setDiscountValue] = useState("");
  const [category, setCategory] = useState("");
  const [courses, setCourses] = useState<string[]>([]);

  const valueSuffix = discountType === "percentage" ? "%" : "$";

  const addCourse = (course: string) => {
    if (!course || courses.includes(course)) return;
    setCourses((prev) => [...prev, course]);
  };

  const removeCourse = (course: string) => {
    setCourses((prev) => prev.filter((item) => item !== course));
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <Link
        href="/admin/dashboard/promo-codes"
        className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[#FD640F] transition-colors hover:text-[#ea580c]"
      >
        <ArrowLeft className="size-3.5" aria-hidden="true" />
        <span>{t("back")}</span>
      </Link>

      <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
        {t("heading")}
      </h1>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="promo-code" className={FIELD_LABEL}>
            {t("promoCodeLabel")}
          </label>
          <input
            id="promo-code"
            type="text"
            value={code}
            onChange={(event) => setCode(event.target.value)}
            placeholder={t("promoCodePlaceholder")}
            className={FIELD_CONTROL}
          />
        </div>

        <div className="flex flex-col gap-1.5">
          <span className={FIELD_LABEL}>{t("discountTypeLabel")}</span>
          <div className="grid grid-cols-2 gap-3">
            {DISCOUNT_TYPES.map((type) => {
              const isSelected = discountType === type;
              return (
                <button
                  key={type}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setDiscountType(type)}
                  className={cn(
                    "font-plus-jakarta-sans h-10 cursor-pointer rounded-[8px] border text-sm font-medium transition-colors",
                    isSelected
                      ? "border-[#FD640F] bg-[#FFF2EB] text-[#FD640F]"
                      : "border-[#E8E9ED] bg-white text-[#374151] hover:border-[#FD640F]/50",
                  )}
                >
                  {t(
                    type === "percentage"
                      ? "discountTypePercentage"
                      : "discountTypeFixed",
                  )}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 sm:gap-4">
          <div className="flex flex-col gap-1.5">
            <span className={FIELD_LABEL}>{t("expiryLabel")}</span>
            <DatePicker
              id="promo-expiry"
              aria-label={t("expiryLabel")}
              value={expiryDate}
              onChange={setExpiryDate}
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <label htmlFor="promo-discount-value" className={FIELD_LABEL}>
              {t("discountValueLabel")}
            </label>
            <div className="relative">
              <input
                id="promo-discount-value"
                type="number"
                min={0}
                value={discountValue}
                onChange={(event) => setDiscountValue(event.target.value)}
                placeholder={t("discountValuePlaceholder")}
                className={cn(FIELD_CONTROL, "pr-9")}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 text-sm text-[#6B7280]"
              >
                {valueSuffix}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label htmlFor="promo-category" className={FIELD_LABEL}>
            {t("categoryLabel")}
          </label>
          <select
            id="promo-category"
            value={category}
            onChange={(event) => setCategory(event.target.value)}
            className={cn(FIELD_CONTROL, "cursor-pointer")}
          >
            <option value="" disabled>
              {t("categoryPlaceholder")}
            </option>
            {ADMIN_PROMO_CATEGORY_OPTIONS.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <div className="flex flex-col gap-1.5">
            <label htmlFor="promo-course" className={FIELD_LABEL}>
              {t("courseLabel")}
            </label>
            <select
              id="promo-course"
              value=""
              onChange={(event) => addCourse(event.target.value)}
              className={cn(FIELD_CONTROL, "cursor-pointer")}
            >
              <option value="" disabled>
                {t("coursePlaceholder")}
              </option>
              {ADMIN_PROMO_COURSE_OPTIONS.map((option) => (
                <option key={option} value={option} disabled={courses.includes(option)}>
                  {option}
                </option>
              ))}
            </select>
          </div>

          {courses.length > 0 ? (
            <ul className="flex flex-wrap gap-2">
              {courses.map((course) => (
                <li
                  key={course}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#EEF0F3] px-2.5 py-1 text-xs text-[#374151]"
                >
                  <span>{course}</span>
                  <button
                    type="button"
                    aria-label={t("removeCourse", { name: course })}
                    onClick={() => removeCourse(course)}
                    className="inline-flex size-4 cursor-pointer items-center justify-center rounded-full text-[#6B7280] transition-colors hover:text-[#121212]"
                  >
                    <X className="size-3" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export default AdminCreatePromoCodeView;
