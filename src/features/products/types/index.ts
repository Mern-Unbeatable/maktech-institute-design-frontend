export interface ProductDto {
  id: string;
  slug: string;
  title: Record<string, string>;
  description: Record<string, string>;
  category: string;
  author: string;
  thumbnail: string;
  price: number;
  originalPrice?: number;
  currency: string;
  publishedAt: string;
  pages?: number;
  isBestSeller?: boolean;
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
  query?: string;
  category?: string;
  minPrice?: number;
  maxPrice?: number;
  page?: number;
  limit?: number;
}
