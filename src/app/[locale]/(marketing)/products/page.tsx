import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container, Section } from "@/components/common";
import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { ProductList } from "@/features/products";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface ProductsPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ page?: string; limit?: string; category?: string }>;
}

export async function generateMetadata({ params }: ProductsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "products" });

  return buildMetadata({
    title: t("title"),
    description: t("subtitle"),
    pathname: "/products",
    locale,
  });
}

/**
 * THROWAWAY DEMO PAGE
 * Purely semantic, unstyled plumbing page to verify mock ⇄ API switching and i18n.
 */
export default async function ProductsPage({ params, searchParams }: ProductsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const resolvedSearchParams = await searchParams;
  const page = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page, 10) : 1;
  const limit = resolvedSearchParams.limit ? parseInt(resolvedSearchParams.limit, 10) : 10;
  const category = resolvedSearchParams.category;

  const t = await getTranslations("products");
  const productService = container.getProductService();
  const response = await productService.getProductList(locale, { page, limit, category });

  const breadcrumbs = [
    { name: locale === "bn" ? "হোম" : "Home", url: `${env.NEXT_PUBLIC_APP_URL}/${locale}` },
    { name: t("title"), url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/products` },
  ];

  return (
    <Section as="main" data-demo="true">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Container>
        <header>
          <h1>{t("title")}</h1>
          <p>{t("subtitle")}</p>
        </header>

        <section>
          <p>
            {t("totalCount", {
              total: response.meta.total,
              page: response.meta.page,
              totalPages: response.meta.totalPages,
            })}
          </p>
          <ProductList products={response.data} locale={locale} />
        </section>
      </Container>
    </Section>
  );
}
