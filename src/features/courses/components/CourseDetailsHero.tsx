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
import { useState } from "react";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/features/cart";
import type { CourseDetailsDto } from "@/features/courses/types";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CourseDetailsHeroProps {
  course: CourseDetailsDto;
  className?: string;
}

/**
 * Course Details Hero Section matching Figma specification:
 * - Left Column: Badges, Rating, H1 Title, Description, Pricing + Promo badge,
 *   Highlights row, Schedule/Batch meta row, and Dual Action CTAs.
 * - Right Column: Video Preview Card with stylized dark container and center play button.
 */
export function CourseDetailsHero({ course, className }: CourseDetailsHeroProps) {
  const t = useTranslations("courseDetails");
  const [isPlaying, setIsPlaying] = useState(false);
  const { addItem, isInCart } = useCart();
  const router = useRouter();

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
    handleAddToCart();
    router.push("/cart");
  };

  return (
    <section className={cn("relative py-6 sm:py-8 lg:py-10", className)}>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
        {/* Left Column: Info & Action Controls */}
        <div className="flex flex-col min-w-0">
          {/* Top Row: Pill Badges & Star Rating */}
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-plus-jakarta-sans inline-flex items-center rounded-full bg-[#FCEEE6] px-3 py-1 text-xs font-semibold text-[#FD640F] border border-[#FCD8C7]/60">
              {course.badgeLive ?? "Live Course"}
            </span>
            <span className="font-plus-jakarta-sans inline-flex items-center rounded-full bg-[#FCEEE6] px-3 py-1 text-xs font-semibold text-[#FD640F] border border-[#FCD8C7]/60">
              {course.badgeType ?? "Online"}
            </span>
            <div className="flex items-center gap-1.5 ml-1">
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
          </div>

          {/* Course Main Title */}
          <h1 className="mt-4 font-manrope text-2xl sm:text-3xl lg:text-[36px] font-bold text-neutral-900 leading-[1.2]">
            {course.title}
          </h1>

          {/* Description Paragraph */}
          <p className="mt-3 font-plus-jakarta-sans text-sm sm:text-base leading-relaxed text-neutral-600">
            {course.description}
          </p>

          {/* Pricing Row with Green Promo Tag */}
          <div className="mt-5 flex flex-wrap items-center gap-3 sm:gap-4">
            <div className="flex items-baseline gap-2.5">
              <span className="font-manrope text-2xl sm:text-3xl font-extrabold text-neutral-900">
                ৳{course.price ? Number(course.price).toLocaleString("en-US") : "4,680"}
              </span>
              {course.originalPrice && (
                <span className="font-sans text-base sm:text-lg font-medium text-neutral-400 line-through">
                  ৳{Number(course.originalPrice).toLocaleString("en-US")}
                </span>
              )}
            </div>

            <div className="font-plus-jakarta-sans inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
              <span className="font-bold text-emerald-600">✓</span>
              <span>
                {t("promoBadge", { discount: promoDiscount, code: promoCode })}
              </span>
            </div>
          </div>

          {/* Course Highlights Icons Row */}
          <div className="mt-6 flex flex-wrap items-center gap-4 sm:gap-6 border-y border-neutral-300/60 py-3.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-neutral-700">
            <div className="flex items-center gap-2">
              <Video className="size-4 text-neutral-500" aria-hidden="true" />
              <span>{t("liveClasses", { count: course.liveClassesCount ?? "88" })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Layers className="size-4 text-neutral-500" aria-hidden="true" />
              <span>{t("modules", { count: course.modulesCount ?? "12" })}</span>
            </div>
            <div className="flex items-center gap-2">
              <Award className="size-4 text-neutral-500" aria-hidden="true" />
              <span>{t("certificateIncluded")}</span>
            </div>
            <div className="flex items-center gap-2">
              <FolderGit2 className="size-4 text-neutral-500" aria-hidden="true" />
              <span>{t("projects", { count: course.projectsCount ?? "8" })}</span>
            </div>
          </div>

          {/* Schedule / Batch Meta Details */}
          <div className="mt-5 grid grid-cols-3 gap-3 rounded-[12px] bg-[#ECE5DC] p-3.5 sm:p-4 font-plus-jakarta-sans text-xs sm:text-sm">
            <div>
              <span className="block text-neutral-500 text-[11px] sm:text-xs">
                {t("batchStart")}
              </span>
              <span className="mt-0.5 block font-bold text-neutral-900">
                {course.startDate ?? "October 31, 2026"}
              </span>
            </div>
            <div className="border-x border-neutral-300/80 px-2 sm:px-4">
              <span className="block text-neutral-500 text-[11px] sm:text-xs">
                {t("classTime")}
              </span>
              <span className="mt-0.5 block font-bold text-neutral-900 leading-tight">
                {course.scheduleTime ?? "9:00 PM - 10:00 PM (Sat, Mon, Thu)"}
              </span>
            </div>
            <div className="pl-2 sm:pl-3">
              <span className="block text-neutral-500 text-[11px] sm:text-xs">
                {t("availableSeat")}
              </span>
              <span className="mt-0.5 block font-bold text-brand-action">
                {course.seatsAvailable ?? 4}
              </span>
            </div>
          </div>

          {/* CTAs Row */}
          <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5">
            <Button
              variant="primary"
              onClick={handleGetAdmitted}
              className="group w-full sm:w-auto justify-center px-6 py-3 rounded-[8px] font-semibold text-sm sm:text-base shadow-xs cursor-pointer"
            >
              <span>{t("getAdmitted")}</span>
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Button>
            <button
              type="button"
              onClick={handleAddToCart}
              className={cn(
                "group w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-[8px] px-6 py-3 font-semibold text-sm sm:text-base transition-all cursor-pointer",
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
          </div>
        </div>

        {/* Right Column: Clean Video Preview Player Card */}
        <div className="w-full min-w-0">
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
                {/* Course Banner Poster */}
                <Image
                  src={course.thumbnail}
                  alt={course.title}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 580px"
                  className="object-cover"
                />

                {/* Dark Overlay */}
                <div className="absolute inset-0 bg-black/25" />

                {/* Center Circular Play Button */}
                <button
                  type="button"
                  onClick={() => setIsPlaying(true)}
                  aria-label="Play Course Video Preview"
                  className="group absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex size-14 sm:size-16 items-center justify-center rounded-full bg-white shadow-2xl transition-transform duration-200 hover:scale-110 active:scale-95 cursor-pointer"
                >
                  <div className="flex size-11 sm:size-13 items-center justify-center rounded-full bg-[#FD640F] text-white">
                    <Play className="size-5 sm:size-6 fill-white translate-x-0.5" />
                  </div>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
