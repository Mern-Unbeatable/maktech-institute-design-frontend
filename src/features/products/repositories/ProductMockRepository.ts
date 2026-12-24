import { mockProducts } from "../mocks/productData";
import type { ProductDto, ProductListResponse, ProductQueryParams } from "../types";
import type { IProductRepository } from "./IProductRepository";

export class ProductMockRepository implements IProductRepository {
  private readonly latencyMs: number;

  constructor(latencyMs = 40) {
    this.latencyMs = latencyMs;
  }

  public async getProducts(
    _locale: string,
    params: ProductQueryParams = {},
  ): Promise<ProductListResponse> {
    await this.simulateLatency();

    let items = [...mockProducts];

    // Filter by search query (title, description, author, category)
    if (params.query && params.query.trim().length > 0) {
      const q = params.query.trim().toLowerCase();
      items = items.filter((p) => {
        const titleEn = p.title["en"]?.toLowerCase() ?? "";
        const titleBn = p.title["bn"]?.toLowerCase() ?? "";
        const descEn = p.description["en"]?.toLowerCase() ?? "";
        const descBn = p.description["bn"]?.toLowerCase() ?? "";
        const author = p.author?.toLowerCase() ?? "";
        const category = p.category?.toLowerCase() ?? "";

        return (
          titleEn.includes(q) ||
          titleBn.includes(q) ||
          descEn.includes(q) ||
          descBn.includes(q) ||
          author.includes(q) ||
          category.includes(q)
        );
      });
    }

    // Filter by Category
    if (params.category && params.category.toLowerCase() !== "all") {
      const normalizedCategory = params.category.toLowerCase();
      items = items.filter(
        (p) =>
          p.category.toLowerCase() === normalizedCategory ||
          p.category.toLowerCase().replace(/ & /g, "-").replace(/\s+/g, "-") === normalizedCategory,
      );
    }

    // Filter by Min Price
    if (params.minPrice !== undefined && !Number.isNaN(params.minPrice)) {
      items = items.filter((p) => p.price >= (params.minPrice as number));
    }

    // Filter by Max Price
    if (params.maxPrice !== undefined && !Number.isNaN(params.maxPrice)) {
      items = items.filter((p) => p.price <= (params.maxPrice as number));
    }

    const page = Math.max(1, params.page ?? 1);
    const limit = Math.max(1, params.limit ?? 12);
    const total = items.length;
    const totalPages = Math.ceil(total / limit) || 1;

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
