"use client";

import {
  ArrowRight,
  Check,
  ChevronLeft,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Container, Section } from "@/components/common";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { ProductDto } from "../types";

export interface BookDetailsHeroProps {
  book: ProductDto;
  locale: string;
  className?: string;
}

/**
 * Book Details Hero Component translated directly from Figma specification:
 * - Top: "< Back" navigation button
 * - 2-Column Split Layout:
 *   - Left (Cols 1-6): 3-image asymmetric gallery
 *     (1 portrait on left, 2 stacked landscape on right)
 *   - Right (Cols 7-12):
 *     - Category label in brand orange (#FD640F)
 *     - Manrope bold book title
 *     - "Written by {author}"
 *     - Price row with active price, struck-through original price, and "Save X%" pill
 *     - Summary description paragraph
 *     - Feature checkmarks (Lifetime access, Instant download, Free updates)
 *     - Dual CTAs: Orange "Buy now →" and White "Add to cart" with ShoppingBag icon
 *     - Security guarantee: "Secure checkout • 7-day satisfaction guarantee"
 */
export function BookDetailsHero({
  book,
  locale,
  className,
}: BookDetailsHeroProps) {
  const t = useTranslations("bookDetails");

  const title = book.title[locale] ?? book.title["en"] ?? "";
  const description = book.description[locale] ?? book.description["en"] ?? "";
  const currencySymbol = book.currency === "USD" ? "$" : "৳";

  const gallery = book.galleryImages && book.galleryImages.length >= 3
    ? book.galleryImages
    : [
        book.thumbnail || "/books/gallery-open-book.svg",
        "/books/gallery-library-shelf.svg",
        "/books/gallery-pages-detail.svg",
      ];

  const discountPercent =
    book.originalPrice && book.originalPrice > book.price
      ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
      : null;

  return (
    <Section as="section" className={cn("bg-[#FAF8F5] pt-6 sm:pt-8 pb-10 sm:pb-14", className)}>
      <Container>
        {/* Back navigation button */}
        <div className="mb-6 sm:mb-8">
          <Link
            href="/store"
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            <span>{t("back")}</span>
          </Link>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: 3-Image Gallery */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Primary Portrait Image (Left) */}
            <div className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden rounded-[16px] bg-neutral-100 shadow-xs">
              <Image
                src={gallery[0] ?? book.thumbnail}
                alt={`${title} cover preview`}
                fill
                priority
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 30vw"
                className="object-cover"
              />
            </div>

            {/* 2 Stacked Images (Right) */}
            <div className="grid grid-rows-2 gap-4 h-full">
              {/* Stacked Image 1 (Top) */}
              <div className="relative aspect-[16/10] sm:aspect-auto sm:h-full w-full overflow-hidden rounded-[16px] bg-neutral-100 shadow-xs">
                <Image
                  src={gallery[1] ?? "/books/gallery-library-shelf.svg"}
                  alt={`${title} library atmosphere`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>

              {/* Stacked Image 2 (Bottom) */}
              <div className="relative aspect-[16/10] sm:aspect-auto sm:h-full w-full overflow-hidden rounded-[16px] bg-neutral-100 shadow-xs">
                <Image
                  src={gallery[2] ?? "/books/gallery-pages-detail.svg"}
                  alt={`${title} reading detail`}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: Book Meta & Purchase Details */}
          <div className="lg:col-span-6 flex flex-col font-plus-jakarta-sans">
            {/* Category */}
            <div>
              <span className="font-plus-jakarta-sans text-[11px] font-semibold text-[#FD640F] uppercase tracking-wider">
                {book.category}
              </span>
            </div>

            {/* Title */}
            <h1 className="mt-2 font-manrope text-2xl sm:text-3xl lg:text-[40px] font-bold text-neutral-900 leading-tight">
              {title}
            </h1>

            {/* Author */}
            <p className="mt-2 text-xs sm:text-sm font-medium text-neutral-600">
              {t("writtenBy", { author: book.author })}
            </p>

            {/* Price Row */}
            <div className="mt-4 flex items-center gap-3">
              <span className="font-manrope text-2xl sm:text-3xl font-bold text-neutral-900">
                {currencySymbol}
                {book.price.toFixed(2)}
              </span>

              {book.originalPrice && book.originalPrice > book.price && (
                <span className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-400 line-through">
                  {currencySymbol}
                  {book.originalPrice.toFixed(2)}
                </span>
              )}

              {discountPercent && (
                <span className="rounded-full border border-emerald-200/80 bg-emerald-50 px-2.5 py-0.5 text-xs font-bold text-emerald-700">
                  {t("savePercent", { percent: discountPercent })}
                </span>
              )}
            </div>

            {/* Short Description */}
            <p className="mt-4 text-sm sm:text-[15px] font-normal leading-relaxed text-neutral-600">
              {description}
            </p>

            {/* Checkmark Highlights */}
            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm font-medium text-neutral-700">
              <div className="flex items-center gap-1.5">
                <Check className="size-4 text-emerald-600 stroke-[2.5]" aria-hidden="true" />
                <span>{t("lifetimeAccess")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="size-4 text-emerald-600 stroke-[2.5]" aria-hidden="true" />
                <span>{t("instantDownload")}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Check className="size-4 text-emerald-600 stroke-[2.5]" aria-hidden="true" />
                <span>{t("freeUpdates")}</span>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 sm:gap-4">
              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-[12px] bg-[#FD640F] px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-[#e05609] active:scale-95 transition-all cursor-pointer font-plus-jakarta-sans"
              >
                <span>{t("buyNow")}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                className="flex items-center justify-center gap-2 rounded-[12px] border border-neutral-300 bg-white px-6 py-3.5 text-sm sm:text-base font-semibold text-neutral-800 shadow-2xs hover:bg-neutral-50 active:scale-95 transition-all cursor-pointer font-plus-jakarta-sans"
              >
                <ShoppingBag className="size-4 text-neutral-700" aria-hidden="true" />
                <span>{t("addToCart")}</span>
              </button>
            </div>

            {/* Micro-guarantee */}
            <div className="mt-4 flex items-center gap-2 text-xs text-neutral-500 font-normal">
              <ShieldCheck className="size-4 text-neutral-400 shrink-0" aria-hidden="true" />
              <span>{t("guarantee")}</span>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

