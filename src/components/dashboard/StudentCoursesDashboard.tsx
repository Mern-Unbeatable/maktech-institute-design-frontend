"use client";

import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { CourseGridSection } from "@/components/common/CourseGridSection";
import { ProductCard } from "@/components/common/ProductCard";
import type { CourseCategoryDto, CourseDto } from "@/features/courses/types";
import {
  listCatalogCourses,
  listPublicCategories,
  listStudentCourses,
  studentCourseApiErrorMessage,
  type CatalogCourseDto,
  type StudentEnrolledCourseDto,
} from "@/features/student/api/studentCoursesApi";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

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

function localized(locale: string, en: string, bn: string) {
  return locale === "bn" && bn.trim() ? bn : en;
}

function toEnrolled(
  course: StudentEnrolledCourseDto,
  locale: string,
) {
  return {
    id: course.id,
    slug: course.slug,
    title: localized(locale, course.title, course.titleBn),
    description: localized(locale, course.description, course.descriptionBn),
    thumbnail: course.thumbnail,
    type: course.type,
    badges: locale === "bn" ? course.badgesBn : course.badges,
    completedLessons: course.completedLessons,
    totalLessons: course.totalLessons,
    progressPercent: course.progressPercent,
  };
}

function toCatalogCard(course: CatalogCourseDto, locale: string): CourseDto {
  return {
    id: course.id,
    categoryId: course.categoryId,
    title: localized(locale, course.title, course.titleBn),
    description: localized(locale, course.description, course.descriptionBn),
    thumbnail: course.thumbnail,
    startDate: course.startDate,
    seatsAvailable: course.seatsAvailable,
    totalSeats: course.totalSeats,
    variant: course.courseType === "offline" ? "live" : course.courseType,
    badges: locale === "bn" ? course.badgesBn : course.badges,
    href: `/courses/${course.slug}`,
  };
}

