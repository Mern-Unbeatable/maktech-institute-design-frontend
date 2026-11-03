import { MOCK_COURSE_CATEGORIES, MOCK_COURSES_BY_CATEGORY } from "../mocks/coursesData";
import type { CourseCategoryDto, CourseDto, CoursesMegaMenuData } from "../types";
import type { ICourseRepository } from "./ICourseRepository";

export class CourseMockRepository implements ICourseRepository {
  public async getMegaMenuData(_locale: string): Promise<CoursesMegaMenuData> {
    return {
      categories: MOCK_COURSE_CATEGORIES,
      coursesByCategory: MOCK_COURSES_BY_CATEGORY,
    };
  }

  public async getCategories(_locale: string): Promise<CourseCategoryDto[]> {
    return MOCK_COURSE_CATEGORIES;
  }

  public async getCoursesByCategory(categoryId: string, _locale: string): Promise<CourseDto[]> {
    return MOCK_COURSES_BY_CATEGORY[categoryId] ?? [];
  }
}
