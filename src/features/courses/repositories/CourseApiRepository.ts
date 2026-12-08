import type { ApiClient } from "@/lib/http/ApiClient";

import { MOCK_COURSE_CATEGORIES, MOCK_COURSES_BY_CATEGORY } from "../mocks/coursesData";
import type {
  CourseCategoryDto,
  CourseDetailsDto,
  CourseDto,
  CourseFilterOptions,
  CoursesMegaMenuData,
  PaginatedCoursesResult,
} from "../types";
import { CourseMockRepository } from "./CourseMockRepository";
import type { ICourseRepository } from "./ICourseRepository";

export class CourseApiRepository implements ICourseRepository {
  private readonly fallbackRepo = new CourseMockRepository();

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

  public async getAllCourses(locale: string): Promise<CourseDto[]> {
    try {
      return await this.apiClient.get<CourseDto[]>(`/api/courses?locale=${locale}`);
    } catch {
      return this.fallbackRepo.getAllCourses(locale);
    }
  }

  public async getCourseBySlug(slug: string, locale: string): Promise<CourseDetailsDto | null> {
    try {
      return await this.apiClient.get<CourseDetailsDto>(
        `/api/courses/details?slug=${encodeURIComponent(slug)}&locale=${locale}`,
      );
    } catch {
      return this.fallbackRepo.getCourseBySlug(slug, locale);
    }
  }

  public async getCatalogCourses(
    filters: CourseFilterOptions,
    locale: string,
  ): Promise<PaginatedCoursesResult> {
    try {
      const searchParams = new URLSearchParams();
      if (filters.category) searchParams.set("category", filters.category);
      if (filters.type) searchParams.set("type", filters.type);
      if (filters.page) searchParams.set("page", String(filters.page));
      if (filters.limit) searchParams.set("limit", String(filters.limit));
      searchParams.set("locale", locale);

      return await this.apiClient.get<PaginatedCoursesResult>(
        `/api/courses/catalog?${searchParams.toString()}`,
      );
    } catch {
      return this.fallbackRepo.getCatalogCourses(filters, locale);
    }
  }
}
