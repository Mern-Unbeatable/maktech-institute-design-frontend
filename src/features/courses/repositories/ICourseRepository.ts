import type { CourseCategoryDto, CourseDto, CoursesMegaMenuData } from "../types";

export interface ICourseRepository {
  getMegaMenuData(locale: string): Promise<CoursesMegaMenuData>;
  getCategories(locale: string): Promise<CourseCategoryDto[]>;
  getCoursesByCategory(categoryId: string, locale: string): Promise<CourseDto[]>;
}
