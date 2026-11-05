"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Container, Section } from "@/components/common";
import { useCart } from "@/features/cart";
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
import { CheckoutStudentInfoForm } from "./CheckoutStudentInfoForm";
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

  // Student Info Form State (pre-filled with clean realistic defaults)
  const [formData, setFormData] = useState<StudentInfoDto>({
    fullName: "Arif Hossain",
    phoneNumber: "+880 1712-345678",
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

    if ((fromCart || !hasSeenUpsell) && items.length > 0) {
      // Find category of first cart item and fetch targeted upsell
      const firstCategory = items[0]?.category;
      const checkoutService = container.getCheckoutService();

      checkoutService.getUpsellOffer(firstCategory).then((offer) => {
        setUpsellOffer(offer);
        setIsUpsellOpen(true);
        sessionStorage.setItem("maktech_checkout_upsell_shown", "true");
      });
    }
  }, [searchParams, items]);

  const handleFormFieldChange = (field: keyof StudentInfoDto, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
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
    if (!formData.fullName.trim() || !formData.emailAddress.trim() || !formData.phoneNumber.trim()) {
      alert(t("fillRequiredFields"));
      return;
    }

    setIsSubmitting(true);
    try {
      const checkoutService = container.getCheckoutService();
      const result = await checkoutService.submitOrder({
        studentInfo: formData,
        paymentMethod: selectedMethod,
        paymentProvider: selectedProvider,
        items,
        coupon: appliedCoupon,
        totalPayable: items.reduce((acc, it) => acc + it.price, 0),
      });

      if (result.success) {
        setOrderCompleteId(result.orderId);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Section as="section" className={cn("bg-[#FAF8F5] py-8 sm:py-12 min-h-screen", className)}>
      <Container>
        {/* Header */}
        <CheckoutHeader />

        {/* Order Completion Banner if paid */}
        {orderCompleteId ? (
          <div className="rounded-[16px] bg-emerald-50 border border-emerald-300 p-8 text-center flex flex-col items-center justify-center gap-3 my-8">
            <div className="size-14 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-2xl">
              ✓
            </div>
            <h2 className="font-manrope text-2xl font-bold text-[#1B1C1A]">
              {t("orderSuccessfulTitle")}
            </h2>
            <p className="font-plus-jakarta-sans text-sm text-[#444748] max-w-md">
              {t("orderSuccessfulDesc", { orderId: orderCompleteId })}
            </p>
          </div>
        ) : (
          /* 2-Column Responsive Checkout Grid */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column (Span 7/8): Forms & Payment Methods */}
            <div className="lg:col-span-7 xl:col-span-8 flex flex-col gap-6">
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
            <div className="lg:col-span-5 xl:col-span-4 lg:sticky lg:top-36">
              <CheckoutOrderSummary
                items={items}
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
          cartCategoryName={items[0]?.category || "Digital Marketing"}
          onAddUpsell={handleAddUpsell}
        />
      </Container>
    </Section>
  );
}

