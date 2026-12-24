import type { ICourseRepository } from "../repositories/ICourseRepository";
import type {
  CourseCategoryDto,
  CourseDetailsDto,
  CourseDto,
  CourseFilterOptions,
  CoursesMegaMenuData,
  PaginatedCoursesResult,
} from "../types";

export class CourseService {
  public constructor(private readonly repository: ICourseRepository) {}

  public async getMegaMenuData(locale: string): Promise<CoursesMegaMenuData> {
    return this.repository.getMegaMenuData(locale);
  }

  public async getCategories(locale: string): Promise<CourseCategoryDto[]> {
    return this.repository.getCategories(locale);
  }

  public async getCoursesByCategory(categoryId: string, locale: string): Promise<CourseDto[]> {
    return this.repository.getCoursesByCategory(categoryId, locale);
  }

  public async getAllCourses(locale: string): Promise<CourseDto[]> {
    return this.repository.getAllCourses(locale);
  }

  public async getCatalogCourses(
    filters: CourseFilterOptions,
    locale: string,
  ): Promise<PaginatedCoursesResult> {
    return this.repository.getCatalogCourses(filters, locale);
  }

  public async getCourseBySlug(slug: string, locale: string): Promise<CourseDetailsDto | null> {
    return this.repository.getCourseBySlug(slug, locale);
  }
}
