import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd, JsonLd } from "@/components/seo";
import { env } from "@/config/env";
import {
  BookDetailsHero,
  BookInfoSection,
  BookWhySection,
  mockProducts,
  type ProductDto,
} from "@/features/products";
import { container } from "@/lib/container";
import { buildMetadata, buildProductSchema } from "@/lib/seo";

interface BookDetailsPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateStaticParams() {
  return mockProducts.map((p: ProductDto) => ({
    slug: p.slug,
  }));
}

export async function generateMetadata({
  params,
}: BookDetailsPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const productService = container.getProductService();
  const book = await productService.getProductBySlug(slug, locale);

  if (!book) {
    return {
      title: "Book Not Found | MAKTECH Institute",
      description: "The requested book could not be found.",
    };
  }

  const title = book.title[locale] ?? book.title["en"] ?? "";
  const description = book.description[locale] ?? book.description["en"] ?? "";

  return buildMetadata({
    title: `${title} | MAKTECH Store`,
    description,
    pathname: `/store/${slug}`,
    locale,
    type: "article",
    publishedTime: book.publishedAt,
  });
}

/**
 * Book Details Page translated directly from Figma specification:
 * - Section 1: BookDetailsHero with 3-image gallery, Title, Price, Checkmarks, CTAs, Guarantee
 * - Section 2: BookWhySection with 4 numbered cards (01-04)
 * - Section 3: BookInfoSection with rich description, What You'll Learn, and At A Glance spec table
 */
export default async function BookDetailsPage({ params }: BookDetailsPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const productService = container.getProductService();
  const book = await productService.getProductBySlug(slug, locale);

  if (!book) {
    notFound();
  }

  const title = book.title[locale] ?? book.title["en"] ?? "";

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: locale === "bn" ? "স্টোর" : "Store",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/store`,
    },
    {
      name: title,
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/store/${slug}`,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FAF8F5]">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <JsonLd data={buildProductSchema(book, locale)} />

      {/* 1. Book Details Hero & Gallery */}
      <BookDetailsHero book={book} locale={locale} />

      {/* 2. "Why this book?" Features Section */}
      {/* <BookWhySection book={book} locale={locale} /> */}

      {/* 3. Book Information & "AT A GLANCE" Specs */}
      <BookInfoSection book={book} locale={locale} />
    </main>
  );
}
