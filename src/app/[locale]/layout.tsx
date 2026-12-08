import "@/styles/globals.css";

import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { getMessages, setRequestLocale } from "next-intl/server";

import { WebVitals } from "@/components/common";
import {
  MetaPixel,
  OrganizationJsonLd,
  WebSiteJsonLd,
} from "@/components/seo";
import { AuthProvider } from "@/features/auth/context/AuthContext";
import { CartProvider } from "@/features/cart";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils/cn";
import { getLocaleFontClass, getLocaleFontVariables } from "@/styles/fonts";

interface RootLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: RootLayoutProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: locale === "bn" ? "ম্যাকটেক ইনস্টিটিউট" : "MAKTECH Institute",
    description:
      locale === "bn"
        ? "শীর্ষস্থানীয় প্রযুক্তি ও বৃত্তিমূলক প্রশিক্ষণ প্রতিষ্ঠান"
        : "Premier Technology & Vocational Training Institute",
    pathname: "",
    locale,
  });
}

export default async function RootLayout({ children, params }: RootLayoutProps) {
  const { locale } = await params;

  if (!routing.locales.includes(locale as "en" | "bn")) {
    notFound();
  }

  setRequestLocale(locale);
  const messages = await getMessages();

  return (
    <html lang={locale} className={getLocaleFontVariables()} suppressHydrationWarning>
      <head>
        <MetaPixel />
        <OrganizationJsonLd />
        <WebSiteJsonLd locale={locale} />
      </head>
      <body
        className={cn(
          getLocaleFontClass(locale),
          "bg-background text-foreground flex min-h-screen flex-col antialiased",
        )}
        suppressHydrationWarning
      >
        <NextIntlClientProvider messages={messages} locale={locale}>
          <AuthProvider>
            <CartProvider>
              <WebVitals />
              {children}
            </CartProvider>
          </AuthProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
