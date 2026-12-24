"use client";

import { ArrowLeft, ArrowRight, Star } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import type { CourseReviewDto } from "@/features/courses/types";
import { cn } from "@/lib/utils/cn";

export interface CourseReviewsSectionProps {
  reviews?: CourseReviewDto[];
  className?: string;
}

const DEFAULT_REVIEWS: CourseReviewDto[] = [
  {
    id: "1",
    author: "Sabo Masties",
    role: "Founder @ Rolex",
    rating: 5,
    content:
      "Creating professional paystubs has never been this easy. The process was simple, fast, and the final document looked clean and professional. Highly recommended!",
  },
  {
    id: "2",
    author: "Sam",
    role: "Founder @ Migeko",
    rating: 5,
    content:
      "I needed a paystub quickly and Paystubs USA made the entire process straightforward. I could enter my information, review the document, and download it without creating.",
  },
  {
    id: "3",
    author: "Arif Rahman",
    role: "Digital Lead @ ShopUp",
    rating: 5,
    content:
      "One of the most practical and well-structured courses in Bangladesh. The live campaign setup and server-side tracking lessons were pure gold.",
  },
];

export function CourseReviewsSection({
  reviews = DEFAULT_REVIEWS,
  className,
}: CourseReviewsSectionProps) {
  const t = useTranslations("courseDetails");
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevReview = () => {
    setCurrentIndex((prev) => (prev > 0 ? prev - 1 : reviews.length - 2));
  };

  const nextReview = () => {
    setCurrentIndex((prev) => (prev < reviews.length - 2 ? prev + 1 : 0));
  };

  return (
    <div className={cn("flex flex-col font-plus-jakarta-sans", className)}>
      {/* Header */}
      <div>
        <h2 className="font-manrope text-xl sm:text-2xl font-bold uppercase tracking-wide text-neutral-900">
          {t("reviewsEyebrow")}
        </h2>
        <p className="mt-1.5 text-xs sm:text-sm text-neutral-500 font-normal leading-relaxed max-w-2xl">
          {t("reviewsSubtitle")}
        </p>
      </div>

      {/* Reviews Cards Grid */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
        {reviews.slice(currentIndex, currentIndex + 2).map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-[14px] border border-neutral-200/80 bg-white p-5 sm:p-6 shadow-xs transition-shadow hover:shadow-sm"
          >
            <div>
              {/* Star Rating */}
              <div className="flex items-center gap-1 text-amber-400">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                ))}
              </div>

              {/* Quote Content */}
              <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-neutral-700 font-normal">
                {item.content}
              </p>
            </div>

            {/* Author Info */}
            <div className="mt-5 border-t border-neutral-100 pt-3">
              <span className="block text-sm font-bold text-neutral-900">
                {item.author}
              </span>
              <span className="block text-xs font-medium text-neutral-500">
                {item.role}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Slider Controls */}
      <div className="mt-6 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={prevReview}
          aria-label="Previous Review"
          className="flex size-9 items-center justify-center rounded-[8px] border border-neutral-300 bg-white text-neutral-700 transition-colors hover:border-brand-action hover:text-brand-action cursor-pointer"
        >
          <ArrowLeft className="size-4" />
        </button>
        <button
          type="button"
          onClick={nextReview}
          aria-label="Next Review"
          className="flex size-9 items-center justify-center rounded-[8px] bg-neutral-900 text-white transition-colors hover:bg-brand-action cursor-pointer"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>
    </div>
  );
}

