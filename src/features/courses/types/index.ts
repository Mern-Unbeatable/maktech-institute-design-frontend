export interface CourseLessonDto {
  title: string;
  duration?: string;
  type?: "live" | "video" | "project";
}

export interface CourseModuleDto {
  number: string;
  title: string;
  classesCount: number;
  projectsCount: number;
  resourcesCount: number;
  topics?: string[];
  lessons?: CourseLessonDto[];
}

export interface CourseInstructorDto {
  name: string;
  role: string;
  bio: string;
  avatar: string;
}

export interface CourseReviewDto {
  id: string;
  author: string;
  role: string;
  rating: number;
  content: string;
}

export interface CourseToolDto {
  name: string;
  icon?: string;
  logo?: string;
}

export interface CourseDetailsDto extends CourseDto {
  rating?: number;
  ratingCount?: number;
  promoCode?: string;
  promoDiscountText?: string;
  liveClassesCount?: string;
  modulesCount?: string;
  projectsCount?: string;
  scheduleTime?: string;
  videoPreviewUrl?: string;
  aboutParagraphs?: string[];
  learningOutcomes?: string[];
  afterCompletionText?: string;
  experienceRequirements?: string;
  eligibility?: string;
  location?: string;
  learningMode?: string;
  closingNote?: string;
  cardBanner?: string;
  stickyChecklist?: string[];
  batchName?: string;
  modules?: CourseModuleDto[];
  tools?: CourseToolDto[];
  instructor?: CourseInstructorDto;
  /** When present, Instructor card shows carousel arrows for multiple profiles. */
  instructors?: CourseInstructorDto[];
  certificateImage?: string;
  reviews?: CourseReviewDto[];
}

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
