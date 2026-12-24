"use client";

import {
  Bot,
  Briefcase,
  ChevronLeft,
  ChevronRight,
  Code,
  Cpu,
  Gift,
  Network,
  Palette,
  Shield,
  Smartphone,
  Video,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useRef, useState } from "react";

import { Container } from "@/components/common/Container";
import { ProductCard } from "@/components/common/ProductCard";
import { Section } from "@/components/common/Section";
import {
  MOCK_COURSE_CATEGORIES,
  MOCK_COURSES_BY_CATEGORY,
} from "@/features/courses/mocks/coursesData";
import type { CourseCategoryDto, CourseDto } from "@/features/courses/types";
import { cn } from "@/lib/utils/cn";

export type CourseDeliveryMode = "online" | "offline" | "free";

export interface CourseGridSectionProps {
  id?: string;
  title?: string;
  subtitle?: string;
  categories?: CourseCategoryDto[];
  coursesByCategory?: Record<string, CourseDto[]>;
  initialCategoryId?: string;
  courses?: CourseDto[];
  showCategories?: boolean;
  /** Shows Online / Offline / Free class tabs between header and category pills. */
  showDeliveryTabs?: boolean;
  initialDeliveryMode?: CourseDeliveryMode;
  paddingTop?: "none" | "sm" | "md" | "lg" | string;
  paddingBottom?: "none" | "sm" | "md" | "lg" | string;
  defaultCourseVariant?: "live" | "recorded" | "free" | "enrolled";
  align?: "center" | "left";
  disableContainer?: boolean;
  className?: string;
}

const DELIVERY_MODES: CourseDeliveryMode[] = ["online", "offline", "free"];
const HIDDEN_CATEGORY_IDS_WITH_DELIVERY = new Set(["free-courses", "recorded-courses"]);

function matchesDeliveryMode(course: CourseDto, mode: CourseDeliveryMode): boolean {
  if (mode === "free") {
    return course.variant === "free";
  }

  if (course.variant === "free") {
    return false;
  }

  const badgeType = (course.badgeType ?? "Online").toLowerCase();
  const offline = badgeType === "offline" || badgeType === "অফলাইন";
  return mode === "offline" ? offline : !offline;
}

/**
 * Renders the category icon based on its type string.
 */
function CategoryIcon({
  icon,
  className,
}: {
  icon: CourseCategoryDto["icon"];
  className?: string;
}) {
  switch (icon) {
    case "briefcase":
      return <Briefcase className={className} aria-hidden="true" />;
    case "code":
      return <Code className={className} aria-hidden="true" />;
    case "smartphone":
      return <Smartphone className={className} aria-hidden="true" />;
    case "network":
      return <Network className={className} aria-hidden="true" />;
    case "cpu":
      return <Cpu className={className} aria-hidden="true" />;
    case "bot":
      return <Bot className={className} aria-hidden="true" />;
    case "palette":
      return <Palette className={className} aria-hidden="true" />;
    case "shield":
      return <Shield className={className} aria-hidden="true" />;
    case "video":
      return <Video className={className} aria-hidden="true" />;
    case "gift":
      return <Gift className={className} aria-hidden="true" />;
    default:
      return <Briefcase className={className} aria-hidden="true" />;
  }
}

function resolvePaddingTop(pt?: string): string {
  switch (pt) {
    case "none":
      return "pt-0";
    case "sm":
      return "pt-8 sm:pt-10";
    case "md":
      return "pt-12 sm:pt-16";
    case "lg":
      return "pt-14 sm:pt-20 lg:pt-24";
    default:
      return pt ?? "pt-0"; // default to pt-0 when immediately below another section
  }
}

function resolvePaddingBottom(pb?: string): string {
  switch (pb) {
    case "none":
      return "pb-0";
    case "sm":
      return "pb-8 sm:pb-10";
    case "md":
      return "pb-12 sm:pb-16";
    case "lg":
      return "pb-14 sm:pb-20 lg:pb-24";
    default:
      return pb ?? "pb-14 sm:pb-20 lg:pb-24";
  }
}

/**
 * Universal Reusable Course Grid Section matching Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Surface: Global #FAF8F5 background.
 * - Spacing: Configurable paddingTop (default: pt-0) and paddingBottom (default: pb-14 sm:pb-20 lg:pb-24).
 * - Header: Centered 2-tier text:
 *   - Title: Manrope font-bold (text-2xl sm:text-3xl lg:text-[40px] tracking-tight text-neutral-900)
 *   - Subtitle: Plus Jakarta Sans (text-neutral-600 text-sm sm:text-base max-w-[640px] mx-auto mt-3)
 * - Category Tabs: Left/right arrow navigation controls with native scrollbar hidden.
 * - Courses Grid: 3-column responsive layout rendering `ProductCard` components.
 */
