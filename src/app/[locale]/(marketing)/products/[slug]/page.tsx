import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container, Link, Section } from "@/components/common";
import { BreadcrumbJsonLd, JsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { container } from "@/lib/container";
import { buildMetadata, buildProductSchema } from "@/lib/seo";
import { formatCurrency, formatDate } from "@/lib/utils/formatters";

interface ProductDetailPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const productService = container.getProductService();
  const product = await productService.getProductBySlug(slug, locale);

  if (!product) {
    return {
      title: "Product Not Found | MAKTECH",
      description: "Requested product does not exist.",
    };
  }

  const title = product.title[locale] ?? product.title["en"] ?? "";
  const description = product.description[locale] ?? product.description["en"] ?? "";

  return buildMetadata({
    title,
    description,
    pathname: `/products/${slug}`,
    locale,
    type: "article",
    publishedTime: product.publishedAt,
  });
}

/**
 * THROWAWAY DEMO DETAIL PAGE
 * Plain semantic HTML to verify product detail retrieval and SEO metadata.
 */
export default async function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("products");
  const productService = container.getProductService();
  const product = await productService.getProductBySlug(slug, locale);

  if (!product) {
    notFound();
  }

  const title = product.title[locale] ?? product.title["en"] ?? "";
  const description = product.description[locale] ?? product.description["en"] ?? "";
  const formattedPrice = formatCurrency(product.price, locale, product.currency);
  const formattedDate = formatDate(product.publishedAt, locale);

  const breadcrumbs = [
    { name: locale === "bn" ? "হোম" : "Home", url: `${env.NEXT_PUBLIC_APP_URL}/${locale}` },
    { name: t("title"), url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/products` },
    { name: title, url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/products/${slug}` },
  ];

  return (
    <Section as="main" data-demo="true">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <JsonLd data={buildProductSchema(product, locale)} />
      <Container>
        <nav aria-label="Breadcrumb">
          <Link href="/products">{t("backToList")}</Link>
        </nav>

        <article>
          <header>
            <h1>{title}</h1>
            <p>
              <strong>{t("category")}:</strong> {product.category}
            </p>
            <p>
              <strong>{t("price")}:</strong> {formattedPrice}
            </p>
            <time dateTime={product.publishedAt}>
              {t("published")}: {formattedDate}
            </time>
          </header>

          <section>
            <h2>{t("description")}</h2>
            <p>{description}</p>
          </section>
        </article>
      </Container>
    </Section>
  );
}
