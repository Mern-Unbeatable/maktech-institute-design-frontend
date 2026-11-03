import { mockProducts } from "../mocks/productData";
import type { ProductDto, ProductListResponse, ProductQueryParams } from "../types";
import type { IProductRepository } from "./IProductRepository";

export class ProductMockRepository implements IProductRepository {
  private readonly latencyMs: number;

  constructor(latencyMs = 60) {
    this.latencyMs = latencyMs;
  }

  public async getProducts(
    _locale: string,
    params: ProductQueryParams = {},
  ): Promise<ProductListResponse> {
    await this.simulateLatency();

    let items = [...mockProducts];

    if (params.category) {
      items = items.filter((p) => p.category.toLowerCase() === params.category?.toLowerCase());
    }

    const page = Math.max(1, params.page ?? 1);
    const limit = Math.max(1, params.limit ?? 10);
    const total = items.length;
    const totalPages = Math.ceil(total / limit);

    const startIndex = (page - 1) * limit;
    const paginatedItems = items.slice(startIndex, startIndex + limit);

    return {
      data: paginatedItems,
      meta: {
        total,
        page,
        limit,
        totalPages,
      },
    };
  }

  public async getProductBySlug(slug: string, _locale: string): Promise<ProductDto | null> {
    await this.simulateLatency();
    const product = mockProducts.find((p) => p.slug === slug);
    return product ?? null;
  }

  private async simulateLatency(): Promise<void> {
    if (this.latencyMs <= 0) return;
    await new Promise((resolve) => setTimeout(resolve, this.latencyMs));
  }
}
