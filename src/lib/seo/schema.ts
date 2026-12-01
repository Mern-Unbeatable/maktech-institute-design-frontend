import { env } from "@/config/env";
import { siteConfig } from "@/config/site";
import type { ProductDto } from "@/features/products/types";

/**
 * Generates Schema.org Organization structured data.
 */
export function buildOrganizationSchema(): Record<string, unknown> {
  const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    url: baseUrl,
    logo: `${baseUrl}/favicon.ico`,
    sameAs: [siteConfig.links.twitter, siteConfig.links.github],
  };
}

/**
 * Generates Schema.org WebSite structured data with SearchAction.
 */
export function buildWebSiteSchema(locale: string): Record<string, unknown> {
  const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");

  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: `${baseUrl}/${locale}`,
    inLanguage: locale === "bn" ? "bn-BD" : "en-US",
  };
}

export interface BreadcrumbItem {
  name: string;
  url: string;
}

/**
 * Generates Schema.org BreadcrumbList structured data.
 */
export function buildBreadcrumbListSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}

/**
 * Generates Schema.org Course/Product structured data.
 */
export function buildProductSchema(product: ProductDto, locale: string): Record<string, unknown> {
  const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  const title = product.title[locale] ?? product.title["en"] ?? "";
  const description = product.description[locale] ?? product.description["en"] ?? "";

  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: title,
    description,
    provider: {
      "@type": "EducationalOrganization",
      name: siteConfig.name,
      sameAs: baseUrl,
    },
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: product.currency,
      availability: "https://schema.org/InStock",
      url: `${baseUrl}/${locale}/products/${product.slug}`,
    },
  };
}
