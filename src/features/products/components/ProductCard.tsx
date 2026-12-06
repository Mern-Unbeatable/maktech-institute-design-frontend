import { ProductCard as CommonProductCard } from "@/components/common/ProductCard";

import type { ProductDto } from "../types";

export interface FeatureProductCardProps {
  product: ProductDto;
  locale: string;
}

/**
 * Feature ProductCard adapter that delegates to the Common Figma ProductCard.
 */
export function ProductCard({ product, locale }: FeatureProductCardProps) {
  const title = product.title[locale] ?? product.title["en"] ?? "";
  const description = product.description[locale] ?? product.description["en"] ?? "";

  return (
    <CommonProductCard
      id={product.id}
      title={title}
      description={description}
      thumbnail={product.thumbnail ?? "/hero_student.png"}
      href={`/products/${product.slug}`}
      price={product.price}
      variant="live"
      availableSeats={3}
      startDate="31 Oct"
    />
  );
}
