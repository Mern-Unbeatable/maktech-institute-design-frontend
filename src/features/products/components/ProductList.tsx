import type { ProductDto } from "../types";
import { ProductCard } from "./ProductCard";

/**
 * THROWAWAY DEMO COMPONENT
 * Created purely to demonstrate mock ⇄ API data plumbing.
 * Replace or delete once real Figma design specifications are provided.
 */
interface ProductListProps {
  products: ProductDto[];
  locale: string;
}

export function ProductList({ products, locale }: ProductListProps) {
  if (products.length === 0) {
    return <p>No products available.</p>;
  }

  return (
    <section aria-label="Product list" data-demo="true">
      <ul>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCard product={product} locale={locale} />
          </li>
        ))}
      </ul>
    </section>
  );
}
