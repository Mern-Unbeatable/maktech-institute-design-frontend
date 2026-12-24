"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import { Container, Section } from "@/components/common";
import { useCart } from "@/features/cart";
import { Link } from "@/i18n/navigation";
import { container } from "@/lib/container";
import { cn } from "@/lib/utils/cn";

import type {
  MobileBankingProvider,
  PaymentMethodType,
  StudentInfoDto,
  UpsellOfferDto,
} from "../types";
import { CheckoutHeader } from "./CheckoutHeader";
import { CheckoutOrderSummary } from "./CheckoutOrderSummary";
import { CheckoutPaymentMethod } from "./CheckoutPaymentMethod";
import {
  CheckoutStudentInfoForm,
  normalizeCheckoutPhone,
} from "./CheckoutStudentInfoForm";
import { CheckoutUpsellModal } from "./CheckoutUpsellModal";

export interface CheckoutViewProps {
  initialUpsellOffer: UpsellOfferDto;
  className?: string;
}

/**
 * Composite Checkout View component:
 * - Coordinates student info, payment method selection, real-time cart summary
 * - Detects checkout navigation from cart (?from=cart) and triggers category-targeted upsell modal
 * - Connects "+ Add This Course" to live CartContext
 */
export function CheckoutView({
  initialUpsellOffer,
  className,
}: CheckoutViewProps) {
  const t = useTranslations("checkout");
  const searchParams = useSearchParams();
  const { items, addItem, appliedCoupon, applyCoupon, removeCoupon } = useCart();
  const checkoutItems = useMemo(
    () => items.filter((item) => item.isSelected !== false),
    [items],
  );

  // Student Info Form State (pre-filled with clean realistic defaults)
  const [formData, setFormData] = useState<StudentInfoDto>({
    fullName: "Arif Hossain",
    phoneNumber: "01",
    emailAddress: "arif.hossain@example.com",
  });

  // Payment Selection State
  const [selectedMethod, setSelectedMethod] = useState<PaymentMethodType>("mobile_banking");
  const [selectedProvider, setSelectedProvider] = useState<MobileBankingProvider>("bkash");

  // Upsell Offer State
  const [upsellOffer, setUpsellOffer] = useState<UpsellOfferDto>(initialUpsellOffer);
  const [isUpsellOpen, setIsUpsellOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderCompleteId, setOrderCompleteId] = useState<string | null>(null);

  // Trigger Upsell Modal if user came from Cart page or on first checkout visit
  useEffect(() => {
    const fromCart = searchParams.get("from") === "cart";
    const hasSeenUpsell = sessionStorage.getItem("maktech_checkout_upsell_shown");

    if ((fromCart || !hasSeenUpsell) && checkoutItems.length > 0) {
      // Find category of first selected cart item and fetch targeted upsell
      const firstCategory = checkoutItems[0]?.category;
      const checkoutService = container.getCheckoutService();

      checkoutService.getUpsellOffer(firstCategory).then((offer) => {
        setUpsellOffer(offer);
        setIsUpsellOpen(true);
        sessionStorage.setItem("maktech_checkout_upsell_shown", "true");
      });
    }
  }, [searchParams, checkoutItems]);

  const handleFormFieldChange = (field: keyof StudentInfoDto, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [field]: field === "phoneNumber" ? normalizeCheckoutPhone(value) : value,
    }));
  };

  const handleAddUpsell = (offer: UpsellOfferDto) => {
    addItem({
      id: offer.id,
      slug: offer.slug,
      title: {
        en: offer.title["en"] ?? "",
        bn: offer.title["bn"] ?? offer.title["en"] ?? "",
      },
      category: offer.category,
      categoryBadge: "SPECIAL UPSELL",
      courseType: "live",
      duration: {
        en: "48 Live Sessions · 12 Real Projects",
        bn: "৪৮টি লাইভ সেশন · ১২টি বাস্তব প্রজেক্ট",
      },
      instructorName: {
        en: "Lead Instructor",
        bn: "প্রধান প্রশিক্ষক",
      },
      skillLevel: {
        en: "All Levels",
        bn: "সকল স্তর",
      },
      rating: 4.9,
      reviewsCount: 380,
      price: offer.discountedPrice,
      originalPrice: offer.originalPrice,
      discountBadge: `${offer.discountPercentage}% OFF`,
      currency: "BDT",
      thumbnail: offer.thumbnail,
    });
  };

  const handlePayNow = async () => {
    if (!formData.fullName.trim() || !formData.emailAddress.trim() || !/^01\d{9}$/.test(formData.phoneNumber)) {
      alert(t("fillRequiredFields"));
      return;
    }

    if (checkoutItems.length === 0) {
      return;
    }

    setIsSubmitting(true);
    try {
      const checkoutService = container.getCheckoutService();
      const result = await checkoutService.submitOrder({
        studentInfo: formData,
        paymentMethod: selectedMethod,
        paymentProvider: selectedProvider,
        items: checkoutItems,
        coupon: appliedCoupon,
        totalPayable: checkoutItems.reduce((acc, it) => acc + it.price, 0),
      });

      if (result.success) {
        setOrderCompleteId(result.orderId);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const isComplete = Boolean(orderCompleteId);

  // Pay Now is often tapped near the bottom of the long form. After success the page
  // collapses to a short banner — without a scroll reset, mobile stays parked on the footer.
  useEffect(() => {
    if (!orderCompleteId) return;

    const scrollToTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: "auto" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };

    scrollToTop();
    const frame = window.requestAnimationFrame(scrollToTop);
    const t0 = window.setTimeout(scrollToTop, 0);
    const t1 = window.setTimeout(scrollToTop, 50);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(t0);
      window.clearTimeout(t1);
    };
  }, [orderCompleteId]);

  return (
    <Section
      as="section"
      className={cn(
        // Override Section `section-spacing` so short success state does not leave a tall empty band
        "overflow-x-clip bg-[#FAF8F5]",
        isComplete ? "!py-4 sm:!py-6" : "!py-6 sm:!py-10",
        className,
      )}
    >
      <Container className="min-w-0">
        {/* Header */}
        <CheckoutHeader className={isComplete ? "pb-3" : undefined} />

        {!isComplete && checkoutItems.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[16px] border border-neutral-200/80 bg-white p-8 text-center sm:p-12">
            <h2 className="font-manrope text-xl font-bold text-[#1B1C1A] sm:text-2xl">
              {t("noCourseSelectedTitle")}
            </h2>
            <p className="mt-2 max-w-md font-plus-jakarta-sans text-sm text-[#444748]">
              {t("noCourseSelectedDesc")}
            </p>
            <Link
              href="/cart"
              className="mt-6 inline-flex items-center justify-center rounded-[12px] bg-[#FD640F] px-6 py-3 font-plus-jakarta-sans text-sm font-bold text-white shadow-md hover:bg-[#e05609]"
            >
              {t("backToCart")}
            </Link>
          </div>
        ) : isComplete ? (
          <div
            id="checkout-success"
            className="mb-0 flex max-w-full flex-col items-center justify-center gap-3 rounded-[16px] border border-emerald-300 bg-emerald-50 p-5 text-center sm:p-8"
          >
            <div className="flex size-14 items-center justify-center rounded-full bg-emerald-100 text-2xl font-bold text-emerald-600">
              ✓
            </div>
            <h2 className="font-manrope text-xl font-bold text-[#1B1C1A] sm:text-2xl">
              {t("orderSuccessfulTitle")}
            </h2>
            <p className="font-plus-jakarta-sans max-w-md text-sm break-words text-[#444748]">
              {t("orderSuccessfulDesc", { orderId: orderCompleteId ?? "" })}
            </p>
          </div>
        ) : (
          /* 2-Column Responsive Checkout Grid */
          <div className="grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column (Span 7/8): Forms & Payment Methods */}
            <div className="flex min-w-0 flex-col gap-6 lg:col-span-7 xl:col-span-8">
              {/* Step 1: Your Information */}
              <CheckoutStudentInfoForm
                formData={formData}
                onChange={handleFormFieldChange}
              />

              {/* Step 2: Choose Your Payment Method */}
              <CheckoutPaymentMethod
                selectedMethod={selectedMethod}
                onSelectMethod={setSelectedMethod}
                selectedProvider={selectedProvider}
                onSelectProvider={setSelectedProvider}
              />
            </div>

            {/* Right Column (Span 5/4): Order Summary */}
            <div className="min-w-0 lg:sticky lg:top-36 lg:col-span-5 xl:col-span-4">
              <CheckoutOrderSummary
                items={checkoutItems}
                appliedCoupon={appliedCoupon}
                onApplyCoupon={applyCoupon}
                onRemoveCoupon={removeCoupon}
                onPayNow={handlePayNow}
                isSubmitting={isSubmitting}
              />
            </div>
          </div>
        )}

        {/* Special Upsell Modal */}
        <CheckoutUpsellModal
          isOpen={isUpsellOpen}
          onClose={() => setIsUpsellOpen(false)}
          upsellOffer={upsellOffer}
          cartCategoryName={checkoutItems[0]?.category || "Digital Marketing"}
          onAddUpsell={handleAddUpsell}
        />
      </Container>
    </Section>
  );
}

