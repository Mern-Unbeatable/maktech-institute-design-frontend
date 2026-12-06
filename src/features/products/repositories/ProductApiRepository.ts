import type { ApiClient } from "@/lib/http/ApiClient";

import type { ProductDto, ProductListResponse, ProductQueryParams } from "../types";
import type { IProductRepository } from "./IProductRepository";

export class ProductApiRepository implements IProductRepository {
  private readonly client: ApiClient;

  constructor(client: ApiClient) {
    this.client = client;
  }

  public async getProducts(
    locale: string,
    params: ProductQueryParams = {},
  ): Promise<ProductListResponse> {
    return this.client.get<ProductListResponse>("/products", {
      params: {
        locale,
        page: params.page,
        limit: params.limit,
        category: params.category,
        query: params.query,
        minPrice: params.minPrice,
        maxPrice: params.maxPrice,
      },
      next: {
        revalidate: 3600,
        tags: ["products"],
      },
    });
  }

  public async getProductBySlug(slug: string, locale: string): Promise<ProductDto | null> {
    try {
      return await this.client.get<ProductDto>(`/products/${slug}`, {
        params: { locale },
        next: {
          revalidate: 3600,
          tags: ["products", `product-${slug}`],
        },
      });
    } catch (err: unknown) {
      if (
        typeof err === "object" &&
        err !== null &&
        "status" in err &&
        (err as { status: number }).status === 404
      ) {
        return null;
      }
      throw err;
    }
  }
}
