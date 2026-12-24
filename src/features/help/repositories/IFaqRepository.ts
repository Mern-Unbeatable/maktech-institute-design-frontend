import { FaqCategoryDto, FaqItemDto } from "../types";

export interface IFaqRepository {
  getCategories(locale?: string): Promise<FaqCategoryDto[]>;
  getFaqsByCategory(categorySlug: string, locale?: string): Promise<FaqItemDto[]>;
  searchFaqs(query: string, locale?: string): Promise<FaqItemDto[]>;
  getAllFaqs(locale?: string): Promise<FaqItemDto[]>;
}

