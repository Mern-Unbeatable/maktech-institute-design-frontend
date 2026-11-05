"use client";

import { useMemo, useState } from "react";

import { Container, Section } from "@/components/common";
import { cn } from "@/lib/utils/cn";

import { CartService } from "../services/CartService";
import type { CartItemDto, CouponDto } from "../types";
import { CartHeader } from "./CartHeader";
import { CartItemList } from "./CartItemList";
import { CartOrderSummary } from "./CartOrderSummary";
import { CartTrustBanner } from "./CartTrustBanner";

export interface CartViewProps {
  initialItems: CartItemDto[];
  locale: string;
  className?: string;
}

/**
 * Composite Cart View component managing client-side interactive cart state:
 * - Coordinates items, removals, coupon applications, and summary calculation
 * - 2-column responsive layout:
 *   - Left column (lg:col-span-7 xl:col-span-8): CartItemList + CartTrustBanner
 *   - Right column (lg:col-span-5 xl:col-span-4): CartOrderSummary (sticky on desktop)
 */
export function CartView({ initialItems, locale, className }: CartViewProps) {
  const [items, setItems] = useState<CartItemDto[]>(initialItems);
  const [appliedCoupon, setAppliedCoupon] = useState<CouponDto | null>(null);

  // In-memory service helper for immediate calculations
  const cartService = useMemo(() => {
    return new CartService({
      getCartItems: async () => items,
      validateCoupon: async (code: string) => {
        const normalized = code.trim().toUpperCase();
        if (normalized === "MAKTECH500") {
          return { code: "MAKTECH500", discountAmount: 500 };
        }
        if (normalized === "SAVE10") {
          return { code: "SAVE10", discountAmount: 800, discountPercentage: 10 };
        }
        return null;
      },
    });
  }, [items]);

  const summary = useMemo(() => {
    return cartService.calculateSummary(items, appliedCoupon);
  }, [cartService, items, appliedCoupon]);

  const handleRemove = (id: string) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleClearCart = () => {
    setItems([]);
    setAppliedCoupon(null);
  };

  const handleApplyCoupon = async (code: string): Promise<boolean> => {
    const coupon = await cartService.validateCoupon(code);
    if (coupon) {
      setAppliedCoupon(coupon);
      return true;
    }
    return false;
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
  };

  return (
    <Section as="section" className={cn("bg-[#FAF8F5] py-8 sm:py-12 min-h-[calc(100vh-140px)]", className)}>
      <Container>
        {/* Header */}
        <CartHeader itemCount={items.length} />

        {/* 2-Column Cart Content Grid */}
        <div className="mt-4 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Items List & Trust Guarantees */}
          <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
            <CartItemList
              items={items}
              locale={locale}
              onRemove={handleRemove}
              onClearCart={handleClearCart}
            />

            <CartTrustBanner />
          </div>

          {/* Right Column: Order Summary & Checkout Card */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-24">
            <CartOrderSummary
              summary={summary}
              appliedCoupon={appliedCoupon}
              onApplyCoupon={handleApplyCoupon}
              onRemoveCoupon={handleRemoveCoupon}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}

