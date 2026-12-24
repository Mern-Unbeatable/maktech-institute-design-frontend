"use client";

import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/features/cart";
import { useFreeCourseRegistration } from "@/features/courses/hooks/useFreeCourseRegistration";
import type { CourseDetailsDto } from "@/features/courses/types";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CourseStickyCardProps {
  course: CourseDetailsDto;
  /** When false, hides Get Admitted / Add to cart (admin manage view). */
  showEnrollmentActions?: boolean;
  hideMarketingMeta?: boolean;
  className?: string;
}

const LEFT_COLUMN_CHECKLIST = [
  "7-Month Study Plan",
  "Google Ads",
  "Other Social Media Marketing Strategies",
  "Freelancing Guidelines at the End of Each Module",
];

const RIGHT_COLUMN_CHECKLIST = [
  "Everything About Facebook Ads",
  "Web Analytics & Server-Side Tracking",
  "SEO (Search Engine Optimization)",
  "Ongoing Support Until You Start Earning",
];

/**
 * Sticky Enrollment Card matching Figma specification:
 * - Top 16:9 course image
 * - Price row with promo code
 * - 2-column checklist with green checkmarks
 * - Horizontal Orange & Black dual action CTAs side by side
 */
export function CourseStickyCard({
  course,
  showEnrollmentActions = true,
  hideMarketingMeta = false,
  className,
}: CourseStickyCardProps) {
  const t = useTranslations("courseDetails");
  const { addItem, isInCart } = useCart();
  const router = useRouter();
  const { register, isRegistering, registerError } = useFreeCourseRegistration(course);

  const inCart = isInCart(course.id);

  const promoCode = course.promoCode ?? "Ismail";
  const promoDiscount = course.promoDiscountText ?? "40%";
  const cardImage =
    course.cardBanner ||
    course.thumbnail ||
    (hideMarketingMeta ? "/logo.png" : "/courses/dm-creative-agency.svg");
  const isSvg = cardImage.endsWith(".svg");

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
    <div
      className={cn(
        "rounded-[16px] border border-neutral-300/60 bg-[#F8F1E8] p-5 shadow-sm sm:p-6",
        "w-full font-plus-jakarta-sans transition-all",
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] bg-neutral-900 shadow-xs sm:aspect-[16/9]">
        <Image
          src={cardImage}
          alt={course.title}
          fill
          unoptimized={isSvg}
          sizes="(max-width: 1024px) 100vw, 580px"
          className="object-cover"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
        <span className="font-manrope text-2xl font-extrabold text-neutral-900 sm:text-3xl">
          ৳{Number(course.price ?? 0).toLocaleString("en-US")}
        </span>
        {course.originalPrice ? (
          <span className="font-sans text-sm font-medium text-neutral-400 line-through sm:text-base">
            ৳{Number(course.originalPrice).toLocaleString("en-US")}
          </span>
        ) : null}
      </div>

      {hideMarketingMeta ? null : (
      <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <span className="font-bold text-emerald-600">✓</span>
        <span>
          {t("promoBadge", { discount: promoDiscount, code: promoCode })}
        </span>
      </div>
      )}

      <div className="mt-5 border-t border-neutral-300/60 pt-4">
        <h4 className="font-manrope text-sm font-bold text-neutral-900 sm:text-base">
          {t("stickyCardHeading")}
        </h4>

        <div className="mt-3.5 grid grid-cols-1 gap-x-4 gap-y-2.5 text-xs text-neutral-700 sm:grid-cols-2">
          {(course.stickyChecklist ?? [...LEFT_COLUMN_CHECKLIST, ...RIGHT_COLUMN_CHECKLIST]).map((item, idx) => (
            <div key={idx} className="flex items-start gap-1.5 leading-snug">
              <Check
                className="mt-0.5 size-3.5 shrink-0 text-emerald-600"
                aria-hidden="true"
              />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {showEnrollmentActions ? (
        <div className="mt-6 flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
          <Button
            variant="primary"
            onClick={handleGetAdmitted}
            disabled={isRegistering}
            className="group w-full cursor-pointer justify-center rounded-[8px] py-3 text-xs font-semibold shadow-xs sm:flex-1 sm:text-sm"
          >
            <span>{course.variant === "free" ? t("registerForFree") : t("getAdmitted")}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </Button>
          {course.variant === "free" ? (
          <button
            type="button"
            onClick={() => router.push("/contact")}
            className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-neutral-900 py-3 text-xs font-semibold text-white transition-all hover:bg-neutral-800 sm:flex-1 sm:text-sm"
          >
            <span>{t("contactUs")}</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </button>
          ) : (
          <button
            type="button"
            onClick={handleAddToCart}
            className={cn(
              "group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[8px] py-3 text-xs font-semibold transition-all sm:flex-1 sm:text-sm",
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
        <p className="mt-3 text-sm text-red-600">{registerError}</p>
      ) : null}
    </div>
  );
}
