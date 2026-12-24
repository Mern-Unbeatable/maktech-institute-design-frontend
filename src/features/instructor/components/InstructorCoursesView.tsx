"use client";

import { BookOpen } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import { ProductCard } from "@/components/common/ProductCard";
import { cn } from "@/lib/utils/cn";

import {
  instructorCourseApiErrorMessage,
  listInstructorCourses,
} from "../api/instructorCoursesApi";
import type { InstructorAssignedCourseDto } from "../types";

export type CourseFilterKey = "all" | "online" | "offline";

export interface InstructorCoursesViewProps {
  className?: string;
}

export function InstructorCoursesView({
  className,
}: InstructorCoursesViewProps) {
  const t = useTranslations("instructorCourses");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [activeFilter, setActiveFilter] = useState<CourseFilterKey>("all");
  const [courses, setCourses] = useState<InstructorAssignedCourseDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    listInstructorCourses()
      .then((rows) => {
        if (!mounted) return;
        setCourses(rows);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (!mounted) return;
        setLoadError(instructorCourseApiErrorMessage(error, t("loadError")));
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });
    return () => {
      mounted = false;
    };
  }, [t]);

  // Bengali numeral conversion
  const formatNumber = (num: number) => {
    if (!isBangla) return num.toString();
    const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return num
      .toString()
      .split("")
      .map((d) => banglaDigits[parseInt(d, 10)] ?? d)
      .join("");
  };

  // Dynamic counts for each filter category
  const counts = useMemo(() => {
    const all = courses.length;
    const online = courses.filter(
      (c) =>
        c.deliveryMode === "online" ||
        c.badges?.some((b) => b.toLowerCase().includes("online")) ||
        c.badgesBn?.some((b) => b.includes("অনলাইন")),
    ).length;
    const offline = courses.filter(
      (c) =>
        c.deliveryMode === "offline" ||
        c.badges?.some((b) => b.toLowerCase().includes("offline")) ||
        c.badgesBn?.some((b) => b.includes("অফলাইন")),
    ).length;

    return { all, online, offline };
  }, [courses]);

  const filterTabs: Array<{ id: CourseFilterKey; label: string; count: number }> = [
    { id: "all", label: t("filterAll"), count: counts.all },
    { id: "online", label: t("filterLiveOnline"), count: counts.online },
    { id: "offline", label: t("filterOffline"), count: counts.offline },
  ];

  // Filtered course items
  const filteredCourses = useMemo(() => {
    if (activeFilter === "all") return courses;
    if (activeFilter === "online") {
      return courses.filter(
        (c) =>
          c.deliveryMode === "online" ||
          c.badges?.some((b) => b.toLowerCase().includes("online")) ||
          c.badgesBn?.some((b) => b.includes("অনলাইন")),
      );
    }
    if (activeFilter === "offline") {
      return courses.filter(
        (c) =>
          c.deliveryMode === "offline" ||
          c.badges?.some((b) => b.toLowerCase().includes("offline")) ||
          c.badgesBn?.some((b) => b.includes("অফলাইন")),
      );
    }
    return courses;
  }, [courses, activeFilter]);

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans", className)}>
      {/* 1. Header Row (Consistent typography matching Student & Instructor dashboards) */}
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      {/* 2. Filter Tabs / Pills */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.id;

          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold transition-all duration-200 cursor-pointer shadow-2xs whitespace-nowrap",
                isActive
                  ? "bg-[#121212] text-white border border-[#121212]"
                  : "bg-white text-[#777777] border border-[#E9E9EC] hover:bg-neutral-50 hover:text-neutral-900 hover:border-neutral-300",
              )}
            >
              <span>{tab.label}</span>
              <span
                className={cn(
                  "font-bold",
                  isActive ? "text-white" : "text-[#777777]",
                )}
              >
                {formatNumber(tab.count)}
              </span>
            </button>
          );
        })}
      </div>

      {/* 3. Courses Grid: Reusing ProductCard with variant="enrolled" */}
      {isLoading ? (
        <div
          className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 sm:gap-6"
          aria-busy="true"
          aria-label={t("loadingText")}
        >
          {["card-1", "card-2", "card-3"].map((id) => (
            <div
              key={id}
              aria-hidden="true"
              className="overflow-hidden rounded-[16px] border border-[#E8E9ED] bg-white"
            >
              <div className="h-44 animate-pulse bg-[#EEF0F3]" />
              <div className="flex flex-col gap-3 p-5">
                <div className="h-4 w-24 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
                <div className="h-5 w-3/4 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
                <div className="h-4 w-full animate-pulse rounded-[6px] bg-[#EEF0F3]" />
              </div>
            </div>
          ))}
        </div>
      ) : loadError ? (
        <p className="font-plus-jakarta-sans text-sm text-[#DC2626]">{loadError}</p>
      ) : filteredCourses.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredCourses.map((course) => (
            <ProductCard
              key={course.id}
              id={course.id}
              title={isBangla && course.titleBn ? course.titleBn : course.title}
              description={
                isBangla && course.descriptionBn
                  ? course.descriptionBn
                  : course.description
              }
              thumbnail={course.thumbnail}
              badges={
                isBangla && course.badgesBn ? course.badgesBn : course.badges
              }
              variant="enrolled"
              completedLessons={course.completedLessons}
              totalLessons={course.totalLessons}
              progressPercent={course.progressPercent}
              ctaText={t("viewDetails")}
              href={course.href}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center rounded-[14px] border border-dashed border-[#E9E9EC] bg-white p-12 text-center shadow-2xs">
          <div className="flex size-12 items-center justify-center rounded-full bg-[#FFF3EB] text-[#FD640F] mb-3">
            <BookOpen className="size-6" />
          </div>
          <p className="font-plus-jakarta-sans text-sm text-[#777777]">
            {t("noCoursesFound")}
          </p>
        </div>
      )}
    </div>
  );
}

export default InstructorCoursesView;
