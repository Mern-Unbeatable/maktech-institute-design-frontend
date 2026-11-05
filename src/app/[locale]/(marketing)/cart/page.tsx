import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { CartView } from "@/features/cart";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface CartPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: CartPageProps): Promise<Metadata> {
  const { locale } = await params;

  const title = locale === "bn" ? "লার্নিং কার্ট" : "Your Learning Cart";
  const description =
    locale === "bn"
      ? "আপনার নির্বাচিত কোর্সগুলো দেখুন এবং চেকআউট সম্পন্ন করুন।"
      : "You're one step closer to your next big skill. Review your selected courses and continue to checkout.";

  return buildMetadata({
    title: `${title} | MAKTECH Institute`,
    description,
    pathname: "/cart",
    locale,
  });
}

/**
 * Localized Cart Page Server Component:
 * - Fetches initial cart items via CartService / container
 * - Renders Breadcrumbs and interactive client-side CartView
 */
export default async function CartPage({ params }: CartPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const cartService = container.getCartService();
  const items = await cartService.getCartItems();

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: locale === "bn" ? "কার্ট" : "Cart",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/cart`,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <CartView initialItems={items} locale={locale} />
    </main>
  );
}