export function CourseGridSection({
  id = "courses-section",
  title,
  subtitle,
  categories = MOCK_COURSE_CATEGORIES,
  coursesByCategory = MOCK_COURSES_BY_CATEGORY,
  initialCategoryId = "digital-marketing",
  courses,
  showCategories = true,
  showDeliveryTabs = false,
  initialDeliveryMode = "free",
  paddingTop = "none",
  paddingBottom = "lg",
  defaultCourseVariant,
  align = "center",
  disableContainer = false,
  className,
}: CourseGridSectionProps) {
  const tFeatured = useTranslations("featuredCourses");
  const tMega = useTranslations("megaMenu");

  const [activeCategoryId, setActiveCategoryId] = useState<string>(initialCategoryId);
  const [deliveryMode, setDeliveryMode] = useState<CourseDeliveryMode>(initialDeliveryMode);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Scroll categories horizontally via left/right arrow buttons
  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = direction === "left" ? -300 : 300;
      scrollRef.current.scrollBy({ left: scrollAmount, behavior: "smooth" });
    }
  };

  // Heading and subtitle fallback to localized messages
  const resolvedTitle = title ?? tFeatured("heading");
  const resolvedSubtitle = subtitle ?? tFeatured("description");

  const visibleCategories = showDeliveryTabs
    ? categories.filter((cat) => !HIDDEN_CATEGORY_IDS_WITH_DELIVERY.has(cat.id))
    : categories;

  // Determine which list of courses to display
  const sourceCourses =
    courses ??
    (showDeliveryTabs && deliveryMode === "free"
      ? (coursesByCategory["free-courses"] ?? [])
      : (coursesByCategory[activeCategoryId] ?? []));

  const activeCourses = showDeliveryTabs
    ? sourceCourses.filter((course) => matchesDeliveryMode(course, deliveryMode))
    : sourceCourses;

  const showCategoryRow =
    showCategories && visibleCategories.length > 0 && !(showDeliveryTabs && deliveryMode === "free");

  /** Category pill count must match the active delivery filter (Online/Offline/Free). */
  const getCategoryCourseCount = (categoryId: string): number => {
    const list = coursesByCategory[categoryId] ?? [];
    if (!showDeliveryTabs) {
      return list.length || (categories.find((c) => c.id === categoryId)?.courseCount ?? 0);
    }
    return list.filter((course) => matchesDeliveryMode(course, deliveryMode)).length;
  };

  return (
    <Section
      id={id}
      as="section"
      className={cn(
        "bg-[#FAF8F5]",
        resolvePaddingTop(paddingTop),
        resolvePaddingBottom(paddingBottom),
        className,
      )}
    >
      <Container className={cn(disableContainer && "max-w-none px-0 mx-0")}>
        {/* Section Header */}
        <div className={cn("max-w-3xl", align === "left" ? "text-left" : "mx-auto text-center")}>
          <h2
            className={cn(
              "font-manrope font-bold tracking-tight text-neutral-950",
              align === "left"
                ? "text-xl sm:text-2xl"
                : "text-2xl sm:text-3xl lg:text-[40px] lg:leading-[1.2]",
            )}
          >
            {resolvedTitle}
          </h2>
          {resolvedSubtitle && (
            <p
              className={cn(
                "font-plus-jakarta-sans text-neutral-600 leading-relaxed",
                align === "left"
                  ? "mt-1.5 text-xs sm:text-sm"
                  : "mx-auto mt-3 max-w-[640px] text-sm sm:mt-4 sm:text-base",
              )}
            >
              {resolvedSubtitle}
            </p>
          )}
        </div>

        {/* Delivery Mode Tabs: Online / Offline / Free */}
        {showDeliveryTabs && (
          <div
            className={cn(
              "flex flex-wrap gap-2",
              align === "left"
                ? "mt-4 justify-start sm:mt-5"
                : "mt-6 justify-center sm:mt-8",
            )}
            role="tablist"
            aria-label={tFeatured("deliveryTabsAria")}
          >
            {DELIVERY_MODES.map((mode) => {
              const isActive = deliveryMode === mode;
              return (
                <button
                  key={mode}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setDeliveryMode(mode)}
                  className={cn(
                    "cursor-pointer shrink-0 whitespace-nowrap rounded-[10px] px-4 py-2 text-sm font-semibold transition-all sm:rounded-[12px] sm:px-5 sm:py-2.5",
                    isActive
                      ? "bg-[#FD640F] text-white shadow-xs"
                      : "border border-neutral-200/90 bg-white text-neutral-700 hover:border-neutral-300 hover:bg-neutral-50/60 hover:text-neutral-900",
                  )}
                >
                  {tFeatured(`deliveryTabs.${mode}`)}
                </button>
              );
            })}
          </div>
        )}

        {/* Category Filter Pills Row with Arrow Navigation and Hidden Browser Scrollbar */}
        {showCategoryRow && (
          <div
            className={cn(
              "relative",
              showDeliveryTabs
                ? align === "left"
                  ? "mt-4 sm:mt-5"
                  : "mt-5 sm:mt-6"
                : align === "left"
                  ? "mt-4 sm:mt-6"
                  : "mt-9 sm:mt-11",
            )}
          >
            <div className="flex items-center gap-2 sm:gap-3">
              {/* Left Arrow Button */}
              <button
                type="button"
                aria-label="Scroll categories left"
                onClick={() => scroll("left")}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200/90 bg-white text-neutral-700 shadow-xs transition-colors hover:border-neutral-300 hover:bg-neutral-50 active:scale-95 sm:size-10"
              >
                <ChevronLeft className="size-4.5 sm:size-5" aria-hidden="true" />
              </button>

              {/* Scrollable Container with NO browser scrollbar */}
              <div
                ref={scrollRef}
                className="flex flex-1 [scrollbar-width:none] scrollbar-none items-center gap-2.5 overflow-x-auto scroll-smooth py-1 [-ms-overflow-style:none] sm:gap-3.5 [&::-webkit-scrollbar]:hidden"
                role="tablist"
                aria-label="Course categories"
              >
                {visibleCategories.map((cat) => {
                  const isActive = cat.id === activeCategoryId;
                  const catName = tMega.has(cat.nameKey as never)
                    ? tMega(cat.nameKey as never)
                    : cat.fallbackName;
                  const filteredCount = getCategoryCourseCount(cat.id);
                  const catCourseCount = tMega("courseCount", { count: filteredCount });

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveCategoryId(cat.id)}
                      className={cn(
                        "inline-flex shrink-0 cursor-pointer items-center gap-2.5 rounded-[10px] px-3.5 py-2.5 text-left transition-all sm:rounded-[12px] sm:px-4 sm:py-3",
                        isActive
                          ? "bg-[#FD640F] text-white shadow-xs"
                          : "border border-neutral-200/90 bg-white text-neutral-800 hover:border-neutral-300 hover:bg-neutral-50/60",
                      )}
                    >
                      <span
                        className={cn(
                          "flex size-7 shrink-0 items-center justify-center rounded-[6px] sm:size-8",
                          isActive ? "bg-white/20 text-white" : "bg-neutral-100 text-neutral-700",
                        )}
                      >
                        <CategoryIcon icon={cat.icon} className="size-4 sm:size-4.5" />
                      </span>
                      <div className="flex flex-col">
                        <span
                          className={cn(
                            "font-plus-jakarta-sans text-xs leading-tight font-bold sm:text-[13px]",
                            isActive ? "text-white" : "text-neutral-900",
                          )}
                        >
                          {catName}
                        </span>
                        <span
                          className={cn(
                            "font-plus-jakarta-sans mt-0.5 text-[11px]",
                            isActive ? "text-white/85" : "text-neutral-500",
                          )}
                        >
                          {catCourseCount}
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Right Arrow Button */}
              <button
                type="button"
                aria-label="Scroll categories right"
                onClick={() => scroll("right")}
                className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-neutral-200/90 bg-white text-neutral-700 shadow-xs transition-colors hover:border-neutral-300 hover:bg-neutral-50 active:scale-95 sm:size-10"
              >
                <ChevronRight className="size-4.5 sm:size-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {/* 3-Column Courses Grid */}
        {activeCourses.length > 0 ? (
          <div
            className={cn(
              "grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-7 lg:grid-cols-3 lg:gap-8",
              align === "left" ? "mt-6 sm:mt-7" : "mt-8 sm:mt-10",
            )}
          >
            {activeCourses.map((course) => {
              const cardVariant =
                course.variant ??
                (showDeliveryTabs && deliveryMode === "free"
                  ? "free"
                  : (defaultCourseVariant ?? "live"));
              const isRecorded = cardVariant === "recorded";
              const isFree = cardVariant === "free";

              return (
                <ProductCard
                  key={course.id}
                  id={course.id}
                  title={course.title}
                  description={
                    course.description ??
                    "Learn industry-relevant skills with practical projects and expert mentor guidance."
                  }
                  thumbnail={course.thumbnail}
                  href={course.href}
                  variant={cardVariant}
                  badges={
                    course.badges ??
                    (isRecorded || isFree
                      ? undefined
                      : course.badgeLive
                        ? [course.badgeLive, course.badgeType ?? "Online"]
                        : undefined)
                  }
                  startDate={isRecorded || isFree ? undefined : course.startDate}
                  availableSeats={isRecorded || isFree ? undefined : course.seatsAvailable}
                  totalSeats={course.totalSeats ?? 20}
                  videoLessonsCount={course.videoLessonsCount ?? "200+ Video lesson"}
                  lifetimeAccess={course.lifetimeAccess ?? true}
                  certificateIncluded={course.certificateIncluded ?? true}
                  price={isFree ? undefined : (course.price ?? 4680)}
                  originalPrice={isFree ? undefined : course.originalPrice}
                  discountText={isFree ? undefined : course.discountText}
                  offerDeadlineText={isFree ? undefined : course.offerDeadlineText}
                />
              );
            })}
          </div>
        ) : (
          <p
            className={cn(
              "font-plus-jakarta-sans text-center text-sm text-neutral-500 sm:text-base",
              align === "left" ? "mt-6 text-left sm:mt-7" : "mt-8 sm:mt-10",
            )}
          >
            {tFeatured("emptyDelivery")}
          </p>
        )}
      </Container>
    </Section>
  );
}
