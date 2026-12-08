export interface BookFeatureItem {
  number: string;
  title: Record<string, string>;
  description: Record<string, string>;
}

export interface BookSpecifications {
  title?: string;
  author?: string;
  category?: string;
  language?: string;
  fileFormat?: string;
  length?: string;
  published?: string;
  publisher?: string;
}

export interface ProductDto {
  id: string;
  slug: string;
  title: Record<string, string>;
  description: Record<string, string>;
  category: string;
  author: string;
  thumbnail: string;
  galleryImages?: string[];
  price: number;
  originalPrice?: number;
  discountBadge?: string;
  currency: string;
  publishedAt: string;
  pages?: number;
  isBestSeller?: boolean;

  // Book Detail Extensions
  subtitle?: Record<string, string>;
  highlights?: string[];
  whyThisBook?: BookFeatureItem[];
  fullDescription?: Record<string, string[]>;
  whatYoullLearn?: Record<string, string[]>;
  specifications?: BookSpecifications;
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
