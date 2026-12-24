"use client";

import { Container, Section } from "@/components/common";
import { cn } from "@/lib/utils/cn";

import { useCart } from "../context/CartContext";
import { CartHeader } from "./CartHeader";
import { CartItemList } from "./CartItemList";
import { CartOrderSummary } from "./CartOrderSummary";
import { CartTrustBanner } from "./CartTrustBanner";

export interface CartViewProps {
  locale: string;
  className?: string;
}

/**
 * Composite Cart View component managing client-side interactive cart state:
 * - Powered by global CartContext for persistent localStorage state
 * - Coordinates items, removals, coupon applications, and summary calculation
 * - 2-column responsive layout:
 *   - Left column (lg:col-span-7 xl:col-span-8): CartItemList + CartTrustBanner
 *   - Right column (lg:col-span-5 xl:col-span-4): CartOrderSummary (sticky on desktop)
 */
export function CartView({ locale, className }: CartViewProps) {
  const {
    items,
    removeItem,
    setItemSelected,
    setAllSelected,
    clearCart,
    summary,
    appliedCoupon,
    applyCoupon,
    removeCoupon,
  } = useCart();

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
              onRemove={removeItem}
              onToggleSelect={setItemSelected}
              onToggleSelectAll={setAllSelected}
              onClearCart={clearCart}
            />

            <CartTrustBanner />
          </div>

          {/* Right Column: Order Summary & Checkout Card */}
          <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-36">
            <CartOrderSummary
              summary={summary}
              appliedCoupon={appliedCoupon}
              onApplyCoupon={applyCoupon}
              onRemoveCoupon={removeCoupon}
            />
          </div>
        </div>
      </Container>
    </Section>
  );
}
