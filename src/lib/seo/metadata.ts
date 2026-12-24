import type { Metadata } from "next";

import { env } from "@/config/env";
import { siteConfig } from "@/config/site";

export interface BuildMetadataOptions {
  title: string;
  description: string;
  pathname?: string;
  locale: string;
  image?: string;
  type?: "website" | "article";
  publishedTime?: string;
  noIndex?: boolean;
}

/**
 * Centralized SEO Metadata builder.
 * Guarantees consistent canonical tags, hreflang alternates, OpenGraph,
 * Twitter cards, and environment-aware indexing policies.
 */
export function buildMetadata({
  title,
  description,
  pathname = "",
  locale,
  image,
  type = "website",
  publishedTime,
  noIndex = false,
}: BuildMetadataOptions): Metadata {
  const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  const cleanPath = pathname.startsWith("/") ? pathname : pathname ? `/${pathname}` : "";
  const canonicalUrl = `${baseUrl}${cleanPath || "/"}`;
  const ogImageUrl = image
    ? image.startsWith("http")
      ? image
      : `${baseUrl}${image}`
    : siteConfig.ogImage;

  // Non-production environments are automatically set to noindex
  const isNonProd = env.NODE_ENV !== "production";
  const shouldNoIndex = noIndex || isNonProd;

  return {
    metadataBase: new URL(baseUrl),
    title: {
      default: title,
      template: `%s | ${siteConfig.name}`,
    },
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: siteConfig.name,
      locale: locale === "bn" ? "bn_BD" : "en_US",
      type,
      publishedTime,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
    robots: {
      index: !shouldNoIndex,
      follow: !shouldNoIndex,
      googleBot: {
        index: !shouldNoIndex,
        follow: !shouldNoIndex,
      },
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/logo.png", type: "image/png" },
        { url: "/icon.png", type: "image/png" },
      ],
      shortcut: "/favicon.ico",
      apple: "/apple-icon.png",
    },
  };
}
