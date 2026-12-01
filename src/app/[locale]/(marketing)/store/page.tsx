import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CatalogHero, Container, Pagination, Section } from "@/components/common";
import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import {
  EBookCard,
  StoreFilterSidebar,
} from "@/features/products";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface StorePageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    q?: string;
    category?: string;
    minPrice?: string;
    maxPrice?: string;
    page?: string;
  }>;
}

export async function generateMetadata({ params }: StorePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "storePage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/store",
    locale,
  });
}

/**
 * Store / E-Book Catalog Page translated directly from Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Top Hero Section:
 *   - Dark #121212 background with warm ambient glow
 *   - Eyebrow: "LEARN AT YOUR OWN PACE"
 *   - Heading: "Explore our e-book collection."
 *   - Subtitle: "Discover valuable knowledge..."
 *   - Search Bar: Centered 730px input card with orange search button
 *   - Stats: "12+ Expert guides" & "Instant Digital access"
 * - Catalog Section:
 *   - Surface: #FAF8F5
 *   - Left Column: Filters sidebar (Price range inputs, category checklist, Clear all)
 *   - Right Column:
 *     - Header: "CURATED LIBRARY" eyebrow + "Books to move you forward" title + dynamic book count
 *     - Responsive Grid: 4-column EBookCard layout
 *     - Bottom: Centered Pagination bar (< 1 [2] 3 ... 10 >)
 */
export default async function StorePage({ params, searchParams }: StorePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const resolvedSearchParams = await searchParams;

  const resolvedQ = resolvedSearchParams.q ?? "";
  const resolvedCategory = resolvedSearchParams.category ?? "all";
  const resolvedMinPrice = resolvedSearchParams.minPrice ?? "";
  const resolvedMaxPrice = resolvedSearchParams.maxPrice ?? "";
  const resolvedPage = resolvedSearchParams.page
    ? parseInt(resolvedSearchParams.page, 10)
    : 1;

  const t = await getTranslations("storePage");
  const productService = container.getProductService();

  const minPriceNum = resolvedMinPrice ? parseFloat(resolvedMinPrice) : undefined;
  const maxPriceNum = resolvedMaxPrice ? parseFloat(resolvedMaxPrice) : undefined;

  const response = await productService.getProductList(locale, {
    query: resolvedQ,
    category: resolvedCategory,
    minPrice: minPriceNum,
    maxPrice: maxPriceNum,
    page: resolvedPage,
    limit: 12,
  });

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: locale === "bn" ? "স্টোর" : "Store",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/store`,
    },
  ];

  const startItem =
    response.meta.total > 0
      ? (response.meta.page - 1) * response.meta.limit + 1
      : 0;
  const endItem = Math.min(
    response.meta.page * response.meta.limit,
    response.meta.total,
  );

  const subtitleCountText = t("showingCount", {
    start: startItem,
    end: endItem,
    total: response.meta.total,
  });

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />

      {/* 1. Hero Section */}
      <CatalogHero
        eyebrow={t("heroEyebrow")}
        titlePart1={t("heroTitlePart1")}
        titlePart2={t("heroTitlePart2")}
        subtitle={t("heroSubtitle")}
        initialQuery={resolvedQ}
        searchPlaceholder={t("searchPlaceholder")}
        searchButtonText={t("searchButton")}
        searchParamKey="q"
        stats={[
          { value: "12+", label: t("statsGuides") },
          { value: "Instant", label: t("statsAccess") },
        ]}
      />

      {/* 2. Catalog Section */}
      <Section
        as="main"
        id="store-catalog-top"
        className="bg-[#FAF8F5] py-8 sm:py-12 lg:py-16 min-h-[calc(100vh-200px)] scroll-mt-20"
      >
        <Container>
          <StoreFilterSidebar
            currentCategory={resolvedCategory}
            currentMinPrice={resolvedMinPrice}
            currentMaxPrice={resolvedMaxPrice}
            currentQuery={resolvedQ}
            eyebrow={t("curatedLibrary")}
            title={t("catalogTitle")}
            subtitleCount={subtitleCountText}
          >
            {/* E-Books Grid */}
            {response.data.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-5 sm:gap-6">
                {response.data.map((book) => (
                  <EBookCard
                    key={book.id}
                    product={book}
                    locale={locale}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center rounded-[16px] border border-dashed border-neutral-300 bg-white/60 p-12 text-center font-plus-jakarta-sans">
                <p className="text-base font-medium text-neutral-600">
                  {t("noBooksFound")}
                </p>
              </div>
            )}

            {/* Bottom Pagination */}
            {response.meta.totalPages > 1 && (
              <div className="mt-10 sm:mt-12 lg:mt-14">
                <Pagination
                  page={response.meta.page}
                  totalPages={response.meta.totalPages}
                  scrollToId="store-catalog-top"
                />
              </div>
            )}
          </StoreFilterSidebar>
        </Container>
      </Section>
    </>
  );
}

