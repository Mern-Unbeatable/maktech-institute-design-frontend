"use client";

import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  RotateCcw,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { CourseGridSection } from "@/components/common/CourseGridSection";
import { ProductCard } from "@/components/common/ProductCard";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface EnrolledCourseItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  thumbnail: string;
  type: "live" | "offline" | "recorded" | "free";
  badges: string[];
  completedLessons: number;
  totalLessons: number;
  progressPercent: number;
}

export const DEFAULT_ENROLLED_COURSES: EnrolledCourseItem[] = [
  {
    id: "course-1",
    slug: "complete-digital-marketing-masterclass",
    title: "Complete Digital Marketing Masterclass",
    description: "Learn SEO, social media marketing, content strategy, and paid advertising.",
    thumbnail: "/courses/course-digital-marketing.jpg",
    type: "live",
    badges: ["Live Course", "Online"],
    completedLessons: 12,
    totalLessons: 28,
    progressPercent: 86,
  },
  {
    id: "course-2",
    slug: "turn-social-media-into-growth-engine",
    title: "Turn Social Media into a Growth Engine.",
    description: "Create engaging content and run effective Facebook and Instagram ad campaigns.",
    thumbnail: "/courses/course-social-media.jpg",
    type: "recorded",
    badges: ["Recorded Courses"],
    completedLessons: 12,
    totalLessons: 28,
    progressPercent: 55,
  },
  {
    id: "course-3",
    slug: "seo-google-ads-beginner-to-pro",
    title: "SEO & Google Ads: From Beginner to Pro",
    description: "Boost search rankings and drive targeted traffic with SEO and Google Ads.",
    thumbnail: "/courses/course-seo-ads.jpg",
    type: "free",
    badges: ["Free Courses"],
    completedLessons: 12,
    totalLessons: 28,
    progressPercent: 55,
  },
  {
    id: "course-4",
    slug: "seo-google-ads-offline",
    title: "SEO & Google Ads: From Beginner to Pro",
    description: "Boost search rankings and drive targeted traffic with SEO and Google Ads.",
    thumbnail: "/courses/course-web-dev.jpg",
    type: "offline",
    badges: ["Live Course", "Offline"],
    completedLessons: 12,
    totalLessons: 28,
    progressPercent: 55,
  },
];

export function StudentCoursesDashboard() {
  const t = useTranslations("studentDashboard");

  const [courses, setCourses] = useState<EnrolledCourseItem[]>(DEFAULT_ENROLLED_COURSES);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const isEmpty = courses.length === 0;

  // Compute metrics based on active enrolled courses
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

  // Category counts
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

  // Filter courses based on active tab
  const filteredCourses = courses.filter((course) => {
    if (activeFilter === "all") return true;
    return course.type === activeFilter;
  });

  return (
    <div className="flex w-full flex-col gap-8">
      {/* 1. Top Metrics 4-Card Summary Strip — stacked on mobile so labels never truncate */}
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

      {/* 2. My Enrolled Courses Section */}
      <div className="flex flex-col gap-5">
        {/* Section Header & Subtitle */}
        <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
              {t("myCourses.heading")}
            </h1>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
              {t("myCourses.description")}
            </p>
          </div>

          {/* Quick Demo Toggle for Testing Populated vs Empty State */}
          <button
            type="button"
            onClick={() => {
              if (isEmpty) {
                setCourses(DEFAULT_ENROLLED_COURSES);
              } else {
                setCourses([]);
              }
            }}
            className="mt-2 inline-flex w-fit items-center gap-1.5 rounded-[8px] border border-neutral-200 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-600 transition-colors hover:border-neutral-300 hover:text-neutral-900 sm:mt-0"
            title="Toggle between having enrolled courses vs 0 courses"
          >
            <RotateCcw className="size-3" />
            <span>{isEmpty ? t("myCourses.loadDemo") : t("myCourses.testEmpty")}</span>
          </button>
        </div>

        {/* Filter Pills Row: Horizontally scrollable on mobile (left-to-right & right-to-left) with zero visible scrollbar */}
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

        {/* Courses Display or Empty State */}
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
          /* "No Courses Yet" Empty UI */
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
            <div className="flex flex-wrap items-center justify-center gap-3">
              {isEmpty && (
                <button
                  type="button"
                  onClick={() => setCourses(DEFAULT_ENROLLED_COURSES)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] bg-[#121212] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#FD640F] sm:text-sm"
                >
                  <span>{t("emptyState.loadDemo")}</span>
                  <RotateCcw className="size-3.5" />
                </button>
              )}
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-[8px] border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-all hover:border-neutral-400 hover:bg-neutral-50 sm:text-sm"
              >
                <span>{t("emptyState.browseAll")}</span>
                <ArrowRight className="size-4 text-[#FD640F]" />
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* 3. Explore Free Courses Section (Uses Common CourseGridSection component) */}
      <div className="border-t border-neutral-200/80 pt-6">
        <CourseGridSection
          id="free-courses"
          title={t("freeCoursesSection.heading")}
          subtitle={t("freeCoursesSection.description")}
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
