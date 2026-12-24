import type { MetadataRoute } from "next";

import { env } from "@/config/env";
import { container } from "@/lib/container";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = env.NEXT_PUBLIC_APP_URL.replace(/\/$/, "");
  const entries: MetadataRoute.Sitemap = [];

  // Static marketing routes
  const staticRoutes = ["", "/products"];

  for (const route of staticRoutes) {
    entries.push({
      url: `${baseUrl}${route || "/"}`,
      lastModified: new Date(),
      changeFrequency: route === "" ? "daily" : "weekly",
      priority: route === "" ? 1.0 : 0.8,
    });
  }

  // Dynamic routes from feature services
  try {
    const productService = container.getProductService();
    const { data: products } = await productService.getProductList("en", { limit: 100 });

    for (const product of products) {
      entries.push({
        url: `${baseUrl}/products/${product.slug}`,
        lastModified: new Date(product.publishedAt),
        changeFrequency: "weekly",
        priority: 0.7,
      });
    }
  } catch (error) {
    console.error("Failed to fetch dynamic routes for sitemap:", error);
  }

  return entries;
}
