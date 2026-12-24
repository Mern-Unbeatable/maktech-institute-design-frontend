import type { ProductDto, ProductListResponse, ProductQueryParams } from "../types";

export interface IProductRepository {
  getProducts(locale: string, params?: ProductQueryParams): Promise<ProductListResponse>;
  getProductBySlug(slug: string, locale: string): Promise<ProductDto | null>;
}
