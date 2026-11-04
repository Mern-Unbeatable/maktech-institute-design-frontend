export interface CourseDto {
  id: string;
  categoryId: string;
  title: string;
  description?: string;
  thumbnail: string;
  badgeLive?: string;
  badgeType?: string;
  startDate: string;
  seatsAvailable: number;
  totalSeats?: number;
  price?: number | string;
  originalPrice?: number | string;
  discountText?: string;
  offerDeadlineText?: string;
  variant?: "live" | "recorded" | "free" | "enrolled";
  badges?: string[];
  videoLessonsCount?: string;
  lifetimeAccess?: boolean;
  certificateIncluded?: boolean;
  features?: string[];
  href: string;
}

export interface CourseCategoryDto {
  id: string;
  nameKey: string;
  fallbackName: string;
  icon:
    | "briefcase"
    | "code"
    | "smartphone"
    | "network"
    | "cpu"
    | "bot"
    | "palette"
    | "shield"
    | "video"
    | "gift";
  courseCount: number;
  href: string;
}

export interface CoursesMegaMenuData {
  categories: CourseCategoryDto[];
  coursesByCategory: Record<string, CourseDto[]>;
}

export interface CourseFilterOptions {
  type?: string;
  category?: string;
  page?: number;
  limit?: number;
}

export interface PaginatedCoursesResult {
  courses: CourseDto[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}
