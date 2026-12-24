import { IFaqRepository } from "../repositories/IFaqRepository";
import { FaqCategoryDto, FaqItemDto } from "../types";

export class HelpService {
  constructor(private readonly repository: IFaqRepository) {}

  public async getCategories(locale: string = "en"): Promise<FaqCategoryDto[]> {
    return this.repository.getCategories(locale);
  }

  public async getFaqsByCategory(
    categorySlug: string,
    locale: string = "en",
  ): Promise<FaqItemDto[]> {
    return this.repository.getFaqsByCategory(categorySlug, locale);
  }

  public async searchFaqs(
    query: string,
    locale: string = "en",
  ): Promise<FaqItemDto[]> {
    return this.repository.searchFaqs(query, locale);
  }

  public async getAllFaqs(locale: string = "en"): Promise<FaqItemDto[]> {
    return this.repository.getAllFaqs(locale);
  }
}

