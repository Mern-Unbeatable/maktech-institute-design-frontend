"use client";

import { Bookmark, PlayCircle, Star, Trash2, User } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { CartItemDto } from "../types";

export interface CartItemCardProps {
  item: CartItemDto;
  locale: string;
  onRemove: (id: string) => void;
  onSaveForLater?: (id: string) => void;
  className?: string;
}

/**
 * Individual Cart Item card translated directly from Figma specification:
 * - 192x144 thumbnail with 12px border radius, background "#EAE8E5", and dark frosted category tag
 * - Course metadata: "Recorded Course" pill in "#FFDBCD", video duration in orange
 * - Manrope 18px semibold title
 * - Instructor, skill level, and star rating row
 * - Price row: current price (Manrope 22px bold), struck-through original price, and "#FFB598" discount badge
 * - Action buttons: "Save for Later" and red "#BA1A1A" "Remove"
 */
export function CartItemCard({
  item,
  locale,
  onRemove,
  onSaveForLater,
  className,
}: CartItemCardProps) {
  const t = useTranslations("cart");

  const title = item.title[locale] ?? item.title["en"] ?? "";
  const duration = item.duration[locale] ?? item.duration["en"] ?? "";
  const instructor = item.instructorName[locale] ?? item.instructorName["en"] ?? "";
  const skillLevel = item.skillLevel[locale] ?? item.skillLevel["en"] ?? "";
  const currencySymbol = item.currency === "USD" ? "$" : "৳";

  return (
    <div
      className={cn(
        "rounded-[16px] bg-white p-5 sm:p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] border border-neutral-100 flex flex-col sm:flex-row items-start gap-5 sm:gap-6 transition-all",
        className,
      )}
    >
      {/* Course Thumbnail */}
      <Link
        href={`/courses/${item.slug}`}
        className="relative w-full sm:w-[192px] h-[160px] sm:h-[144px] shrink-0 rounded-[12px] bg-[#EAE8E5] overflow-hidden group block"
      >
        <Image
          src={item.thumbnail}
          alt={title}
          fill
          sizes="(max-width: 640px) 100vw, 192px"
          className="object-cover transition-transform duration-300 group-hover:scale-105"
        />
        {/* Category Pill Overlaid on Thumbnail */}
        <div className="absolute top-2.5 left-2.5 rounded-[6px] bg-black/80 backdrop-blur-md px-2.5 py-0.5">
          <span className="font-plus-jakarta-sans text-[11px] font-bold text-white uppercase tracking-[0.55px] leading-3.5">
            {item.categoryBadge}
          </span>
        </div>
      </Link>

      {/* Course Content Details */}
      <div className="flex-1 w-full flex flex-col justify-between min-h-[144px]">
        {/* Top Info */}
        <div className="space-y-1.5">
          {/* Badge & Duration Row */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <span className="rounded-full bg-[#FFDBCD] px-2.5 py-0.5 font-plus-jakarta-sans text-xs font-semibold text-[#360F00] leading-4">
              {item.courseType === "recorded" ? t("recordedCourse") : t("liveCourse")}
            </span>

            <div className="flex items-center gap-1 font-plus-jakarta-sans text-[13px] font-normal text-[#444748] leading-5">
              <PlayCircle className="size-3.5 text-[#FE6510] shrink-0" aria-hidden="true" />
              <span>{duration}</span>
            </div>
          </div>

          {/* Title */}
          <Link
            href={`/courses/${item.slug}`}
            className="block font-manrope text-base sm:text-lg font-semibold text-[#1B1C1A] hover:text-[#FE6510] transition-colors leading-snug sm:leading-[26px]"
          >
            {title}
          </Link>

          {/* Instructor, Skill Level & Rating Row */}
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-plus-jakarta-sans text-xs sm:text-[13px] text-[#444748] leading-5">
            <div className="flex items-center gap-1">
              <User className="size-3.5 text-[#444748] shrink-0" aria-hidden="true" />
              <span>{instructor}</span>
            </div>

            <span className="text-[#747878]">•</span>

            <div>
              <span>{t("skillLevel")} </span>
              <span className="font-bold text-[#1B1C1A]">{skillLevel}</span>
            </div>

            <span className="text-[#747878]">•</span>

            <div className="flex items-center gap-1">
              <Star className="size-3.5 fill-[#FE6510] text-[#FE6510] shrink-0" aria-hidden="true" />
              <span className="font-bold text-[#1B1C1A]">{item.rating}</span>
              <span className="text-[#444748]">({item.reviewsCount.toLocaleString()} {t("reviews")})</span>
            </div>
          </div>
        </div>

        {/* Bottom Price & Action Row */}
        <div className="mt-4 pt-3 sm:pt-4 border-t border-neutral-100 flex flex-wrap items-end justify-between gap-3">
          {/* Price Block */}
          <div className="flex items-center gap-2.5">
            <span className="font-manrope text-xl sm:text-[22px] font-bold text-[#1B1C1A] leading-[30px]">
              {currencySymbol}{item.price.toLocaleString()}
            </span>

            {item.originalPrice > item.price && (
              <span className="font-plus-jakarta-sans text-sm sm:text-[15px] font-normal text-[#747878] line-through leading-6">
                {currencySymbol}{item.originalPrice.toLocaleString()}
              </span>
            )}

            {item.discountBadge && (
              <span className="rounded-full bg-[#FFB598] px-2 py-0.5 font-plus-jakarta-sans text-[11px] font-bold text-[#7E2C00] leading-3.5">
                {item.discountBadge}
              </span>
            )}
          </div>

          {/* Actions Block */}
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => onSaveForLater?.(item.id)}
              className="inline-flex items-center gap-1 font-plus-jakarta-sans text-xs font-semibold text-[#444748] hover:text-[#1B1C1A] transition-colors cursor-pointer"
            >
              <Bookmark className="size-3.5 text-[#444748]" aria-hidden="true" />
              <span>{t("saveForLater")}</span>
            </button>

            <button
              type="button"
              onClick={() => onRemove(item.id)}
              className="inline-flex items-center gap-1 rounded-[8px] px-2.5 py-1 font-plus-jakarta-sans text-xs font-semibold text-[#BA1A1A] hover:bg-red-50 transition-colors cursor-pointer"
            >
              <Trash2 className="size-3.5 text-[#BA1A1A]" aria-hidden="true" />
              <span>{t("remove")}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

