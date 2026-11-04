"use client";

import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import type { CourseDetailsDto } from "@/features/courses/types";
import { cn } from "@/lib/utils/cn";

export interface CourseStickyCardProps {
  course: CourseDetailsDto;
  className?: string;
}

const DEFAULT_CHECKLIST = [
  "7-Month Study Plan",
  "Everything About Facebook Ads",
  "Google Ads",
  "Web Analytics & Server-Side Tracking",
  "Other Social Media Marketing Strategies",
  "SEO (Search Engine Optimization)",
  "Freelancing Guidelines at the End of Each Module",
  "Ongoing Support Until You Start Earning",
];

/**
 * Sticky Enrollment Card matching Figma specification:
 * - Top 16:9 course image
 * - Price row with promo code
 * - 2-column checklist with green checkmarks
 * - Orange & Black dual action CTAs
 * - Sticky pinned at top-24 on desktop
 */
export function CourseStickyCard({ course, className }: CourseStickyCardProps) {
  const t = useTranslations("courseDetails");

  const promoCode = course.promoCode ?? "Ismail";
  const promoDiscount = course.promoDiscountText ?? "40%";
  const checklist = course.stickyChecklist ?? DEFAULT_CHECKLIST;

  return (
    <div
      className={cn(
        "rounded-[16px] border border-neutral-200/90 bg-[#FAF8F5] p-5 sm:p-6 shadow-sm",
        "sticky top-24 self-start font-plus-jakarta-sans transition-all",
        className,
      )}
    >
      {/* Top Banner Image */}
      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[12px] bg-neutral-200 shadow-xs">
        <Image
          src={course.thumbnail}
          alt={course.title}
          fill
          sizes="(max-width: 1024px) 100vw, 360px"
          className="object-cover"
        />
      </div>

      {/* Pricing Row */}
      <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
        <span className="font-manrope text-2xl font-extrabold text-neutral-900">
          ৳{course.price ? Number(course.price).toLocaleString("en-US") : "4,680"}
        </span>
        {course.originalPrice && (
          <span className="font-sans text-sm font-medium text-neutral-400 line-through">
            ৳{Number(course.originalPrice).toLocaleString("en-US")}
          </span>
        )}
      </div>

      {/* Promo Code Green Pill */}
      <div className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-700 border border-emerald-200/80">
        <span className="text-emerald-600">✓</span>
        <span>
          {t("promoBadge", { discount: promoDiscount, code: promoCode })}
        </span>
      </div>

      {/* What You'll Get in This Course Checklist */}
      <div className="mt-5 border-t border-neutral-200/80 pt-4">
        <h4 className="font-manrope text-sm font-bold text-neutral-900">
          {t("stickyCardHeading")}
        </h4>

        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-2.5 text-xs text-neutral-700">
          {checklist.map((item, idx) => (
            <div key={idx} className="flex items-start gap-1.5 leading-snug">
              <Check className="size-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="mt-6 flex flex-col gap-3">
        <Button
          variant="primary"
          className="w-full justify-center rounded-[8px] py-3 text-sm font-semibold shadow-xs"
        >
          <span>{t("getAdmitted")}</span>
          <ArrowRight className="size-4" />
        </Button>
        <button
          type="button"
          className="inline-flex w-full items-center justify-center gap-2 rounded-[8px] bg-neutral-900 py-3 text-sm font-semibold text-white hover:bg-neutral-800 transition-colors cursor-pointer"
        >
          <span>{t("addToCart")}</span>
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}
