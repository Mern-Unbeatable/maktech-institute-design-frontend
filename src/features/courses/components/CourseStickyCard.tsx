"use client";

import { ArrowRight, Check } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import { useCart } from "@/features/cart";
import type { CourseDetailsDto } from "@/features/courses/types";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CourseStickyCardProps {
  course: CourseDetailsDto;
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
 * - Sticky pinned at top-24 on desktop
 */
export function CourseStickyCard({ course, className }: CourseStickyCardProps) {
  const t = useTranslations("courseDetails");
  const { addItem, isInCart } = useCart();
  const router = useRouter();

  const inCart = isInCart(course.id);

  const promoCode = course.promoCode ?? "Ismail";
  const promoDiscount = course.promoDiscountText ?? "40%";
  const cardImage = course.cardBanner ?? "/courses/dm-creative-agency.svg";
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
    handleAddToCart();
    router.push("/cart");
  };

  return (
    <div
      className={cn(
        "rounded-[16px] border border-neutral-300/60 bg-[#F8F1E8] p-5 sm:p-6 shadow-sm",
        "w-full font-plus-jakarta-sans transition-all",
        className,
      )}
    >
      {/* Top Banner Image */}
      <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-[12px] bg-neutral-900 shadow-xs">
        <Image
          src={cardImage}
          alt={course.title}
          fill
          unoptimized={isSvg}
          sizes="(max-width: 1024px) 100vw, 580px"
          className="object-cover"
        />
      </div>

      {/* Pricing Row */}
      <div className="mt-4 flex flex-wrap items-baseline gap-2.5">
        <span className="font-manrope text-2xl sm:text-3xl font-extrabold text-neutral-900">
          ৳{course.price ? Number(course.price).toLocaleString("en-US") : "4,680"}
        </span>
        {course.originalPrice && (
          <span className="font-sans text-sm sm:text-base font-medium text-neutral-400 line-through">
            ৳{Number(course.originalPrice).toLocaleString("en-US")}
          </span>
        )}
      </div>

      {/* Promo Code Green Pill */}
      <div className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-emerald-700">
        <span className="font-bold text-emerald-600">✓</span>
        <span>
          {t("promoBadge", { discount: promoDiscount, code: promoCode })}
        </span>
      </div>

      {/* What You'll Get in This Course Checklist */}
      <div className="mt-5 border-t border-neutral-300/60 pt-4">
        <h4 className="font-manrope text-sm sm:text-base font-bold text-neutral-900">
          {t("stickyCardHeading")}
        </h4>

        <div className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-neutral-700">
          {/* Left Column Items */}
          <div className="flex flex-col gap-2.5">
            {LEFT_COLUMN_CHECKLIST.map((item, idx) => (
              <div key={idx} className="flex items-start gap-1.5 leading-snug">
                <Check className="size-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>

          {/* Right Column Items */}
          <div className="flex flex-col gap-2.5">
            {RIGHT_COLUMN_CHECKLIST.map((item, idx) => (
              <div key={idx} className="flex items-start gap-1.5 leading-snug">
                <Check className="size-3.5 text-emerald-600 shrink-0 mt-0.5" aria-hidden="true" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Action Buttons: Responsive Vertical on Mobile, Horizontal Row on Tablet/Desktop */}
      <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <Button
          variant="primary"
          onClick={handleGetAdmitted}
          className="group w-full sm:flex-1 justify-center rounded-[8px] py-3 text-xs sm:text-sm font-semibold shadow-xs cursor-pointer"
        >
          <span>{t("getAdmitted")}</span>
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </Button>
        <button
          type="button"
          onClick={handleAddToCart}
          className={cn(
            "group w-full sm:flex-1 inline-flex items-center justify-center gap-2 rounded-[8px] py-3 text-xs sm:text-sm font-semibold transition-all cursor-pointer",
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
  );
}

