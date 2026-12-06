"use client";

import { ArrowRight, Award, Calendar, Pencil, PlayCircle, Trash2, Zap } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export type ProductCardVariant = "live" | "recorded" | "free" | "enrolled";

export type ProductCardStatusTone = "active" | "completed" | "upcoming" | "draft";

export interface ProductCardProps {
  id?: string;
  title: string;
  description: string;
  thumbnail: string;
  thumbnailAlt?: string;
  href?: string;
  onClick?: () => void;
  variant?: ProductCardVariant;

  // Badges & Meta
  badges?: string[];
  startDate?: string;

  // Live Course Specifics
  availableSeats?: number;
  totalSeats?: number;
  /** Overrides the default available-seats label (e.g. "Full Seat Booking"). */
  seatLabel?: string;

  // Recorded Course Specifics
  videoLessonsCount?: string;
  lifetimeAccess?: boolean;
  certificateIncluded?: boolean;

  // Enrolled / Progress Specifics
  completedLessons?: number;
  totalLessons?: number;
  progressPercent?: number;

  // Pricing
  price?: number | string;
  originalPrice?: number | string;
  discountText?: string;
  offerDeadlineText?: string;
  currencySymbol?: string;

  // CTA Customization
  ctaText?: string;
  className?: string;

  /** Admin overlay status pill on the thumbnail (e.g. Active / Completed). */
  statusLabel?: string;
  statusTone?: ProductCardStatusTone;
  /** Admin edit handler — shows an edit icon button beside the CTA. */
  onEdit?: () => void;
  /** Admin delete handler — shows a delete icon button beside the CTA. */
  onDelete?: () => void;
  editAriaLabel?: string;
  deleteAriaLabel?: string;
}

/**
 * Common Product / Course Card matching Figma specification.
 *
 * DESIGN TOKENS & FIDELITY:
 * 1. Background color: #F8F1E8 (Figma: F8F1E8 100%)
 * 2. Title font: Manrope (font-manrope, font-bold) - clean semantic h3 (no anchor tag)
 * 3. Subtitle / Description: Plus Jakarta Sans with clear high contrast text-neutral-700
 * 4. Border Radius: 12px (Figma: Corner Radius 12)
 * 5. Full width black action button: Pure <button type="button"> (SPA friendly, zero page reloads).
 */
const STATUS_TONE_CLASS: Record<ProductCardStatusTone, string> = {
  active: "bg-[#4F00EE]",
  completed: "bg-[#00E357]",
  upcoming: "bg-[#E38400]",
  draft: "bg-neutral-500",
};

