import { ApiClient } from "@/lib/http/ApiClient";

import { FaqCategoryDto, FaqItemDto } from "../types";
import { IFaqRepository } from "./IFaqRepository";

export class FaqApiRepository implements IFaqRepository {
  constructor(private readonly apiClient: ApiClient) {}

  public async getCategories(locale: string = "en"): Promise<FaqCategoryDto[]> {
    return this.apiClient.get<FaqCategoryDto[]>(`/api/faqs/categories?locale=${locale}`);
  }

  public async getFaqsByCategory(
    categorySlug: string,
    locale: string = "en",
  ): Promise<FaqItemDto[]> {
    return this.apiClient.get<FaqItemDto[]>(
      `/api/faqs?category=${categorySlug}&locale=${locale}`,
    );
  }

  public async searchFaqs(
    query: string,
    locale: string = "en",
  ): Promise<FaqItemDto[]> {
    return this.apiClient.get<FaqItemDto[]>(
      `/api/faqs/search?q=${encodeURIComponent(query)}&locale=${locale}`,
    );
  }

  public async getAllFaqs(locale: string = "en"): Promise<FaqItemDto[]> {
    return this.apiClient.get<FaqItemDto[]>(`/api/faqs?locale=${locale}`);
  }
}

