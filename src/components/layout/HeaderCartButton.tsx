"use client";

import { ShoppingCart } from "lucide-react";
import { useLocale } from "next-intl";

import { useCart } from "@/features/cart";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface HeaderCartButtonProps {
  ariaLabel: string;
  className?: string;
  iconClassName?: string;
}

/**
 * Client leaf component for the Header cart button with real-time count badge:
 * - Reads cart item count from CartContext
 * - Renders a vibrant orange badge with count when itemCount > 0
 * - Fully hydration-safe (zero SSR mismatch)
 */
export function HeaderCartButton({
  ariaLabel,
  className,
  iconClassName,
}: HeaderCartButtonProps) {
  const { itemCount, isMounted } = useCart();
  const locale = useLocale();

  const toBengaliNumber = (num: number) => {
    const bengaliDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/[0-9]/g, (d) => bengaliDigits[parseInt(d, 10)] ?? d);
  };

  const displayCount =
    itemCount > 99
      ? "99+"
      : locale === "bn"
        ? toBengaliNumber(itemCount)
        : itemCount;

  return (
    <Link
      href="/cart"
      aria-label={ariaLabel}
      className={cn(
        "relative text-brand-primary flex items-center justify-center transition-opacity hover:opacity-80",
        className,
      )}
    >
      <ShoppingCart
        className={cn("text-brand-primary size-6", iconClassName)}
        aria-hidden="true"
      />

      {isMounted && itemCount > 0 && (
        <span
          className="absolute -top-1.5 -right-1.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-[#FD640F] px-1 font-plus-jakarta-sans text-[10px] font-bold text-white shadow-xs"
          aria-label={`${itemCount} items in cart`}
        >
          {displayCount}
        </span>
      )}
    </Link>
  );
}
