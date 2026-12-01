"use client";

import { Eye } from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { ProductDto } from "../types";

export interface EBookCardProps {
  product: ProductDto;
  locale: string;
  className?: string;
  hidePrice?: boolean;
  showViewButton?: boolean;
  viewButtonLabel?: string;
  viewHref?: string;
  onView?: (product: ProductDto) => void;
}

/**
 * E-Book Card translated directly from Figma Store specification:
 * - Rounded card container (#F2F0ED / white with rounded-[14px])
 * - Top book thumbnail preview (aspect-[4/3] with rounded-[10px])
 * - Category pill / label in brand action orange (#FD640F)
 * - Title (Plus Jakarta Sans bold 15px)
 * - Author ("by Author Name", text-xs text-neutral-500)
 * - Pricing row (৳200.00 in bold and original struck-through price ৳400.00)
 *
 * EXTENSION:
 * - Supports `hidePrice` to conceal the pricing row in student dashboard.
 * - Supports `showViewButton` to render a primary "View" / "পড়ুন" action button.
 * - Supports `onView` callback to intercept card and button clicks for reader modals.
 */
export function EBookCard({
  product,
  locale,
  className,
  hidePrice = false,
  showViewButton = false,
  viewButtonLabel,
  viewHref,
  onView,
}: EBookCardProps) {
  const t = useTranslations("storePage");

  const title = product.title[locale] ?? product.title["en"] ?? "";
  const currency = product.currency === "BDT" ? "৳" : "$";

  let authorLabel = `by ${product.author}`;
  try {
    authorLabel = t("byAuthor", { author: product.author });
  } catch {
    authorLabel = locale === "bn" ? `লেখক: ${product.author}` : `by ${product.author}`;
  }

  const handleCardClick = (e: React.MouseEvent) => {
    if (onView) {
      e.preventDefault();
      onView(product);
    }
  };

  const handleButtonClick = (e: React.MouseEvent) => {
    if (onView) {
      e.preventDefault();
      e.stopPropagation();
      onView(product);
    }
  };

  const buttonText = viewButtonLabel ?? (locale === "bn" ? "পড়ুন" : "View");

  return (
    <Link
      href={viewHref ?? `/store/${product.slug}`}
      onClick={handleCardClick}
      className="block group/link focus:outline-none"
    >
      <article
        className={cn(
          "group flex flex-col rounded-[14px] bg-[#F2F0ED] p-3 sm:p-3.5 shadow-xs transition-all duration-200 group-hover/link:-translate-y-1 group-hover/link:shadow-md font-plus-jakarta-sans",
          className,
        )}
      >
        {/* Book Cover Image */}
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-neutral-900">
          <Image
            src={product.thumbnail || "/books/growth-marketing-playbook.svg"}
            alt={title}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-300 group-hover/link:scale-105"
          />
        </div>

        {/* Book Info */}
        <div className="mt-3.5 flex flex-col flex-1">
          {/* Category */}
          <p className="text-[11px] font-semibold text-[#FD640F] uppercase tracking-wide">
            {product.category}
          </p>

          {/* Title */}
          <h3 className="mt-1 font-plus-jakarta-sans text-sm sm:text-[15px] font-bold text-neutral-900 leading-snug line-clamp-1 group-hover/link:text-[#FD640F] transition-colors">
            {title}
          </h3>

          {/* Author */}
          <p className="mt-1 text-xs text-neutral-500 font-normal">
            {authorLabel}
          </p>

          {/* Action Row / Price Row */}
          {showViewButton ? (
            <div className="mt-3 pt-2.5 border-t border-neutral-300/40">
              <button
                type="button"
                onClick={handleButtonClick}
                className="w-full h-9 bg-[#FD640F] hover:bg-[#ea580c] active:bg-[#c2410c] text-white rounded-[10px] text-xs sm:text-sm font-semibold flex items-center justify-center gap-1.5 transition-colors shadow-2xs cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FD640F]/30"
              >
                <Eye className="size-4 shrink-0" />
                <span>{buttonText}</span>
              </button>
            </div>
          ) : !hidePrice ? (
            <div className="mt-2.5 flex items-baseline gap-2 pt-1 border-t border-neutral-300/40">
              <span className="font-manrope text-sm sm:text-[15px] font-bold text-[#FD640F]">
                {currency}
                {product.price.toFixed(2)}
              </span>

              {product.originalPrice && product.originalPrice > product.price && (
                <span className="font-plus-jakarta-sans text-xs text-neutral-400 line-through">
                  {currency}
                  {product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
          ) : null}
        </div>
      </article>
    </Link>
  );
}
