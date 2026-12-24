"use client";

import {
  ArrowRight,
  Award,
  Check,
  FolderGit2,
  Layers,
  Play,
  Star,
  Video,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { type ReactNode, useState } from "react";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/features/cart";
import { useFreeCourseRegistration } from "@/features/courses/hooks/useFreeCourseRegistration";
import type { CourseDetailsDto } from "@/features/courses/types";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CourseDetailsHeroProps {
  course: CourseDetailsDto;
  /** When false, hides Get Admitted / Add to cart (admin manage view). */
  showEnrollmentActions?: boolean;
  /** Optional batch pill (e.g. "Batch 01") shown next to course badges. */
  batchLabel?: string;
  /** Hide the "X Modules" highlight chip (admin Details tab). */
  hideModulesHighlight?: boolean;
  /** Hide rating and promo fallbacks when the course has no real values. */
  hideMarketingMeta?: boolean;
  /** Content stacked under left hero column (e.g. About on admin). */
  leftFooter?: ReactNode;
  /** Content stacked under video column (e.g. What You'll Get card on admin). */
  rightFooter?: ReactNode;
  /**
   * Breakpoint where the hero becomes 2-column.
   * Admin dashboard keeps a stacked (mobile-like) layout through `lg`.
   */
  columnsFrom?: "lg" | "xl";
  className?: string;
}

/**
 * Course Details Hero Section matching Figma specification:
 * - Left Column: Badges, Rating, H1 Title, Description, Pricing + Promo badge,
 *   Highlights row, Schedule/Batch meta row, and Dual Action CTAs.
 * - Right Column: Video Preview Card with stylized dark container and center play button.
 * - Optional leftFooter / rightFooter keep admin dashboard as one continuous 2-col stack.
 */
export function CourseDetailsHero({
  course,
  showEnrollmentActions = true,
  batchLabel,
  hideModulesHighlight = false,
  hideMarketingMeta = false,
  leftFooter,
  rightFooter,
  columnsFrom = "lg",
  className,
}: CourseDetailsHeroProps) {
  const t = useTranslations("courseDetails");
  const [isPlaying, setIsPlaying] = useState(false);
  const { addItem, isInCart } = useCart();
  const router = useRouter();
  const { register, isRegistering, registerError } = useFreeCourseRegistration(course);

  const inCart = isInCart(course.id);

  const rating = course.rating ?? 4.9;
  const ratingCount = course.ratingCount ?? 312;
  const promoCode = course.promoCode ?? "Ismail";
  const promoDiscount = course.promoDiscountText ?? "40%";

  const handleAddToCart = () => {
    const numericPrice =
      typeof course.price === "number"
        ? course.price
        : parseInt(String(course.price).replace(/[^0-9]/g, ""), 10) || 4680;
    const numericOriginal =
      typeof course.originalPrice === "number"
        ? course.originalPrice
        : parseInt(String(course.originalPrice).replace(/[^0-9]/g, ""), 10) || 7680;

    addItem({
      id: course.id,
      slug: course.href?.replace(/^\/?(en|bn)?\/?courses\//, "") || course.id,
      title: {
        en: course.title,
        bn: course.title,
      },
      category: course.badgeType || "Recorded Course",
      categoryBadge: (course.categoryId || "COURSE").toUpperCase(),
      courseType: course.variant === "recorded" ? "recorded" : "live",
      duration: {
        en: course.liveClassesCount
          ? `${course.liveClassesCount} Live Classes`
          : "38 hours on-demand video",
        bn: course.liveClassesCount
          ? `${String(course.liveClassesCount).replace(/[0-9]/g, (d) => ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"][parseInt(d, 10)] ?? d)}টি লাইভ ক্লাস`
          : "৩৮ ঘণ্টার অন-ডিমান্ড ভিডিও",
      },
      instructorName: {
        en: course.instructor?.name || "Expert Instructor",
        bn: course.instructor?.name || "অভিজ্ঞ প্রশিক্ষক",
      },
      skillLevel: {
        en: "All Levels",
        bn: "সকল স্তর",
      },
      rating: course.rating || 4.8,
      reviewsCount: course.ratingCount || 1420,
      price: numericPrice,
      originalPrice: numericOriginal,
      discountBadge: course.discountText || "40% OFF",
      currency: "BDT",
      thumbnail: course.thumbnail || "/courses/course-digital-marketing.jpg",
    });
  };

  const handleGetAdmitted = () => {
    if (course.variant === "free") {
      void register();
      return;
    }
    handleAddToCart();
    router.push("/cart");
  };

  return (
    <section className={cn("relative py-6 sm:py-8 lg:py-10", className)}>
      <div
        className={cn(
          "grid grid-cols-1 items-start gap-8",
          columnsFrom === "xl"
            ? "xl:grid-cols-2 xl:gap-12"
            : "lg:grid-cols-2 lg:gap-12",
        )}
      >
        {/* Left Column: Info & Action Controls */}
        <div className="flex min-w-0 flex-col">
          {/* Top Row: Pill Badges & Star Rating */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-plus-jakarta-sans inline-flex items-center rounded-full border border-[#FCD8C7]/60 bg-[#FCEEE6] px-3 py-1 text-xs font-semibold text-[#FD640F]">
              {course.badgeLive ?? "Live Course"}
            </span>
            <span className="font-plus-jakarta-sans inline-flex items-center rounded-full border border-[#FCD8C7]/60 bg-[#FCEEE6] px-3 py-1 text-xs font-semibold text-[#FD640F]">
              {course.badgeType ?? "Online"}
            </span>
            {batchLabel ? (
              <span className="font-plus-jakarta-sans inline-flex items-center rounded-full border border-[#FCD8C7]/60 bg-[#FCEEE6] px-3 py-1 text-xs font-semibold text-[#FD640F]">
                {batchLabel}
              </span>
            ) : null}
            {hideMarketingMeta ? null : (
            <div className="ml-1 flex items-center gap-1.5">
              <div className="flex items-center text-amber-500">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className="size-3.5 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="font-plus-jakarta-sans text-xs font-bold text-neutral-800">
                {t("rating", { rating, count: ratingCount })}
              </span>
            </div>
            )}
          </div>

          <h1 className="mt-4 font-manrope text-2xl leading-[1.2] font-bold text-neutral-900 sm:text-3xl lg:text-[36px]">
            {course.title}
          </h1>

          <p className="mt-3 font-plus-jakarta-sans text-sm leading-relaxed text-neutral-600 sm:text-base">
            {course.description}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-baseline gap-2.5">
              <span className="font-manrope text-2xl font-extrabold text-neutral-900 sm:text-3xl">
                ৳{Number(course.price ?? 0).toLocaleString("en-US")}
              </span>
              {course.originalPrice ? (
                <span className="font-sans text-base font-medium text-neutral-400 line-through sm:text-lg">
                  ৳{Number(course.originalPrice).toLocaleString("en-US")}
                </span>
              ) : null}
            </div>

            {hideMarketingMeta ? null : (
            <div className="font-plus-jakarta-sans inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <span className="font-bold text-emerald-600">✓</span>
              <span>
                {t("promoBadge", { discount: promoDiscount, code: promoCode })}
              </span>
            </div>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4 border-y border-neutral-300/60 py-3.5 font-plus-jakarta-sans text-xs font-medium text-neutral-700 sm:gap-6 sm:text-sm">
            <div className="flex items-center gap-2">
              <Video className="size-4 text-neutral-500" aria-hidden="true" />
              <span>
                {course.variant === "free"
                  ? course.href?.includes("quran")
                    ? t("preparedLessons", { count: course.liveClassesCount ?? "0" })
                    : t("practicalClasses", { count: course.liveClassesCount ?? "0" })
                  : t("liveClasses", { count: course.liveClassesCount ?? "88" })}
              </span>
            </div>
            {!hideModulesHighlight ? (
              <div className="flex items-center gap-2">
                <Layers className="size-4 text-neutral-500" aria-hidden="true" />
                <span>{t("modules", { count: course.modulesCount ?? "12" })}</span>
              </div>
            ) : null}
            <div className="flex items-center gap-2">
              <Award className="size-4 text-neutral-500" aria-hidden="true" />
              <span>{t("certificateIncluded")}</span>
            </div>
            {Number(course.projectsCount ?? 0) > 0 || !hideMarketingMeta ? (
            <div className="flex items-center gap-2">
              <FolderGit2 className="size-4 text-neutral-500" aria-hidden="true" />
              <span>{t("projects", { count: course.projectsCount ?? "8" })}</span>
            </div>
            ) : null}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 rounded-[12px] bg-[#ECE5DC] p-3.5 font-plus-jakarta-sans text-xs sm:p-4 sm:text-sm">
            <div>
              <span className="block text-[11px] text-neutral-500 sm:text-xs">
                {t("batchStart")}
              </span>
              <span className="mt-0.5 block font-bold text-neutral-900">
                {course.startDate || (hideMarketingMeta ? "—" : "October 31, 2026")}
              </span>
            </div>
            <div className="border-x border-neutral-300/80 px-2 sm:px-4">
              <span className="block text-[11px] text-neutral-500 sm:text-xs">
                {t("classTime")}
              </span>
              <span className="mt-0.5 block leading-tight font-bold text-neutral-900">
                {course.scheduleTime || (hideMarketingMeta ? "—" : "9:00 PM - 10:00 PM (Sat, Mon, Thu)")}
              </span>
            </div>
            <div className="pl-2 sm:pl-3">
              <span className="block text-[11px] text-neutral-500 sm:text-xs">
                {course.eligibility ? t("eligibility") : t("availableSeat")}
              </span>
              <span className="mt-0.5 block font-bold text-brand-action">
                {course.eligibility
                  ? course.eligibility
                  : hideMarketingMeta && !course.totalSeats
                    ? "—"
                    : (course.seatsAvailable ?? (hideMarketingMeta ? "—" : 4))}
              </span>
            </div>
          </div>

          {course.location ? (
            <p className="mt-3 font-plus-jakarta-sans text-xs leading-relaxed text-neutral-600 sm:text-sm">
              <span className="font-semibold text-neutral-800">{t("location")}: </span>
              {course.location}
            </p>
          ) : null}

          {showEnrollmentActions ? (
            <div className="mt-6 flex flex-col items-stretch gap-3.5 sm:flex-row sm:items-center">
              <Button
                variant="primary"
                onClick={handleGetAdmitted}
                disabled={isRegistering}
                className="group w-full cursor-pointer justify-center rounded-[8px] px-6 py-3 text-sm font-semibold shadow-xs sm:w-auto sm:text-base"
              >
                <span>{course.variant === "free" ? t("registerForFree") : t("getAdmitted")}</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </Button>
              {course.variant === "free" ? (
              <button
                type="button"
                onClick={() => router.push("/contact")}
                className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-neutral-900 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-neutral-800 sm:w-auto sm:text-base"
              >
                <span>{t("contactUs")}</span>
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </button>
              ) : (
              <button
                type="button"
                onClick={handleAddToCart}
                className={cn(
                  "group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] px-6 py-3 text-sm font-semibold transition-all sm:w-auto sm:text-base",
                  inCart
                    ? "bg-emerald-600 text-white hover:bg-emerald-700"
                    : "bg-neutral-900 text-white hover:bg-neutral-800",
                )}
              >
                {inCart ? (
                  <>
                    <Check className="size-4" aria-hidden="true" />
                    <span>Added to cart</span>
                  </>
                ) : (
                  <>
                    <span>{t("addToCart")}</span>
                    <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
                  </>
                )}
              </button>
              )}
            </div>
          ) : null}
          {registerError ? (
            <p className="mt-3 font-plus-jakarta-sans text-sm text-red-600">{registerError}</p>
          ) : null}

          {leftFooter ? <div className="mt-8 sm:mt-10">{leftFooter}</div> : null}
        </div>

        {/* Right Column: Video + optional footer */}
        <div className="flex w-full min-w-0 flex-col gap-6 sm:gap-8">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-black shadow-lg">
            {isPlaying && course.videoPreviewUrl ? (
              <video
                src={course.videoPreviewUrl}
                controls
                autoPlay
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="relative h-full w-full">
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-black/25" />
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play Course Video Preview"
                  className="group absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white shadow-2xl transition-transform duration-200 hover:scale-110 active:scale-95 sm:size-16"
                >
                  <div className="flex size-11 items-center justify-center rounded-full bg-[#FD640F] text-white sm:size-13">
                    <Play className="size-5 translate-x-0.5 fill-white sm:size-6" />
                  </div>
                </button>
              </div>
            )}
          </div>

          {rightFooter}
        </div>
      </div>
    </section>
  );
}
