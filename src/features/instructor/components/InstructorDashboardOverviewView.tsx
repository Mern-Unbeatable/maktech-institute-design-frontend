"use client";

import {
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Radio,
  Star,
  Users,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useRef, useState } from "react";

import { ProductCard } from "@/components/common/ProductCard";
import { useAuth } from "@/features/auth/context/AuthContext";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { INSTRUCTOR_DASHBOARD_MOCK_DATA } from "../mocks/instructorDashboardMockData";
import type {
  InstructorAssignedCourseDto,
  InstructorCoursePerformanceDto,
  InstructorMetricDto,
  InstructorScheduleDayDto,
  InstructorStudentActivityDto,
  InstructorUpcomingClassDto,
} from "../types";

export interface InstructorDashboardOverviewViewProps {
  initialMetrics?: InstructorMetricDto[];
  initialCourses?: InstructorAssignedCourseDto[];
  initialClasses?: InstructorUpcomingClassDto[];
  initialActivities?: InstructorStudentActivityDto[];
  initialSchedule?: InstructorScheduleDayDto[];
  initialPerformance?: InstructorCoursePerformanceDto[];
}

export function InstructorDashboardOverviewView({
  initialMetrics = INSTRUCTOR_DASHBOARD_MOCK_DATA.metrics,
  initialCourses = INSTRUCTOR_DASHBOARD_MOCK_DATA.assignedCourses,
  initialClasses = INSTRUCTOR_DASHBOARD_MOCK_DATA.upcomingClasses,
  initialActivities = INSTRUCTOR_DASHBOARD_MOCK_DATA.studentActivities,
  initialSchedule = INSTRUCTOR_DASHBOARD_MOCK_DATA.scheduleDays,
  initialPerformance = INSTRUCTOR_DASHBOARD_MOCK_DATA.performance,
}: InstructorDashboardOverviewViewProps) {
  const t = useTranslations("instructorDashboard");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const { user } = useAuth();

  const scheduleScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollState = useCallback(() => {
    const el = scheduleScrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 6);
  }, []);

  useEffect(() => {
    const el = scheduleScrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const handleScrollSchedule = (direction: "left" | "right") => {
    const el = scheduleScrollRef.current;
    if (!el) return;
    // Scroll smoothly by ~2-3 columns on mobile (220px) or ~60% of container width on larger screens
    const scrollDistance = Math.max(220, Math.round(el.clientWidth * 0.6));
    el.scrollBy({
      left: direction === "left" ? -scrollDistance : scrollDistance,
      behavior: "smooth",
    });
    setTimeout(updateScrollState, 350);
  };

  // Greeting name priority: active session name -> mock name -> "Ismail"
  const displayName =
    user?.name?.split(" ")[0] ?? INSTRUCTOR_DASHBOARD_MOCK_DATA.instructorName;

  // Icon resolver for metric items
  const getMetricIcon = (iconName: InstructorMetricDto["iconName"]) => {
    switch (iconName) {
      case "BookOpen":
        return BookOpen;
      case "Users":
        return Users;
      case "Calendar":
        return Calendar;
      case "ClipboardCheck":
        return ClipboardCheck;
      case "Star":
        return Star;
      default:
        return BookOpen;
    }
  };

  return (
    <div className="flex w-full flex-col gap-7 sm:gap-8">
      {/* 1. Page Header (Styled identically to student dashboard header) */}
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          {t("greeting", { name: displayName })}
        </h1>
        <p className="font-plus-jakarta-sans text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      {/* 2. Top 5-Card Metrics Strip — stacked on mobile so labels never truncate */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-5">
        {initialMetrics.map((metric) => {
          const Icon = getMetricIcon(metric.iconName);
          return (
            <div
              key={metric.id}
              className="flex h-full flex-col items-start gap-2.5 rounded-[14px] border border-[#E9E9EC] bg-white p-3.5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:flex-row sm:items-center sm:gap-3.5 sm:p-4"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] text-[#FD640F] sm:size-[42px] sm:rounded-[11px]">
                <Icon className="size-4 sm:size-5" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug text-[#6D6F78] sm:text-xs">
                  {isBangla && metric.labelBn ? metric.labelBn : metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-xl font-extrabold leading-tight text-[#121212] tabular-nums sm:text-2xl lg:text-[30px]">
                  {metric.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. My Assigned Courses Section */}
      <section aria-labelledby="assigned-courses-heading" className="flex flex-col gap-4 sm:gap-5">
        <div className="flex items-center justify-between">
          <div>
            <h2
              id="assigned-courses-heading"
              className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl"
            >
              {t("assignedCourses.heading")}
            </h2>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
              {t("assignedCourses.description")}
            </p>
          </div>

          <Link
            href="/instructor/dashboard/courses"
            className="group font-plus-jakarta-sans inline-flex items-center gap-1 text-xs font-bold text-[#585960] transition-colors hover:text-[#FD640F] sm:text-sm"
          >
            <span>{t("assignedCourses.viewAll")}</span>
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* 3-Column Assigned Course Cards (Reusing ProductCard with variant='enrolled') */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {initialCourses.map((course) => (
            <ProductCard
              key={course.id}
              id={course.id}
              title={isBangla && course.titleBn ? course.titleBn : course.title}
              description={
                isBangla && course.descriptionBn ? course.descriptionBn : course.description
              }
              thumbnail={course.thumbnail}
              variant="enrolled"
              badges={isBangla && course.badgesBn ? course.badgesBn : course.badges}
              completedLessons={course.completedLessons}
              totalLessons={course.totalLessons}
              progressPercent={course.progressPercent}
              ctaText={t("assignedCourses.viewDetails")}
              href={
                course.href && course.href !== "/instructor/dashboard/courses"
                  ? course.href
                  : `/instructor/dashboard/courses/${course.slug}`
              }
            />
          ))}
        </div>
      </section>

      {/* 4. Middle Row: Upcoming Classes (2-col span) + Recent Student Activity (1-col span) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 sm:gap-6">
        {/* Left: Upcoming Classes */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-2">
          {/* Card Header */}
          <div className="flex items-center justify-between pb-2 border-b border-[#E9E9EC]">
            <div>
              <h2 className="font-manrope text-lg font-bold text-[#121212]">
                {t("upcomingClasses.heading")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
                {t("upcomingClasses.description")}
              </p>
            </div>

            <Link
              href="/instructor/dashboard/classes"
              className="group font-plus-jakarta-sans inline-flex items-center gap-1 text-xs font-bold text-[#585960] transition-colors hover:text-[#FD640F]"
            >
              <span>{t("upcomingClasses.viewAll")}</span>
              <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Classes List */}
          <div className="divide-y divide-[#E9E9EC]">
            {initialClasses.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 py-4 first:pt-4 last:pb-0"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  {/* Date Tile */}
                  <div className="flex size-[48px] shrink-0 flex-col items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white shadow-2xs">
                    <span className="font-manrope text-[17px] font-bold text-[#121212] leading-none">
                      {item.dayNumber}
                    </span>
                    <span className="font-plus-jakarta-sans mt-0.5 text-[10px] text-[#6D6F78] leading-none uppercase">
                      {isBangla && item.dayNameBn ? item.dayNameBn : item.dayName}
                    </span>
                  </div>

                  {/* Title & Meta */}
                  <div className="flex flex-col min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-manrope text-sm font-semibold text-[#121212] truncate">
                        {isBangla && item.titleBn ? item.titleBn : item.title}
                      </span>
                      {item.isLive ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F1] px-2.5 py-0.5 font-plus-jakarta-sans text-[10px] font-bold text-[#16845B]">
                          <span className="size-1.5 rounded-full bg-[#16845B] animate-pulse" />
                          {t("upcomingClasses.liveNow")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-[#FFF3EB] px-2.5 py-0.5 font-plus-jakarta-sans text-[10px] font-bold text-[#DF5000]">
                          {t("upcomingClasses.upcoming")}
                        </span>
                      )}
                    </div>
                    <span className="font-plus-jakarta-sans text-xs text-[#6D6F78] truncate mt-0.5">
                      {isBangla && item.courseTitleBn ? item.courseTitleBn : item.courseTitle}
                    </span>
                    <div className="font-plus-jakarta-sans mt-1 flex items-center gap-1.5 text-xs text-[#777777]">
                      <Clock className="size-3.5 shrink-0 text-[#777777]" />
                      <span>{isBangla && item.timeStringBn ? item.timeStringBn : item.timeString}</span>
                    </div>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="self-end sm:self-auto shrink-0">
                  {item.isLive ? (
                    <Link
                      href={item.actionHref ?? "/instructor/dashboard/live"}
                      className="font-plus-jakarta-sans inline-flex items-center gap-1.5 rounded-[9px] bg-[#FD640F] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#e05508]"
                    >
                      <Radio className="size-3.5 animate-pulse" />
                      <span>{t("upcomingClasses.joinClass")}</span>
                    </Link>
                  ) : (
                    <Link
                      href={item.actionHref ?? "/instructor/dashboard/classes"}
                      className="font-plus-jakarta-sans inline-flex items-center rounded-[9px] border border-[#E9E9EC] bg-white px-4 py-2 text-xs font-bold text-[#121212] transition-colors hover:bg-neutral-50 hover:border-neutral-300"
                    >
                      {t("upcomingClasses.details")}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Student Activity */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-1">
          <div className="pb-2 border-b border-[#E9E9EC]">
            <h2 className="font-manrope text-lg font-bold text-[#121212]">
              {t("recentActivity.heading")}
            </h2>
            <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
              {t("recentActivity.description")}
            </p>
          </div>

          <div className="divide-y divide-[#E9E9EC] flex-1">
            {initialActivities.map((act) => (
              <div key={act.id} className="flex items-start gap-3 py-3 sm:py-3.5 first:pt-3.5 last:pb-0">
                <div className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#222222] font-plus-jakarta-sans text-[11px] font-bold text-white shadow-2xs">
                  {act.initials}
                </div>
                <div className="flex flex-col min-w-0">
                  <p className="font-plus-jakarta-sans text-xs font-bold text-[#121212] leading-tight">
                    {act.studentName}{" "}
                    <span className="font-normal text-neutral-700">
                      {isBangla && act.actionTextBn ? act.actionTextBn : act.actionText}
                    </span>
                  </p>
                  <p className="font-plus-jakarta-sans text-[11px] text-[#6D6F78] mt-0.5">
                    {isBangla && act.targetBn ? act.targetBn : act.target} ·{" "}
                    {isBangla && act.timeAgoBn ? act.timeAgoBn : act.timeAgo}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Bottom Row: Weekly Teaching Schedule (2-col span) + Course Performance (1-col span) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 sm:gap-6">
        {/* Left: Weekly Teaching Schedule */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-2">
          {/* Header with Month & Controls */}
          <div className="flex items-center justify-between pb-3 border-b border-[#E9E9EC]">
            <div>
              <h2 className="font-manrope text-lg font-bold text-[#121212]">
                {t("schedule.heading")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
                {t("schedule.month")}
              </p>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => handleScrollSchedule("left")}
                disabled={!canScrollLeft}
                className={cn(
                  "flex size-8 items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900",
                  canScrollLeft
                    ? "cursor-pointer"
                    : "opacity-40 cursor-not-allowed",
                )}
                aria-label={t("schedule.previousWeek")}
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollSchedule("right")}
                disabled={!canScrollRight}
                className={cn(
                  "flex size-8 items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900",
                  canScrollRight
                    ? "cursor-pointer"
                    : "opacity-40 cursor-not-allowed",
                )}
                aria-label={t("schedule.nextWeek")}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          {/* Schedule Strip (Horizontal scrollable calendar columns with clean left dividers) */}
          <div
            ref={scheduleScrollRef}
            className="mt-4 flex items-stretch overflow-x-auto divide-x divide-[#E9E9EC] pb-2 min-h-[175px] scroll-smooth no-scrollbar"
          >
            {initialSchedule.map((day) => {
              const event = day.event;

              return (
                <div
                  key={day.id}
                  className="flex w-[105px] min-w-[105px] sm:w-auto sm:flex-1 shrink-0 flex-col gap-2.5 px-2.5 py-2 first:pl-0"
                >
                  {/* Day Header */}
                  <span className="font-plus-jakarta-sans text-[11px] font-bold text-[#6D6F78]">
                    {isBangla && day.dayNameBn ? day.dayNameBn : day.dayName} {day.dayNumber}
                  </span>

                  {/* Optional Schedule Event Card */}
                  {event && (
                    <div
                      className={cn(
                        "flex flex-col gap-1 rounded-[7px] p-2 text-[10px] transition-transform hover:scale-[1.02] shadow-2xs",
                        event.theme === "peach" &&
                          "bg-[#FFF3EB] text-[#A9440D] border border-orange-200/60",
                        event.theme === "lime" &&
                          "bg-[#FCFFEB] text-[#353C0A] border border-lime-200/60",
                        event.theme === "mint" &&
                          "bg-[#EAF8F1] text-[#16845B] border border-emerald-200/60",
                      )}
                    >
                      <span className="font-plus-jakarta-sans font-bold leading-tight">
                        {isBangla && event.timeBn ? event.timeBn : event.time}
                      </span>
                      <span className="font-plus-jakarta-sans font-normal leading-tight line-clamp-2">
                        {isBangla && event.titleBn ? event.titleBn : event.title}
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Course Performance */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-1">
          <div className="pb-3 border-b border-[#E9E9EC]">
            <h2 className="font-manrope text-lg font-bold text-[#121212]">
              {t("coursePerformance.heading")}
            </h2>
            <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
              {t("coursePerformance.description")}
            </p>
          </div>

          <div className="flex flex-col gap-5 pt-4">
            {initialPerformance.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-plus-jakarta-sans text-xs">
                  <span className="font-medium text-[#121212] truncate max-w-[210px]">
                    {isBangla && item.titleBn ? item.titleBn : item.title}
                  </span>
                  <span className="font-bold text-[#121212]">{item.completionPercent}%</span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-[#EEEEEE]"
                  role="progressbar"
                  aria-valuenow={item.completionPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-[#FD640F] transition-all duration-500"
                    style={{ width: `${item.completionPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default InstructorDashboardOverviewView;
