import type { ApiClient } from "@/lib/http/ApiClient";

import { MOCK_COURSE_CATEGORIES, MOCK_COURSES_BY_CATEGORY } from "../mocks/coursesData";
import type { CourseCategoryDto, CourseDto, CoursesMegaMenuData } from "../types";
import type { ICourseRepository } from "./ICourseRepository";

export class CourseApiRepository implements ICourseRepository {
  public constructor(private readonly apiClient: ApiClient) {}

  public async getMegaMenuData(locale: string): Promise<CoursesMegaMenuData> {
    try {
      return await this.apiClient.get<CoursesMegaMenuData>(
        `/api/courses/mega-menu?locale=${locale}`,
      );
    } catch {
      // Graceful fallback to mock data if API endpoint is not yet live
      return {
        categories: MOCK_COURSE_CATEGORIES,
        coursesByCategory: MOCK_COURSES_BY_CATEGORY,
      };
    }
  }

  public async getCategories(locale: string): Promise<CourseCategoryDto[]> {
    const data = await this.getMegaMenuData(locale);
    return data.categories;
  }

  public async getCoursesByCategory(categoryId: string, locale: string): Promise<CourseDto[]> {
    const data = await this.getMegaMenuData(locale);
    return data.coursesByCategory[categoryId] ?? [];
  }
}