export function ProductCard({
  title,
  description,
  thumbnail,
  thumbnailAlt,
  href,
  onClick,
  variant = "live",
  badges,
  startDate,
  availableSeats,
  totalSeats = 20,
  seatLabel,
  videoLessonsCount = "200+ Video lesson",
  lifetimeAccess = true,
  certificateIncluded = true,
  completedLessons,
  totalLessons,
  progressPercent,
  price,
  originalPrice,
  discountText,
  offerDeadlineText,
  currencySymbol = "৳",
  ctaText,
  className,
  statusLabel,
  statusTone = "active",
  onEdit,
  onDelete,
  editAriaLabel,
  deleteAriaLabel,
}: ProductCardProps) {
  const t = useTranslations("productCard");

  const router = useRouter();
  const hasAdminActions = Boolean(onEdit || onDelete);

  // Determine badges list if not explicitly provided
  const resolvedBadges =
    badges ??
    (variant === "live"
      ? ["Live Course", "Online"]
      : variant === "recorded"
        ? [t("recordCourseBadge")]
        : variant === "free"
          ? [t("freeCourseBadge")]
          : ["Live Course", "Online"]);

  // Compute progress percentage for live or enrolled
  const resolvedProgress =
    typeof progressPercent === "number"
      ? progressPercent
      : variant === "live" && typeof availableSeats === "number"
        ? Math.max(
            10,
            Math.min(100, Math.round(((totalSeats - availableSeats) / totalSeats) * 100)),
          )
        : variant === "enrolled" &&
            typeof completedLessons === "number" &&
            typeof totalLessons === "number" &&
            totalLessons > 0
          ? Math.max(0, Math.min(100, Math.round((completedLessons / totalLessons) * 100)))
          : 0;

  // Resolve CTA button label
  const resolvedCtaText =
    ctaText ??
    (variant === "free"
      ? t("enrollNow")
      : variant === "enrolled"
        ? t("continueLearning")
        : t("viewDetails"));

  // SPA client-safe click handler
  const handleCtaClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (onClick) {
      onClick();
    } else if (href) {
      router.push(href);
    }
  };

  const handleCardClick = () => {
    if (onClick) {
      onClick();
    } else if (href) {
      router.push(href);
    }
  };

  return (
    <article
      onClick={handleCardClick}
      className={cn(
        "group relative flex w-full cursor-pointer flex-col justify-between overflow-hidden rounded-[12px] bg-[#F8F1E8]",
        "border border-neutral-300/40 shadow-xs",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-2 hover:border-[#FD640F]/40 hover:shadow-[0_20px_40px_-15px_rgba(253,100,15,0.2),0_10px_20px_-10px_rgba(0,0,0,0.06)]",
        "motion-reduce:transition-none motion-reduce:hover:transform-none",
        className,
      )}
    >
      {/* 1. Thumbnail Image Banner */}
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-neutral-200">
        <Image
          src={thumbnail}
          alt={thumbnailAlt ?? title}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {statusLabel ? (
          <span
            className={cn(
              "font-plus-jakarta-sans absolute top-4 left-4 inline-flex items-center rounded-full px-2.5 py-1 text-xs font-medium text-white sm:text-sm",
              STATUS_TONE_CLASS[statusTone],
            )}
          >
            {statusLabel}
          </span>
        ) : null}
      </div>

      {/* 2. Card Content Body */}
      <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
        <div className="flex flex-col">
          {/* Badges and Start Date Header Row */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            {/* Badges Left */}
            <div className="flex flex-wrap items-center gap-1.5">
              {resolvedBadges.map((badge, idx) => (
                <span
                  key={`${badge}-${idx}`}
                  className="font-plus-jakarta-sans inline-flex items-center rounded-full bg-[#FD640F]/15 px-2.5 py-1 text-xs font-semibold text-[#FD640F]"
                >
                  {badge}
                </span>
              ))}
            </div>

            {/* Class Start Date Right */}
            {startDate && (
              <div className="font-plus-jakarta-sans inline-flex items-center gap-1.5 text-xs text-neutral-600">
                <Calendar className="size-3.5 text-neutral-600" aria-hidden="true" />
                <span>{t("classStart", { date: startDate })}</span>
              </div>
            )}
          </div>

          {/* Title (Manrope) - Plain semantic heading with smooth hover highlight */}
          <h3 className="font-manrope mt-4 text-lg leading-snug font-bold tracking-tight text-neutral-900 transition-colors duration-300 group-hover:text-[#FD640F] sm:text-[19px]">
            {title}
          </h3>

          {/* Subtitle / Description (Plus Jakarta Sans) - Clear, dark, readable text */}
          <p className="font-plus-jakarta-sans mt-2 line-clamp-2 text-xs leading-relaxed text-neutral-700 sm:text-sm">
            {description}
          </p>

          {/* Middle Variant Slots */}
          {/* Variant A: Live Course (Progress Bar + Available Seats) */}
          {variant === "live" && typeof availableSeats === "number" && (
            <div className="mt-5 flex flex-col gap-2">
              <div
                className="h-2 w-full overflow-hidden rounded-full bg-[#D9D9D9]"
                role="progressbar"
                aria-valuenow={resolvedProgress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-[#FD640F] transition-all duration-500"
                  style={{ width: `${resolvedProgress}%` }}
                />
              </div>
              <span className="font-plus-jakarta-sans text-xs font-medium text-neutral-800">
                {seatLabel ?? t("availableSeat", { count: availableSeats })}
              </span>
            </div>
          )}

          {/* Variant B: Recorded Course (3 Feature Bullet Chips) */}
          {variant === "recorded" && (
            <div className="font-plus-jakarta-sans mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-neutral-700">
              <div className="inline-flex items-center gap-1.5">
                <PlayCircle className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                <span>{videoLessonsCount}</span>
              </div>
              {lifetimeAccess && (
                <div className="inline-flex items-center gap-1.5">
                  <Zap className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                  <span>{t("lifetimeAccess")}</span>
                </div>
              )}
              {certificateIncluded && (
                <div className="inline-flex items-center gap-1.5">
                  <Award className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                  <span>{t("certificateIncluded")}</span>
                </div>
              )}
            </div>
          )}

          {/* Variant C: Enrolled / Dashboard Course (Progress Bar + Lesson Counts) */}
          {variant === "enrolled" && (
            <div className="mt-5 flex flex-col gap-2">
              <div
                className="h-2 w-full overflow-hidden rounded-full bg-[#D9D9D9]"
                role="progressbar"
                aria-valuenow={resolvedProgress}
                aria-valuemin={0}
                aria-valuemax={100}
              >
                <div
                  className="h-full rounded-full bg-[#FD640F] transition-all duration-500"
                  style={{ width: `${resolvedProgress}%` }}
                />
              </div>
              <div className="font-plus-jakarta-sans flex items-center justify-between text-xs text-neutral-700">
                <span>
                  {typeof completedLessons === "number" && typeof totalLessons === "number"
                    ? t("lessonsProgress", { completed: completedLessons, total: totalLessons })
                    : `${resolvedProgress}%`}
                </span>
                <span className="font-semibold text-neutral-900">{resolvedProgress}%</span>
              </div>
            </div>
          )}
        </div>

        {/* 3. Bottom Section: Pricing & Action Button */}
        <div className="mt-6 flex flex-col gap-4">
          {/* Price & Discount Row (if price is provided and not free) */}
          {variant !== "free" && price !== undefined && (
            <div className="flex flex-col gap-1.5">
              <div className="flex items-center justify-between">
                {/* Price Display */}
                <div className="flex items-baseline gap-2">
                  <span className="font-manrope text-xl font-bold tracking-tight text-neutral-950 sm:text-2xl">
                    {currencySymbol} {typeof price === "number" ? price.toLocaleString() : price}
                  </span>
                  {originalPrice !== undefined && (
                    <span className="font-plus-jakarta-sans text-sm text-neutral-400 line-through">
                      {currencySymbol}{" "}
                      {typeof originalPrice === "number"
                        ? originalPrice.toLocaleString()
                        : originalPrice}
                    </span>
                  )}
                </div>

                {/* Perforated Coupon Ticket Badge for Discount */}
                {discountText && (
                  <div
                    className="font-plus-jakarta-sans relative inline-flex items-center justify-center rounded-[6px] bg-[#FFC000] px-3 py-1 text-xs font-bold text-neutral-950 shadow-xs"
                    aria-label={discountText}
                  >
                    {/* Left Cutout Hole */}
                    <span
                      className="absolute -left-1 size-2 rounded-full bg-[#F8F1E8]"
                      aria-hidden="true"
                    />
                    <span className="px-0.5">{discountText}</span>
                    {/* Right Cutout Hole */}
                    <span
                      className="absolute -right-1 size-2 rounded-full bg-[#F8F1E8]"
                      aria-hidden="true"
                    />
                  </div>
                )}
              </div>

              {/* Offer Expiry Notice */}
              {offerDeadlineText && (
                <p className="font-plus-jakarta-sans text-xs font-medium text-[#DC2626]">
                  {offerDeadlineText}
                </p>
              )}
            </div>
          )}

          {/* Action CTA + optional admin edit/delete
              All breakpoints: full-width details CTA, then half/half edit+delete. */}
          <div
            className={cn(
              "flex w-full",
              hasAdminActions ? "flex-col gap-2.5" : "items-center",
            )}
          >
            <button
              type="button"
              onClick={handleCtaClick}
              className="font-plus-jakarta-sans inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 group-hover:bg-[#FD640F] group-hover:shadow-[0_4px_16px_rgba(253,100,15,0.4)] active:scale-[0.99] sm:text-base"
            >
              <span>{resolvedCtaText}</span>
              <ArrowRight
                className="size-4.5 transition-transform duration-300 group-hover:translate-x-1.5"
                aria-hidden="true"
              />
            </button>

            {hasAdminActions ? (
              <div className="flex w-full items-center gap-2.5">
                {onEdit ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onEdit();
                    }}
                    aria-label={editAriaLabel ?? "Edit course"}
                    className="inline-flex h-11 w-1/2 cursor-pointer items-center justify-center rounded-[8px] bg-[#E9D5BB] text-[#FD640F] transition-colors hover:bg-[#E0C8A8]"
                  >
                    <Pencil className="size-5" aria-hidden="true" />
                  </button>
                ) : null}

                {onDelete ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      onDelete();
                    }}
                    aria-label={deleteAriaLabel ?? "Delete course"}
                    className="inline-flex h-11 w-1/2 cursor-pointer items-center justify-center rounded-[8px] bg-[#E9D5BB] text-[#DB0000] transition-colors hover:bg-[#E0C8A8]"
                  >
                    <Trash2 className="size-5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
