import {
  getMockCourseDetails,
  MOCK_COURSE_CATEGORIES,
  MOCK_COURSES_BY_CATEGORY,
} from "../mocks/coursesData";
import type {
  CourseCategoryDto,
  CourseDetailsDto,
  CourseDto,
  CourseFilterOptions,
  CoursesMegaMenuData,
  PaginatedCoursesResult,
} from "../types";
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

  public async getAllCourses(_locale: string): Promise<CourseDto[]> {
    return Object.values(MOCK_COURSES_BY_CATEGORY).flat();
  }

  public async getCourseBySlug(slug: string, _locale: string): Promise<CourseDetailsDto | null> {
    return getMockCourseDetails(slug);
  }

  public async getCatalogCourses(
    filters: CourseFilterOptions,
    _locale: string,
  ): Promise<PaginatedCoursesResult> {
    let list = Object.values(MOCK_COURSES_BY_CATEGORY).flat();

    // 1. Filter by category
    if (filters.category && filters.category !== "all") {
      list = list.filter((course) => course.categoryId === filters.category);
    }

    // 2. Filter by course type
    if (filters.type && filters.type !== "all") {
      const typeLower = filters.type.toLowerCase();
      if (typeLower === "online") {
        list = list.filter(
          (course) =>
            (course.badgeType?.toLowerCase() === "online" || !course.badgeType) &&
            course.variant !== "free" &&
            course.variant !== "recorded" &&
            course.badgeLive !== "Free Course" &&
            course.badgeLive !== "Recorded" &&
            course.categoryId !== "free-courses" &&
            course.categoryId !== "recorded-courses",
        );
      } else if (typeLower === "offline") {
        list = list.filter((course) => course.badgeType?.toLowerCase() === "offline");
      } else if (typeLower === "recorded") {
        list = list.filter(
          (course) =>
            course.variant === "recorded" ||
            course.badgeLive?.toLowerCase().includes("record") ||
            course.categoryId === "recorded-courses",
        );
      } else if (typeLower === "free") {
        list = list.filter(
          (course) =>
            course.variant === "free" ||
            course.badgeLive === "Free Course" ||
            course.categoryId === "free-courses" ||
            course.price === 0,
        );
      }
    }

    const total = list.length;
    const limit = Math.max(1, filters.limit ?? 12);
    const totalPages = Math.max(1, Math.ceil(total / limit));
    const page = Math.min(Math.max(1, filters.page ?? 1), totalPages);
    const startIndex = (page - 1) * limit;
    const paginated = list.slice(startIndex, startIndex + limit);

    return {
      courses: paginated,
      total,
      page,
      limit,
      totalPages,
    };
  }
}
