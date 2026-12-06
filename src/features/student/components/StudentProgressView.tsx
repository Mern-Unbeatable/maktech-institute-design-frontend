"use client";

import { ChevronDown, Star } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

import {
  MOCK_STUDENT_PROGRESS_DATA,
  type StudentProgressCourseMetricsDto,
} from "../mocks/studentProgressMockData";
import { MOCK_STUDENT_COURSES_FILTER } from "../mocks/studentResourcesMockData";

export interface StudentProgressProfile {
  name: string;
  nameBn?: string;
  email: string;
  phone?: string;
}

export interface StudentProgressViewProps {
  initialProgressData?: Record<string, StudentProgressCourseMetricsDto>;
  className?: string;
  /**
   * `adminDetails` — Student Details header + identity strip; hides course filter.
   * Reuses the same average-score / performance / leaderboard blocks.
   */
  variant?: "default" | "adminDetails";
  /** Required for `adminDetails` — name / email / phone strip. */
  student?: StudentProgressProfile;
}

const DEFAULT_METRICS: StudentProgressCourseMetricsDto = {
  averageScorePercentage: 87,
  completedLessonsCount: 67,
  remainingLessonsCount: 29,
  testsCompletedCount: 8,
  timeSpentText: "6m 42s",
  timeSpentTextBn: "৬মি ৪২সে",
  leaderboard: [],
};

const DEFAULT_COURSE_OPTION = {
  id: "all",
  label: "All Courses",
  labelBn: "সকল কোর্স",
};

