import type { IProductRepository } from "../repositories/IProductRepository";
import type { ProductDto, ProductListResponse, ProductQueryParams } from "../types";

export class ProductService {
  private readonly repository: IProductRepository;

  constructor(repository: IProductRepository) {
    this.repository = repository;
  }

  public async getProductList(
    locale: string,
    params?: ProductQueryParams,
  ): Promise<ProductListResponse> {
    return this.repository.getProducts(locale, params);
  }

  public async getProductBySlug(slug: string, locale: string): Promise<ProductDto | null> {
    if (!slug) {
      throw new Error("Product slug must not be empty");
    }
    return this.repository.getProductBySlug(slug, locale);
  }
}
