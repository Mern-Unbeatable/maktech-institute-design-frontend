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

export interface StudentProgressViewProps {
  initialProgressData?: Record<string, StudentProgressCourseMetricsDto>;
  className?: string;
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
}: StudentProgressViewProps) {
  const t = useTranslations("progress");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [selectedCourse, setSelectedCourse] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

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
    <div className={cn("flex w-full flex-col gap-7 sm:gap-8 font-plus-jakarta-sans", className)}>
      {/* 1. Header Row & Course Selector */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex flex-col gap-0.5">
          <h1 className="font-manrope text-2xl sm:text-[27px] font-medium text-[#121212] tracking-tight">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans text-xs text-[#6F6F76] sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        {/* Course Filter Dropdown matching Figma layout */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="flex h-[42px] w-full min-w-[200px] sm:w-[240px] items-center justify-between rounded-[10px] bg-white px-3.5 text-sm font-normal text-[#121212] outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-colors hover:border-neutral-300 cursor-pointer shadow-2xs"
          >
            <span className="truncate">
              {isBangla && activeCourseOption?.labelBn
                ? activeCourseOption.labelBn
                : activeCourseOption?.label || t("allCourses")}
            </span>
            <ChevronDown
              className={cn(
                "size-4 shrink-0 text-neutral-600 transition-transform duration-200",
                isDropdownOpen && "rotate-180",
              )}
            />
          </button>

          {isDropdownOpen && (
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
                        "flex w-full items-center justify-between px-3.5 py-2.5 text-left text-xs sm:text-sm font-medium transition-colors cursor-pointer",
                        isSelected
                          ? "bg-[#FFF2EA] text-[#FD640F]"
                          : "text-neutral-700 hover:bg-neutral-50",
                      )}
                    >
                      <span className="truncate">{label}</span>
                      {isSelected && (
                        <span className="size-1.5 rounded-full bg-[#FD640F] shrink-0" />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* 2. Top Metrics Section: Average Score Card + Curriculum Completion Card */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-6 items-stretch">
        {/* Left: Average Score Card (Figma: 546.67px, p-32, r-32) */}
        <div className="lg:col-span-5 xl:col-span-4 flex flex-col justify-between rounded-[28px] sm:rounded-[32px] bg-white p-6 sm:p-8 outline outline-1 outline-black/10 shadow-2xs">
          <div className="flex flex-col">
            <span className="text-base font-medium text-[#494455]">
              {t("averageScore")}
            </span>

            <div className="flex items-baseline my-5 sm:my-7">
              <span className="font-manrope text-6xl sm:text-7xl font-bold tracking-tight text-[#078845] leading-none">
                {activeMetrics.averageScorePercentage}%
              </span>
              <span className="text-base font-medium text-[#7B7486] ml-2">
                {t("outOf100")}
              </span>
            </div>
          </div>

          {/* Top 5% Cohort Callout (Figma: #EDF4FF, r-16) */}
          <div className="flex items-center gap-3 rounded-2xl bg-[#EDF4FF] p-3.5 sm:p-4">
            <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-full bg-white shadow-2xs text-[#078845]">
              <Star className="size-4 sm:size-5 fill-[#078845]" />
            </div>
            <p className="text-xs sm:text-sm font-medium text-[#091D2D] leading-snug">
              {t("topCohort")}
            </p>
          </div>
        </div>

        {/* Right: Curriculum Completion Card (Figma: 981px, p-32, r-32) */}
        <div className="lg:col-span-7 xl:col-span-8 flex flex-col justify-between rounded-[28px] sm:rounded-[32px] bg-white p-6 sm:p-8 outline outline-1 outline-black/10 shadow-2xs">
          <div>
            <h2 className="font-manrope text-xl sm:text-2xl font-semibold text-[#091D2D] tracking-tight">
              {t("topScorerTitle")}
            </h2>
            <p className="text-sm sm:text-base text-[#494455] mt-1.5 leading-relaxed">
              {t("topScorerSubtitle")}
            </p>
          </div>

          <div className="w-full h-px bg-[#C7C7C7]/60 my-5 sm:my-6" />

          {/* 4 Stat Boxes (Figma: Completed, Remaining, Test completed, Time spent) */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
            {/* 1. Completed Lessons */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#F9FAFB] p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                {t("completedLessons")}
              </span>
              <span className="font-manrope text-2xl font-bold text-[#1C1B1F] mt-1">
                {String(activeMetrics.completedLessonsCount).padStart(2, "0")}
              </span>
            </div>

            {/* 2. Remaining Lessons */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#F0FDF4] p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#00A74B]">
                {t("remainingLessons")}
              </span>
              <span className="font-manrope text-2xl font-bold text-[#00A74B] mt-1">
                {String(activeMetrics.remainingLessonsCount).padStart(2, "0")}
              </span>
            </div>

            {/* 3. Test Completed */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#FEF2F2] p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#B3261E]">
                {t("testCompleted")}
              </span>
              <span className="font-manrope text-2xl font-bold text-[#B3261E] mt-1">
                {String(activeMetrics.testsCompletedCount).padStart(2, "0")}
              </span>
            </div>

            {/* 4. Time Spent */}
            <div className="flex flex-col justify-between rounded-2xl bg-[#F9FAFB] p-3.5 sm:p-4">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#9CA3AF]">
                {t("timeSpent")}
              </span>
              <span className="font-manrope text-2xl font-bold text-[#1C1B1F] mt-1">
                {isBangla ? activeMetrics.timeSpentTextBn : activeMetrics.timeSpentText}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 3. Leaderboard Section (Figma: r-18, outline-1 #E8E6E2) */}
      <div className="flex flex-col rounded-[18px] bg-white p-5 sm:p-7 outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
        {/* Leaderboard Header */}
        <div className="flex flex-col gap-0.5 pb-4">
          <h3 className="font-manrope text-base sm:text-lg font-bold text-[#121212]">
            {t("leaderboard")}
          </h3>
          <p className="font-plus-jakarta-sans text-xs text-[#6F6F76]">
            {t("leaderboardSubtitle")}
          </p>
        </div>

        {/* Leaderboard Rows */}
        <div className="flex flex-col divide-y divide-[#E8E6E2]/80">
          {activeMetrics.leaderboard.map((student) => {
            const studentName = isBangla ? student.nameBn : student.name;

            return (
              <div
                key={student.rank}
                className={cn(
                  "flex items-center justify-between py-3.5 px-3 sm:px-4 rounded-[10px] transition-colors",
                  student.isCurrentUser
                    ? "bg-[#FFF1E8] border border-[#FFD6BD] my-1"
                    : "hover:bg-neutral-50/60",
                )}
              >
                {/* Left: Rank, Avatar, Student Name & Courses */}
                <div className="flex items-center gap-3 sm:gap-4 min-w-0">
                  {/* Rank */}
                  <span className="font-manrope text-xs sm:text-sm font-bold text-[#121212] w-6 sm:w-8 shrink-0">
                    #{student.rank}
                  </span>

                  {/* Avatar */}
                  <div
                    style={{
                      backgroundColor: student.avatarBgColor ?? "#FFE3D2",
                      color: student.avatarTextColor ?? "#9D3A00",
                    }}
                    className="flex size-8 sm:size-9 shrink-0 items-center justify-center rounded-full text-xs font-bold font-plus-jakarta-sans"
                  >
                    {student.initials}
                  </div>

                  {/* Name & Completed count */}
                  <div className="flex flex-col min-w-0">
                    <span className="truncate text-xs sm:text-[13px] font-bold text-[#121212]">
                      {studentName}
                    </span>
                    <span className="text-[10px] sm:text-xs text-[#999999] font-normal">
                      {t("coursesCompleted", {
                        count: student.completedCoursesCount,
                      })}
                    </span>
                  </div>
                </div>

                {/* Right: Score Performance & Optional 'You' badge */}
                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                  <div className="flex flex-col items-end">
                    <span className="font-plus-jakarta-sans text-xs sm:text-[13px] font-bold text-[#121212]">
                      {student.testPerformancePercentage}%
                    </span>
                    <span className="text-[10px] sm:text-xs text-[#999999] font-normal">
                      {t("testPerformance")}
                    </span>
                  </div>

                  {student.isCurrentUser && (
                    <span className="rounded-[6px] bg-[#FFF1E8] border border-[#FFD6BD] px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-[#A64008]">
                      {t("youBadge")}
                    </span>
                  )}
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