export function StudentProgressView({
  initialProgressData = MOCK_STUDENT_PROGRESS_DATA,
  className,
  variant = "default",
  student,
}: StudentProgressViewProps) {
  const t = useTranslations("progress");
  const tAdmin = useTranslations("adminStudents.details");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const isAdminDetails = variant === "adminDetails";

  const [selectedCourse, setSelectedCourse] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const displayName =
    student && isBangla && student.nameBn ? student.nameBn : student?.name;

  // Active course metrics
  const activeMetrics = useMemo(() => {
    return (
      initialProgressData[selectedCourse] ??
      initialProgressData["all"] ??
      DEFAULT_METRICS
    );
  }, [initialProgressData, selectedCourse]);

  // Active course label
  const activeCourseOption = useMemo(() => {
    return (
      MOCK_STUDENT_COURSES_FILTER.find((c) => c.id === selectedCourse) ??
      DEFAULT_COURSE_OPTION
    );
  }, [selectedCourse]);

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans", className)}>
      {/* 1. Header Row & Course Selector (Exact match to Courses, Resources, and Certificates typography) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {isAdminDetails ? tAdmin("heading") : t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {isAdminDetails ? tAdmin("subtitle") : t("subtitle")}
          </p>
        </div>

        {!isAdminDetails ? (
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="inline-flex h-[42px] w-full min-w-[180px] cursor-pointer items-center justify-between rounded-[10px] bg-white px-3 font-plus-jakarta-sans text-sm font-normal text-[#121212] outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-colors hover:border-neutral-300 sm:w-[240px]"
            >
              <span className="truncate">
                {isBangla && activeCourseOption?.labelBn
                  ? activeCourseOption.labelBn
                  : activeCourseOption?.label || t("allCourses")}
              </span>
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-neutral-500 transition-transform duration-200",
                  isDropdownOpen && "rotate-180",
                )}
              />
            </button>

            {isDropdownOpen ? (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute right-0 top-full z-40 mt-1.5 w-full min-w-[240px] rounded-[12px] border border-neutral-200 bg-white py-1.5 shadow-xl animate-in fade-in slide-in-from-top-1">
                  {MOCK_STUDENT_COURSES_FILTER.map((option) => {
                    const isSelected = selectedCourse === option.id;
                    const label =
                      isBangla && option.labelBn ? option.labelBn : option.label;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => {
                          setSelectedCourse(option.id);
                          setIsDropdownOpen(false);
                        }}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between px-3.5 py-2.5 text-left text-xs font-medium transition-colors sm:text-sm",
                          isSelected
                            ? "bg-[#FFF2EA] text-[#FD640F]"
                            : "text-neutral-700 hover:bg-neutral-50",
                        )}
                      >
                        <span className="truncate">{label}</span>
                        {isSelected ? (
                          <span className="size-1.5 shrink-0 rounded-full bg-[#FD640F]" />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </div>

      {isAdminDetails && student ? (
        <div className="flex flex-col gap-4 rounded-[16px] bg-white px-5 py-4 outline outline-1 outline-[#E8E6E2] -outline-offset-1 sm:flex-row sm:flex-wrap sm:items-start sm:justify-between sm:gap-6 sm:px-6 sm:py-5">
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-plus-jakarta-sans text-sm font-bold text-neutral-900">
              {tAdmin("studentName")}
            </span>
            <span className="font-plus-jakarta-sans text-sm text-neutral-500">
              {displayName}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-plus-jakarta-sans text-sm font-bold text-neutral-900">
              {tAdmin("email")}
            </span>
            <span className="font-plus-jakarta-sans break-all text-sm text-neutral-500">
              {student.email}
            </span>
          </div>
          <div className="flex min-w-0 flex-col gap-1">
            <span className="font-plus-jakarta-sans text-sm font-bold text-neutral-900">
              {tAdmin("phone")}
            </span>
            <span className="font-plus-jakarta-sans text-sm text-neutral-500">
              {student.phone ?? "—"}
            </span>
          </div>
        </div>
      ) : null}

      {/* 2. Top Metrics Section: Average Score Card + Curriculum Completion Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* Left: Average Score Card */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between rounded-[24px] sm:rounded-[28px] bg-white p-5 sm:p-7 outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
          <div className="flex flex-col">
            <span className="font-manrope text-sm sm:text-base font-bold text-neutral-900">
              {t("averageScore")}
            </span>

            <div className="flex items-baseline my-4 sm:my-6">
              <span className="font-manrope text-5xl sm:text-6xl font-bold tracking-tight text-[#078845] leading-none">
                {activeMetrics.averageScorePercentage}%
              </span>
              <span className="font-plus-jakarta-sans text-sm sm:text-base font-medium text-neutral-500 ml-2">
                {t("outOf100")}
              </span>
            </div>
          </div>

          {/* Top 5% Cohort Callout */}
          <div className="flex items-center gap-3 rounded-xl bg-[#EDF4FF] p-3 sm:p-3.5">
            <div className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full bg-white shadow-2xs text-[#078845]">
              <Star className="size-4 fill-[#078845]" />
            </div>
            <p className="font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-neutral-900 leading-snug">
              {t("topCohort")}
            </p>
          </div>
        </div>

        {/* Right: Curriculum Completion Card */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between rounded-[24px] sm:rounded-[28px] bg-white p-5 sm:p-7 outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
          <div>
            <h2 className="font-manrope text-lg sm:text-xl font-bold text-neutral-900 tracking-tight">
              {t("topScorerTitle")}
            </h2>
            <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
              {t("topScorerSubtitle")}
            </p>
          </div>

          <div className="w-full h-px bg-[#E8E6E2] my-4 sm:my-5" />

          {/* 4 Stat Boxes (Completed, Remaining, Test completed, Time spent) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-3.5">
            {/* 1. Completed Lessons */}
            <div className="flex flex-col justify-between rounded-xl bg-[#F9FAFB] p-3 sm:p-3.5">
              <span className="font-plus-jakarta-sans text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                {t("completedLessons")}
              </span>
              <span className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900 mt-1">
                {String(activeMetrics.completedLessonsCount).padStart(2, "0")}
              </span>
            </div>

            {/* 2. Remaining Lessons */}
            <div className="flex flex-col justify-between rounded-xl bg-[#F0FDF4] p-3 sm:p-3.5">
              <span className="font-plus-jakarta-sans text-[10px] font-bold uppercase tracking-wider text-[#00A74B]">
                {t("remainingLessons")}
              </span>
              <span className="font-manrope text-xl sm:text-2xl font-bold text-[#00A74B] mt-1">
                {String(activeMetrics.remainingLessonsCount).padStart(2, "0")}
              </span>
            </div>

            {/* 3. Test Completed */}
            <div className="flex flex-col justify-between rounded-xl bg-[#FEF2F2] p-3 sm:p-3.5">
              <span className="font-plus-jakarta-sans text-[10px] font-bold uppercase tracking-wider text-[#B3261E]">
                {t("testCompleted")}
              </span>
              <span className="font-manrope text-xl sm:text-2xl font-bold text-[#B3261E] mt-1">
                {String(activeMetrics.testsCompletedCount).padStart(2, "0")}
              </span>
            </div>

            {/* 4. Time Spent */}
            <div className="flex flex-col justify-between rounded-xl bg-[#F9FAFB] p-3 sm:p-3.5">
              <span className="font-plus-jakarta-sans text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                {t("timeSpent")}
              </span>
              <span className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900 mt-1">
                {isBangla ? activeMetrics.timeSpentTextBn : activeMetrics.timeSpentText}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Leaderboard Section */}
      <div className="flex flex-col rounded-[20px] bg-white p-5 sm:p-7 outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
        {/* Leaderboard Header */}
        <div className="flex flex-col gap-0.5 pb-4">
          <h3 className="font-manrope text-base sm:text-lg font-bold text-neutral-900">
            {t("leaderboard")}
          </h3>
          <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
            {t("leaderboardSubtitle")}
          </p>
        </div>

        {/* Leaderboard Rows — stack on mobile so name/courses/score stay fully visible */}
        <div className="flex flex-col divide-y divide-[#E8E6E2]/80">
          {activeMetrics.leaderboard.map((entry, idx) => {
            const studentName = isBangla ? entry.nameBn : entry.name;
            const coursesLabel = t("coursesCompleted", {
              count: entry.completedCoursesCount,
            });
            const performanceLabel = t("testPerformance");
            const isHighlighted =
              Boolean(entry.isCurrentUser) ||
              (Boolean(student?.name) &&
                entry.name.toLowerCase() === student?.name.toLowerCase());

            return (
              <div
                key={`leaderboard-${entry.rank}-${idx}`}
                className={cn(
                  "flex flex-col gap-2 rounded-[10px] px-2.5 py-3 transition-colors sm:flex-row sm:items-center sm:gap-4 sm:px-4",
                  isHighlighted
                    ? "my-1 border border-[#FFD6BD] bg-[#FFF1E8]"
                    : "hover:bg-neutral-50/60",
                )}
              >
                <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center sm:gap-4">
                  <span className="font-manrope w-6 shrink-0 pt-1 text-xs font-bold text-neutral-900 sm:w-8 sm:pt-0 sm:text-sm">
                    #{entry.rank}
                  </span>

                  <div
                    style={{
                      backgroundColor: entry.avatarBgColor ?? "#FFE3D2",
                      color: entry.avatarTextColor ?? "#9D3A00",
                    }}
                    className="flex size-8 shrink-0 items-center justify-center rounded-full font-plus-jakarta-sans text-xs font-bold sm:size-9"
                  >
                    {entry.initials}
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col gap-0.5">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span className="break-words font-plus-jakarta-sans text-sm font-bold leading-snug text-neutral-900">
                        {studentName}
                      </span>
                      {isHighlighted ? (
                        <span className="shrink-0 rounded-[6px] border border-[#FFD6BD] bg-white/70 px-1.5 py-0.5 font-plus-jakarta-sans text-[10px] font-bold uppercase tracking-wide text-[#A64008]">
                          {t("youBadge")}
                        </span>
                      ) : null}
                    </div>
                    <span className="font-plus-jakarta-sans text-xs font-normal leading-snug text-neutral-500">
                      {coursesLabel}
                    </span>
                  </div>
                </div>

                <div className="flex items-baseline justify-between gap-2 pl-[2.375rem] sm:flex-col sm:items-end sm:justify-center sm:pl-0">
                  <span className="font-manrope text-sm font-bold tabular-nums text-neutral-900">
                    {entry.testPerformancePercentage}%
                  </span>
                  <span className="font-plus-jakarta-sans text-[11px] font-normal leading-tight text-neutral-500 sm:text-xs">
                    {performanceLabel}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
export default StudentProgressView;
