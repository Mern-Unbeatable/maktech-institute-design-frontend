import type {
  CourseCategoryDto,
  CourseDetailsDto,
  CourseDto,
  CourseFilterOptions,
  CoursesMegaMenuData,
  PaginatedCoursesResult,
} from "../types";

export interface ICourseRepository {
  getMegaMenuData(locale: string): Promise<CoursesMegaMenuData>;
  getCategories(locale: string): Promise<CourseCategoryDto[]>;
  getCoursesByCategory(categoryId: string, locale: string): Promise<CourseDto[]>;
  getAllCourses(locale: string): Promise<CourseDto[]>;
  getCatalogCourses(filters: CourseFilterOptions, locale: string): Promise<PaginatedCoursesResult>;
  getCourseBySlug(slug: string, locale: string): Promise<CourseDetailsDto | null>;
}