export function StudentCoursesDashboard() {
  const t = useTranslations("studentDashboard");
  const locale = useLocale();

  const [courses, setCourses] = useState<ReturnType<typeof toEnrolled>[]>([]);
  const [categories, setCategories] = useState<CourseCategoryDto[]>([]);
  const [coursesByCategory, setCoursesByCategory] = useState<Record<string, CourseDto[]>>({});
  const [activeFilter, setActiveFilter] = useState<string>("all");
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setLoadError(null);
    Promise.all([
      listStudentCourses(),
      listPublicCategories(),
      listCatalogCourses("free"),
    ])
      .then(([enrolled, categoryRows, freeCourses]) => {
        if (!mounted) return;
        setCourses(enrolled.map((course) => toEnrolled(course, locale)));
        const grouped: Record<string, CourseDto[]> = {};
        for (const course of freeCourses) {
          const card = toCatalogCard(course, locale);
          grouped[course.categoryId] = [...(grouped[course.categoryId] ?? []), card];
        }
        setCoursesByCategory(grouped);
        setCategories(
          categoryRows.map((category) => ({
            id: category.id,
            nameKey: category.key,
            fallbackName: localized(locale, category.name.en, category.name.bn),
            icon: CATEGORY_ICONS.has(category.icon as CourseCategoryDto["icon"])
              ? (category.icon as CourseCategoryDto["icon"])
              : "briefcase",
            courseCount: grouped[category.id]?.length ?? 0,
            href: `/courses?category=${category.key}`,
          })),
        );
      })
      .catch((error: unknown) => {
        if (mounted) {
          setLoadError(studentCourseApiErrorMessage(error, t("loadError")));
        }
      })
      .finally(() => {
        if (mounted) setLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [locale, t]);

  const isEmpty = courses.length === 0;

  const metrics = [
    {
      id: "enrolled",
      label: t("metrics.enrolled"),
      value: courses.length,
      icon: BookOpen,
      iconBg: "bg-orange-50 text-[#FD640F] border border-orange-100/60",
    },
    {
      id: "in-progress",
      label: t("metrics.inProgress"),
      value: courses.filter((c) => c.progressPercent < 100).length,
      icon: Clock,
      iconBg: "bg-blue-50 text-blue-600 border border-blue-100/60",
    },
    {
      id: "completed",
      label: t("metrics.completed"),
      value: courses.filter((c) => c.progressPercent === 100).length,
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600 border border-emerald-100/60",
    },
    {
      id: "upcoming",
      label: t("metrics.upcomingLive"),
      value: courses.filter((c) => c.type === "live" || c.type === "offline").length,
      icon: Calendar,
      iconBg: "bg-purple-50 text-purple-600 border border-purple-100/60",
    },
  ];

  const counts = {
    all: courses.length,
    live: courses.filter((c) => c.type === "live").length,
    offline: courses.filter((c) => c.type === "offline").length,
    recorded: courses.filter((c) => c.type === "recorded").length,
    free: courses.filter((c) => c.type === "free").length,
  };

  const filters = [
    { id: "all", label: t("filters.all", { count: counts.all }) },
    { id: "live", label: t("filters.live", { count: counts.live }) },
    { id: "offline", label: t("filters.offline", { count: counts.offline }) },
    { id: "recorded", label: t("filters.recorded", { count: counts.recorded }) },
    { id: "free", label: t("filters.free", { count: counts.free }) },
  ];

  const filteredCourses = courses.filter((course) => {
    if (activeFilter === "all") return true;
    return course.type === activeFilter;
  });

  if (loading) {
    return (
      <div className="flex w-full flex-col gap-8" aria-busy="true" aria-label={t("loading")}>
        <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
          {["metric-1", "metric-2", "metric-3", "metric-4"].map((id) => (
            <div
              key={id}
              aria-hidden="true"
              className="flex items-center gap-3 rounded-[16px] border border-neutral-200/80 bg-white p-4"
            >
              <div className="size-10 animate-pulse rounded-[10px] bg-[#EEF0F3] sm:size-12" />
              <div className="flex flex-1 flex-col gap-2">
                <div className="h-3 w-20 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
                <div className="h-6 w-10 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
              </div>
            </div>
          ))}
        </div>
        <div className="flex flex-col gap-4" aria-hidden="true">
          <div className="h-7 w-56 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
          <div className="h-4 w-72 max-w-full animate-pulse rounded-[6px] bg-[#EEF0F3]" />
          <div className="flex gap-2">
            {["pill-1", "pill-2", "pill-3", "pill-4"].map((id) => (
              <div key={id} className="h-8 w-24 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
            ))}
          </div>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {["course-1", "course-2", "course-3"].map((id) => (
              <div
                key={id}
                className="overflow-hidden rounded-[16px] border border-neutral-200/80 bg-white"
              >
                <div className="h-44 animate-pulse bg-[#EEF0F3]" />
                <div className="flex flex-col gap-3 p-5">
                  <div className="h-4 w-24 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
                  <div className="h-5 w-3/4 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
                  <div className="h-4 w-full animate-pulse rounded-[6px] bg-[#EEF0F3]" />
                  <div className="mt-2 h-2 w-full animate-pulse rounded-full bg-[#EEF0F3]" />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col gap-4 border-t border-neutral-200/80 pt-6" aria-hidden="true">
          <div className="h-6 w-48 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
          <div className="flex gap-2">
            {["cat-1", "cat-2", "cat-3"].map((id) => (
              <div key={id} className="h-12 w-36 animate-pulse rounded-[12px] bg-[#EEF0F3]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <p className="font-plus-jakarta-sans text-sm text-[#DC2626]">{loadError}</p>
    );
  }

  return (
    <div className="flex w-full flex-col gap-8">
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.id}
              className="flex h-full flex-col items-start gap-2.5 rounded-[16px] border border-neutral-200/80 bg-white p-3.5 shadow-xs sm:flex-row sm:items-center sm:gap-3.5 sm:p-5"
            >
              <div
                className={cn(
                  "flex size-9 shrink-0 items-center justify-center rounded-[10px] sm:size-12 sm:rounded-[12px]",
                  metric.iconBg,
                )}
              >
                <Icon className="size-4 sm:size-6" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-[11px] font-medium leading-snug text-neutral-500 sm:text-xs">
                  {metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-xl font-bold leading-tight text-neutral-900 tabular-nums sm:text-2xl">
                  {metric.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("myCourses.heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {t("myCourses.description")}
          </p>
        </div>

        {!isEmpty && (
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto flex-nowrap scroll-smooth pb-1 sm:flex-wrap sm:overflow-visible sm:pb-0">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "cursor-pointer shrink-0 whitespace-nowrap rounded-[8px] px-3.5 py-1.5 text-xs font-semibold transition-all",
                    isActive
                      ? "bg-[#121212] text-white shadow-xs"
                      : "border border-neutral-200/90 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-900",
                  )}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        )}

        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {filteredCourses.map((course) => (
              <ProductCard
                key={course.id}
                id={course.id}
                title={course.title}
                description={course.description}
                thumbnail={course.thumbnail}
                variant="enrolled"
                badges={course.badges}
                completedLessons={course.completedLessons}
                totalLessons={course.totalLessons}
                progressPercent={course.progressPercent}
                ctaText={t("myCourses.continueLearning")}
                href={`/student/dashboard/learning/${course.slug}`}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center rounded-[16px] border border-dashed border-neutral-300 bg-white/70 p-10 text-center sm:p-14">
            <div className="mb-4 flex size-14 items-center justify-center rounded-full bg-[#FD640F]/10 text-[#FD640F]">
              <BookOpen className="size-7" />
            </div>
            <h3 className="font-manrope text-lg font-bold text-neutral-900 sm:text-xl">
              {t("emptyState.title")}
            </h3>
            <p className="font-plus-jakarta-sans mt-1.5 mb-5 max-w-md text-xs text-neutral-500 sm:text-sm">
              {t("emptyState.description")}
            </p>
            <Link
              href="/courses"
              className="inline-flex items-center gap-2 rounded-[8px] border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-all hover:border-neutral-400 hover:bg-neutral-50 sm:text-sm"
            >
              <span>{t("emptyState.browseAll")}</span>
              <ArrowRight className="size-4 text-[#FD640F]" />
            </Link>
          </div>
        )}
      </div>

      <div className="border-t border-neutral-200/80 pt-6">
        <CourseGridSection
          id="free-courses"
          title={t("freeCoursesSection.heading")}
          subtitle={t("freeCoursesSection.description")}
          categories={categories}
          coursesByCategory={coursesByCategory}
          initialCategoryId={categories[0]?.id ?? ""}
          defaultCourseVariant="free"
          paddingTop="none"
          paddingBottom="none"
          className="bg-transparent"
          align="left"
          disableContainer
        />
      </div>
    </div>
  );
}
