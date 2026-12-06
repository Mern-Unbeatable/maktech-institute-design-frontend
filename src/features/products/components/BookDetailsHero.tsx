"use client";

import {
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ShieldCheck,
  ShoppingBag,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Container, Section } from "@/components/common";
import { useCart } from "@/features/cart";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { ProductDto } from "../types";

export interface BookDetailsHeroProps {
  book: ProductDto;
  locale: string;
  className?: string;
  /** Back-link target. Defaults to the public store; the admin details page passes its list route. */
  backHref?: string;
  /**
   * Visual variant. `store` = public storefront look (default).
   * `admin` = dashboard look: transparent background, peach category pill, regular-weight title,
   * 4:5 hero with a tighter 10px gap, matching the admin "Store Details" design.
   */
  variant?: "store" | "admin";
}

/**
 * Book Details Hero Component translated directly from Figma & mobile UX specifications:
 * - Top: "< Back" navigation button
 * - 2-Column Split Layout:
 *   - Left (Cols 1-6):
 *     - Mobile (< lg): Carousel viewer matching reference (main image with prev/next circular arrows,
 *       "BEST SELLER" badge, counter badge "1/4", touch-swipe support, and horizontal thumbnail row below).
 *     - Desktop (>= lg): 3-image asymmetric gallery (1 portrait on left, 2 stacked on right) matching Figma.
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
  backHref = "/store",
  variant = "store",
}: BookDetailsHeroProps) {
  const t = useTranslations("bookDetails");
  const { addItem, isInCart } = useCart();
  const router = useRouter();
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const [touchStartX, setTouchStartX] = useState<number | null>(null);

  const inCart = isInCart(book.id);
  const isAdmin = variant === "admin";

  const title = book.title[locale] ?? book.title["en"] ?? "";
  const description = book.description[locale] ?? book.description["en"] ?? "";
  const currencySymbol = book.currency === "USD" ? "$" : "৳";

  const handleAddToCart = () => {
    addItem({
      id: book.id,
      slug: book.slug,
      title: {
        en: book.title.en ?? book.title["en"] ?? "",
        bn: book.title.bn ?? book.title["bn"] ?? book.title["en"] ?? "",
      },
      category: book.category,
      categoryBadge: book.category.toUpperCase(),
      courseType: "recorded",
      duration: {
        en: `${book.pages ?? 320} pages e-book`,
        bn: `${book.pages ?? 320} পৃষ্ঠার ই-বুক`,
      },
      instructorName: {
        en: book.author,
        bn: book.author,
      },
      skillLevel: {
        en: "All Levels",
        bn: "সকল স্তর",
      },
      rating: 4.9,
      reviewsCount: 520,
      price: book.price,
      originalPrice: book.originalPrice || Math.round(book.price * 1.33),
      discountBadge: book.discountBadge || "25% OFF",
      currency: book.currency === "USD" ? "USD" : "BDT",
      thumbnail: book.thumbnail || "/books/gallery-open-book.svg",
    });
  };

  const handleBuyNow = () => {
    handleAddToCart();
    router.push("/cart");
  };

  const gallery =
    book.galleryImages && book.galleryImages.length > 0
      ? book.galleryImages
      : [
          book.thumbnail || "/books/gallery-open-book.svg",
          "/books/gallery-library-shelf.svg",
          "/books/gallery-pages-detail.svg",
          "/books/gallery-study-workspace.svg",
        ];

  const discountPercent =
    book.originalPrice && book.originalPrice > book.price
      ? Math.round(((book.originalPrice - book.price) / book.originalPrice) * 100)
      : null;

  const handlePrev = () => {
    setActiveImageIndex((prev) => (prev - 1 + gallery.length) % gallery.length);
  };

  const handleNext = () => {
    setActiveImageIndex((prev) => (prev + 1) % gallery.length);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchStartX(e.touches[0]?.clientX ?? null);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX === null) return;
    const touchEndX = e.changedTouches[0]?.clientX ?? touchStartX;
    const diff = touchStartX - touchEndX;
    if (diff > 45) {
      handleNext();
    } else if (diff < -45) {
      handlePrev();
    }
    setTouchStartX(null);
  };

  return (
    <Section
      as="section"
      className={cn(
        isAdmin ? "bg-transparent pt-0 pb-8 sm:pb-10" : "bg-[#FAF8F5] pt-6 sm:pt-8 pb-10 sm:pb-14",
        className,
      )}
    >
      <Container>
        {/* Back navigation button */}
        <div className="mb-6 sm:mb-8">
          <Link
            href={backHref}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-neutral-600 hover:text-neutral-900 transition-colors"
          >
            <ChevronLeft className="size-4" aria-hidden="true" />
            <span>{t("back")}</span>
          </Link>
        </div>

        {/* 2-Column Hero Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Image Gallery (Mobile Carousel vs Desktop Asymmetric Grid) */}
          <div className="lg:col-span-6 w-full">
            {/* 1. Mobile Gallery Layout (< lg) */}
            <div className="block lg:hidden w-full">
              {/* Main Image Viewport with Controls */}
              <div
                className="relative aspect-[4/5] sm:aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-neutral-100 shadow-xs border border-neutral-200/70 select-none touch-pan-y"
                onTouchStart={handleTouchStart}
                onTouchEnd={handleTouchEnd}
              >
                <Image
                  src={gallery[activeImageIndex] ?? book.thumbnail}
                  alt={`${title} preview ${activeImageIndex + 1}`}
                  fill
                  priority={activeImageIndex === 0}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-opacity duration-200"
                />

                {/* Best Seller Pill Badge (Top Left) */}
                {book.isBestSeller && (
                  <span className="absolute top-4 left-4 z-10 rounded-full bg-[#1e2338] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-sm">
                    {t("bestSeller")}
                  </span>
                )}

                {/* Prev Arrow Button */}
                {gallery.length > 1 && (
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 -translate-y-1/2 z-10 flex size-9 sm:size-10 items-center justify-center rounded-full bg-white/95 text-neutral-800 shadow-md backdrop-blur-xs transition-transform hover:bg-white active:scale-90 cursor-pointer"
                  >
                    <ChevronLeft className="size-5" aria-hidden="true" />
                  </button>
                )}

                {/* Next Arrow Button */}
                {gallery.length > 1 && (
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 -translate-y-1/2 z-10 flex size-9 sm:size-10 items-center justify-center rounded-full bg-white/95 text-neutral-800 shadow-md backdrop-blur-xs transition-transform hover:bg-white active:scale-90 cursor-pointer"
                  >
                    <ChevronRight className="size-5" aria-hidden="true" />
                  </button>
                )}

                {/* Counter Badge (Bottom Right, e.g. 1/4) */}
                {gallery.length > 1 && (
                  <div className="absolute bottom-3.5 right-3.5 z-10 rounded-full bg-neutral-900/80 px-2.5 py-0.5 text-xs font-semibold text-white backdrop-blur-xs tracking-wider shadow-sm">
                    {activeImageIndex + 1}/{gallery.length}
                  </div>
                )}
              </div>

              {/* Thumbnails Row Below Main Image */}
              {gallery.length > 1 && (
                <div className="mt-3.5 flex items-center gap-2.5 sm:gap-3 overflow-x-auto no-scrollbar pb-1">
                  {gallery.map((img, idx) => {
                    const isActive = idx === activeImageIndex;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActiveImageIndex(idx)}
                        aria-label={`View image ${idx + 1}`}
                        className={cn(
                          "relative size-16 sm:size-20 shrink-0 rounded-[14px] overflow-hidden bg-neutral-100 transition-all cursor-pointer p-0.5",
                          isActive
                            ? "border-2 border-neutral-900 ring-1 ring-neutral-900 shadow-xs scale-[1.02]"
                            : "border border-neutral-300/80 opacity-60 hover:opacity-100 hover:border-neutral-400"
                        )}
                      >
                        <div className="relative w-full h-full rounded-[10px] overflow-hidden">
                          <Image
                            src={img}
                            alt={`${title} thumbnail ${idx + 1}`}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </div>

            {/* 2. Desktop Gallery Layout (>= lg) - Exact Figma Asymmetric Split */}
            <div className={cn("hidden lg:grid grid-cols-2", isAdmin ? "gap-2.5" : "gap-4")}>
              {/* Primary Portrait Image (Left) */}
              <div
                onClick={() => setActiveImageIndex(0)}
                className={cn(
                  "relative w-full overflow-hidden rounded-[16px] bg-neutral-100 shadow-xs cursor-pointer group",
                  isAdmin ? "aspect-4/5" : "aspect-3/4",
                )}
              >
                <Image
                  src={gallery[activeImageIndex] ?? gallery[0] ?? book.thumbnail}
                  alt={`${title} cover preview`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 50vw, 30vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-102"
                />
                {book.isBestSeller && (
                  <span className="absolute top-4 left-4 z-10 rounded-full bg-[#1e2338] px-3 py-1 text-[11px] font-bold tracking-wider text-white uppercase shadow-sm">
                    {t("bestSeller")}
                  </span>
                )}
              </div>

              {/* 2 Stacked Images (Right) */}
              <div className={cn("grid grid-rows-2 h-full", isAdmin ? "gap-2.5" : "gap-4")}>
                {/* Stacked Image 1 (Top) */}
                <div
                  onClick={() => setActiveImageIndex(1 % gallery.length)}
                  className="relative h-full min-h-[160px] w-full overflow-hidden rounded-[16px] bg-neutral-100 shadow-xs cursor-pointer group"
                >
                  <Image
                    src={gallery[1] ?? "/books/gallery-library-shelf.svg"}
                    alt={`${title} library atmosphere`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-102"
                  />
                </div>

                {/* Stacked Image 2 (Bottom) */}
                <div
                  onClick={() => setActiveImageIndex(2 % gallery.length)}
                  className="relative h-full min-h-[160px] w-full overflow-hidden rounded-[16px] bg-neutral-100 shadow-xs cursor-pointer group"
                >
                  <Image
                    src={gallery[2] ?? "/books/gallery-pages-detail.svg"}
                    alt={`${title} reading detail`}
                    fill
                    sizes="(max-width: 1024px) 50vw, 20vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-102"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Book Meta & Purchase Details */}
          <div className="lg:col-span-6 flex flex-col font-plus-jakarta-sans">
            {/* Category */}
            <div>
              {isAdmin ? (
                <span className="inline-flex rounded-full bg-[#FFDBCD] px-2.5 py-0.5 font-plus-jakarta-sans text-xs font-medium text-[#FD640F]">
                  {book.category}
                </span>
              ) : (
                <span className="font-plus-jakarta-sans text-[11px] font-semibold text-[#FD640F] uppercase tracking-wider">
                  {book.category}
                </span>
              )}
            </div>

            {/* Title */}
            <h1
              className={cn(
                "mt-2 font-manrope text-2xl sm:text-3xl lg:text-[40px] text-neutral-900 leading-tight",
                isAdmin ? "font-normal" : "font-bold",
              )}
            >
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
                onClick={handleBuyNow}
                className="flex items-center justify-center gap-2 rounded-[12px] bg-[#FD640F] px-8 py-3.5 text-sm sm:text-base font-semibold text-white shadow-md hover:bg-[#e05609] active:scale-95 transition-all cursor-pointer font-plus-jakarta-sans"
              >
                <span>{t("buyNow")}</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={handleAddToCart}
                className={cn(
                  "flex items-center justify-center gap-2 rounded-[12px] px-6 py-3.5 text-sm sm:text-base font-semibold shadow-2xs transition-all cursor-pointer font-plus-jakarta-sans",
                  inCart
                    ? "bg-emerald-50 border border-emerald-300 text-emerald-700"
                    : "border border-neutral-300 bg-white text-neutral-800 hover:bg-neutral-50 active:scale-95",
                )}
              >
                {inCart ? (
                  <>
                    <Check className="size-4 text-emerald-600" aria-hidden="true" />
                    <span>Added to cart</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="size-4 text-neutral-700" aria-hidden="true" />
                    <span>{t("addToCart")}</span>
                  </>
                )}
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
