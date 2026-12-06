"use client";

import { useLocale, useTranslations } from "next-intl";
import { useMemo } from "react";
import { Cell, Pie, PieChart, ResponsiveContainer } from "recharts";

import { cn } from "@/lib/utils/cn";

import type { AdminCourseTypeSliceDto } from "../types";

export interface AdminCourseTypeCardProps {
  /** Course-type shares (percent) rendered as the donut and legend. */
  slices: AdminCourseTypeSliceDto[];
  /** Centre value shown inside the donut, e.g. "18.4K". */
  paidEnrollmentsValue: string;
  className?: string;
}

/**
 * "Course type distribution" card — Recharts donut with a centre total, plus a colour legend
 * with percentages. Shared by the admin overview and analytics pages.
 * LAYOUT: White `rounded-[14px]` card → heading block → donut (`h-[168px]`, max 200px) → legend list.
 */
export function AdminCourseTypeCard({ slices, paidEnrollmentsValue, className }: AdminCourseTypeCardProps) {
  const t = useTranslations("adminDashboard");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const chartData = useMemo(
    () =>
      slices.map((slice) => ({
        id: slice.id,
        name: isBangla && slice.labelBn ? slice.labelBn : slice.label,
        value: slice.percent,
        color: slice.color,
      })),
    [slices, isBangla],
  );

  return (
    <section
      aria-labelledby="admin-course-type-heading"
      className={cn(
        "flex min-w-0 flex-col overflow-hidden rounded-[14px] border border-[#E9E9EC] bg-white shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)]",
        className,
      )}
    >
      <div className="border-b border-[#EFEDEF] px-4 py-4 sm:px-5">
        <h2
          id="admin-course-type-heading"
          className="font-manrope text-sm font-semibold text-[#121212] sm:text-base"
        >
          {t("courseTypes.heading")}
        </h2>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
          {t("courseTypes.description")}
        </p>
      </div>

      <div className="relative mx-auto my-2 h-42 w-full max-w-50">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius={48}
              outerRadius={74}
              stroke="#262626"
              strokeWidth={1.2}
              paddingAngle={1}
            >
              {chartData.map((slice) => (
                <Cell key={slice.id} fill={slice.color} />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
          <span className="font-plus-jakarta-sans text-[10px] text-[#888888]">
            {t("courseTypes.paidLabel")}
          </span>
          <span className="font-manrope text-base font-bold text-[#121212]">
            {paidEnrollmentsValue}
          </span>
        </div>
      </div>

      <ul className="flex flex-col gap-0.5 px-4 pb-4 sm:px-5">
        {slices.map((slice) => (
          <li key={slice.id} className="flex items-center gap-2 py-1.5">
            <span
              className="size-2 shrink-0 rounded-xs"
              style={{ backgroundColor: slice.color }}
              aria-hidden="true"
            />
            <span className="font-plus-jakarta-sans flex-1 text-xs text-[#666666] sm:text-sm">
              {isBangla && slice.labelBn ? slice.labelBn : slice.label}
            </span>
            <span className="font-manrope text-[10px] font-bold text-[#121212] sm:text-xs">
              {slice.percent}%
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}
