export interface ProductDto {
  id: string;
  slug: string;
  title: Record<string, string>;
  description: Record<string, string>;
  category: string;
  thumbnail?: string;
  price: number;
  currency: string;
  publishedAt: string;
}

export interface PaginationMeta {
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface ProductListResponse {
  data: ProductDto[];
  meta: PaginationMeta;
}

export interface ProductQueryParams {
  page?: number;
  limit?: number;
  category?: string;
}
