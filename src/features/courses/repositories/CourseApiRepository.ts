import type { ApiClient } from "@/lib/http/ApiClient";

import type {
  CourseCategoryDto,
  CourseDetailsDto,
  CourseDto,
  CourseFilterOptions,
  CoursesMegaMenuData,
  PaginatedCoursesResult,
} from "../types";
import type { ICourseRepository } from "./ICourseRepository";

interface ApiEnvelope<T> {
  success: true;
  data: T;
}

interface CatalogCourseApi {
  id: string;
  slug: string;
  categoryId: string;
  categoryKey: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  thumbnail: string;
  courseType: "live" | "offline" | "recorded" | "free";
  badges: string[];
  badgesBn: string[];
  startDate: string;
  seatsAvailable: number;
  totalSeats: number;
  price: number;
  originalPrice?: number;
}

interface CatalogApi {
  courses: CatalogCourseApi[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

interface PublicCourseApi {
  id: string;
  slug: string;
  courseType: "live" | "offline" | "recorded" | "free";
  categoryKey: string;
  title: string;
  titleBn: string;
  shortDescription: string;
  shortDescriptionBn: string;
  aboutCourse: string;
  aboutCourseBn: string;
  afterCompletion?: string;
  afterCompletionBn?: string;
  experienceRequirements?: string;
  experienceRequirementsBn?: string;
  eligibility?: string;
  eligibilityBn?: string;
  learningMode?: string;
  learningModeBn?: string;
  location?: string;
  locationBn?: string;
  whatYouGet: string;
  whatYouGetBn: string;
  learningOutcomes: string[];
  learningOutcomesBn: string[];
  introVideoUrl: string;
  bannerUrl: string;
  price: number;
  originalPrice?: number;
  liveClasses: number;
  project: number;
  modulesCount: number;
  batchStartDate: string;
  classTime: string;
  tools: Array<{ name: string; logoUrl: string }>;
  instructor: {
    name: string;
    nameBn?: string;
    profession: string;
    professionBn?: string;
    imageUrl: string;
  };
  certificateUrl: string;
  reviews: Array<{
    reviewerName: string;
    rating: number;
    text: string;
    textBn?: string;
  }>;
  modules: Array<{
    number: string;
    title: string;
    titleBn: string;
    lessons: Array<{ title: string; titleBn: string; type: string }>;
  }>;
  totalSeats: number;
  availableSeats: number;
}

interface CategoryApi {
  id: string;
  key: string;
  name: { en: string; bn: string };
  icon: string | null;
}

function unwrap<T>(payload: ApiEnvelope<T> | T): T {
  if (
    payload &&
    typeof payload === "object" &&
    "data" in payload &&
    (payload as ApiEnvelope<T>).data !== undefined
  ) {
    return (payload as ApiEnvelope<T>).data;
  }
  return payload as T;
}

function pick(locale: string, en: string, bn?: string) {
  return locale === "bn" && bn?.trim() ? bn : en;
}

function lines(value: string) {
  return value
    .split(/\n+/)
    .map((item) => item.replace(/<[^>]*>/g, " ").trim())
    .filter(Boolean);
}

function variantOf(courseType: CatalogCourseApi["courseType"]): CourseDto["variant"] {
  if (courseType === "free") return "free";
  if (courseType === "recorded") return "recorded";
  return "live";
}

function badgesOf(courseType: CatalogCourseApi["courseType"], locale: string) {
  const bn = locale === "bn";
  if (courseType === "offline") {
    return { badgeLive: bn ? "অফলাইন কোর্স" : "Offline Course", badgeType: bn ? "অফলাইন" : "Offline" };
  }
  if (courseType === "recorded") {
    return { badgeLive: bn ? "রেকর্ড করা কোর্স" : "Recorded Course", badgeType: bn ? "রেকর্ডেড" : "Recorded" };
  }
  if (courseType === "free") {
    return { badgeLive: bn ? "ফ্রি কোর্স" : "Free Course", badgeType: bn ? "ফ্রি" : "Free" };
  }
  return { badgeLive: bn ? "লাইভ কোর্স" : "Live Course", badgeType: bn ? "অনলাইন" : "Online" };
}

function toCard(course: CatalogCourseApi, locale: string): CourseDto {
  return {
    id: course.id,
    categoryId: course.categoryKey,
    title: pick(locale, course.title, course.titleBn),
    description: pick(locale, course.description, course.descriptionBn),
    thumbnail: course.thumbnail,
    startDate: course.startDate,
    seatsAvailable: course.seatsAvailable,
    totalSeats: course.totalSeats,
    price: course.price,
    originalPrice: course.originalPrice,
    variant: variantOf(course.courseType),
    badges: locale === "bn" ? course.badgesBn : course.badges,
    ...badgesOf(course.courseType, locale),
    href: `/courses/${course.slug}`,
  };
}

const CATEGORY_ICONS = new Set<CourseCategoryDto["icon"]>([
  "briefcase",
  "code",
  "smartphone",
  "network",
  "cpu",
  "bot",
  "palette",
  "shield",
  "video",
  "gift",
]);

function toCategory(
  category: CategoryApi,
  locale: string,
  courseCount: number,
): CourseCategoryDto {
  const icon = CATEGORY_ICONS.has(category.icon as CourseCategoryDto["icon"])
    ? (category.icon as CourseCategoryDto["icon"])
    : "gift";
  return {
    id: category.key,
    nameKey: "",
    fallbackName: pick(locale, category.name.en, category.name.bn),
    icon,
    courseCount,
    href: `/courses?category=${category.key}`,
  };
}

export class CourseApiRepository implements ICourseRepository {
  public constructor(private readonly apiClient: ApiClient) {}

  public async getMegaMenuData(locale: string): Promise<CoursesMegaMenuData> {
    const [categories, catalog] = await Promise.all([
      this.listCategories(),
      this.fetchCatalog({}),
    ]);
    const coursesByCategory: Record<string, CourseDto[]> = {};
    for (const course of catalog.courses) {
      const card = toCard(course, locale);
      coursesByCategory[course.categoryKey] = [
        ...(coursesByCategory[course.categoryKey] ?? []),
        card,
      ];
      if (course.courseType === "free") {
        coursesByCategory["free-courses"] = [
          ...(coursesByCategory["free-courses"] ?? []),
          card,
        ];
      }
    }
    return {
      categories: categories.map((category) =>
        toCategory(category, locale, coursesByCategory[category.key]?.length ?? 0),
      ),
      coursesByCategory,
    };
  }

  public async getCategories(locale: string): Promise<CourseCategoryDto[]> {
    const data = await this.getMegaMenuData(locale);
    return data.categories;
  }

  public async getCoursesByCategory(
    categoryId: string,
    locale: string,
  ): Promise<CourseDto[]> {
    const catalog = await this.fetchCatalog({ category: categoryId });
    return catalog.courses.map((course) => toCard(course, locale));
  }

  public async getAllCourses(locale: string): Promise<CourseDto[]> {
    const catalog = await this.fetchCatalog({});
    return catalog.courses.map((course) => toCard(course, locale));
  }

  public async getCourseBySlug(
    slug: string,
    locale: string,
  ): Promise<CourseDetailsDto | null> {
    const clean = slug.split("/").filter(Boolean).pop() ?? slug;
    try {
      const response = await this.apiClient.get<ApiEnvelope<PublicCourseApi>>(
        `/courses/catalog/${encodeURIComponent(clean)}`,
      );
      return this.toDetails(unwrap(response), locale);
    } catch {
      return null;
    }
  }

  public async getCatalogCourses(
    filters: CourseFilterOptions,
    locale: string,
  ): Promise<PaginatedCoursesResult> {
    const catalog = await this.fetchCatalog({
      courseType:
        filters.type && filters.type !== "all" ? filters.type : undefined,
      category:
        filters.category && filters.category !== "all"
          ? filters.category
          : undefined,
      page: filters.page ?? 1,
      limit: filters.limit ?? 12,
    });
    return {
      courses: catalog.courses.map((course) => toCard(course, locale)),
      total: catalog.total,
      page: catalog.page,
      limit: catalog.limit,
      totalPages: catalog.totalPages,
    };
  }

  private async listCategories() {
    const response = await this.apiClient.get<ApiEnvelope<CategoryApi[]>>(
      "/categories",
    );
    return unwrap(response);
  }

  private async fetchCatalog(query: {
    courseType?: string;
    category?: string;
    page?: number;
    limit?: number;
  }) {
    const response = await this.apiClient.get<ApiEnvelope<CatalogApi>>(
      "/courses/catalog",
      {
        params: {
          courseType: query.courseType,
          category: query.category,
          page: query.page,
          limit: query.limit,
        },
      },
    );
    return unwrap(response);
  }

  private toDetails(course: PublicCourseApi, locale: string): CourseDetailsDto {
    const outcomes =
      locale === "bn" && course.learningOutcomesBn.length
        ? course.learningOutcomesBn
        : course.learningOutcomes;
    return {
      id: course.id,
      categoryId: course.categoryKey,
      title: pick(locale, course.title, course.titleBn),
      description: pick(locale, course.shortDescription, course.shortDescriptionBn),
      thumbnail: course.bannerUrl,
      startDate:
        course.batchStartDate ||
        (locale === "bn" ? "পরবর্তী ব্যাচের জন্য যোগাযোগ করুন" : "Contact us for the next batch"),
      seatsAvailable: course.availableSeats,
      totalSeats: course.totalSeats,
      price: course.price,
      originalPrice: course.originalPrice,
      variant: variantOf(course.courseType),
      ...badgesOf(course.courseType, locale),
      badgeType:
        course.courseType === "free" && (course.learningMode || course.learningModeBn)
          ? pick(locale, course.learningMode ?? "", course.learningModeBn)
          : badgesOf(course.courseType, locale).badgeType,
      href: `/courses/${course.slug}`,
      liveClassesCount: String(course.liveClasses || course.modules.reduce((sum, mod) => sum + mod.lessons.length, 0)),
      modulesCount: String(course.modulesCount),
      projectsCount: String(course.project),
      scheduleTime:
        course.classTime === "Contact us for the class schedule" && locale === "bn"
          ? "ক্লাসের সময় জানতে যোগাযোগ করুন"
          : course.classTime,
      eligibility: pick(locale, course.eligibility ?? "", course.eligibilityBn) || undefined,
      location: pick(locale, course.location ?? "", course.locationBn) || undefined,
      learningMode: pick(locale, course.learningMode ?? "", course.learningModeBn) || undefined,
      afterCompletionText:
        pick(locale, course.afterCompletion ?? "", course.afterCompletionBn) || undefined,
      experienceRequirements:
        pick(locale, course.experienceRequirements ?? "", course.experienceRequirementsBn) ||
        undefined,
      videoPreviewUrl: course.introVideoUrl || undefined,
      aboutParagraphs: lines(pick(locale, course.aboutCourse, course.aboutCourseBn)),
      learningOutcomes: outcomes,
      stickyChecklist: lines(pick(locale, course.whatYouGet, course.whatYouGetBn)),
      cardBanner: course.bannerUrl,
      modules: course.modules.map((mod) => ({
        number: mod.number,
        title: pick(locale, mod.title, mod.titleBn),
        classesCount: mod.lessons.filter((lesson) => lesson.type === "live_class" || lesson.type === "video").length,
        projectsCount: mod.lessons.filter((lesson) => lesson.type === "assignment" || lesson.type === "project").length,
        resourcesCount: mod.lessons.filter((lesson) => lesson.type === "resources").length,
        topics: mod.lessons.map((lesson) => pick(locale, lesson.title, lesson.titleBn)),
      })),
      tools: course.tools.map((tool) => ({ name: tool.name, logo: tool.logoUrl })),
      instructor: course.instructor.name
        ? {
            name: pick(locale, course.instructor.name, course.instructor.nameBn),
            role: pick(locale, course.instructor.profession, course.instructor.professionBn),
            bio: pick(locale, course.instructor.profession, course.instructor.professionBn),
            avatar: course.instructor.imageUrl,
          }
        : undefined,
      certificateImage: course.certificateUrl || undefined,
      reviews: course.reviews.map((review, index) => ({
        id: `${course.id}-review-${index + 1}`,
        author: review.reviewerName,
        role: "",
        rating: review.rating,
        content: pick(locale, review.text, review.textBn),
      })),
    };
  }
}
