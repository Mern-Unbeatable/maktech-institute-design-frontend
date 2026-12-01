import {
  mockFaqCategoriesBn,
  mockFaqCategoriesEn,
  mockFaqsBn,
  mockFaqsEn,
} from "../mocks/faqData";
import { FaqCategoryDto, FaqItemDto } from "../types";
import { IFaqRepository } from "./IFaqRepository";

export class FaqMockRepository implements IFaqRepository {
  public async getCategories(locale: string = "en"): Promise<FaqCategoryDto[]> {
    return locale === "bn" ? mockFaqCategoriesBn : mockFaqCategoriesEn;
  }

  public async getFaqsByCategory(
    categorySlug: string,
    locale: string = "en",
  ): Promise<FaqItemDto[]> {
    const all = locale === "bn" ? mockFaqsBn : mockFaqsEn;
    return all.filter((faq) => faq.categorySlug === categorySlug);
  }

  public async searchFaqs(
    query: string,
    locale: string = "en",
  ): Promise<FaqItemDto[]> {
    const all = locale === "bn" ? mockFaqsBn : mockFaqsEn;
    const cleanQuery = query.toLowerCase().trim();
    if (!cleanQuery) return all;

    return all.filter(
      (faq) =>
        faq.question.toLowerCase().includes(cleanQuery) ||
        faq.answer.toLowerCase().includes(cleanQuery) ||
        faq.tags?.some((tag) => tag.toLowerCase().includes(cleanQuery)),
    );
  }

  public async getAllFaqs(locale: string = "en"): Promise<FaqItemDto[]> {
    return locale === "bn" ? mockFaqsBn : mockFaqsEn;
  }
}

