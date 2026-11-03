import type { ICourseRepository } from "../repositories/ICourseRepository";
import type { CourseCategoryDto, CourseDto, CoursesMegaMenuData } from "../types";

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
}
