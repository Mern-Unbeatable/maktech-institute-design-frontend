import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { RequireAuth } from "@/features/auth";
import { CheckoutView } from "@/features/checkout";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface CheckoutPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CheckoutPageProps): Promise<Metadata> {
  const { locale } = await params;

  const title = locale === "bn" ? "নিবন্ধন সম্পন্ন করুন" : "Complete Your Enrollment";
  const description =
    locale === "bn"
      ? "আপনার বিবরণ দিন এবং নিরাপদভাবে কোর্স ভর্তি সম্পন্ন করুন।"
      : "You're just one step away from starting your learning journey with MakTech Institute.";

  return buildMetadata({
    title: `${title} | MAKTECH Institute`,
    description,
    pathname: "/checkout",
    locale,
  });
}

/**
 * Localized Checkout Page Server Component:
 * - Fetches initial targeted upsell offer via CheckoutService / container
 * - Renders Breadcrumbs and interactive client-side CheckoutView wrapped in Suspense
 */
export default async function CheckoutPage({ params }: CheckoutPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const checkoutService = container.getCheckoutService();
  const initialUpsellOffer = await checkoutService.getUpsellOffer();

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: locale === "bn" ? "কার্ট" : "Cart",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/cart`,
    },
    {
      name: locale === "bn" ? "চেকআউট" : "Checkout",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/checkout`,
    },
  ];

  return (
    <main className="flex-none overflow-x-clip bg-[#FAF8F5]">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <RequireAuth nextPath="/checkout">
        <Suspense fallback={<div className="bg-[#FAF8F5] py-8" />}>
          <CheckoutView initialUpsellOffer={initialUpsellOffer} />
        </Suspense>
      </RequireAuth>
    </main>
  );
}
