"use client";

import {
  Armchair,
  ArrowRight,
  Bot,
  Briefcase,
  Calendar,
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
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import type { CourseCategoryDto, CoursesMegaMenuData } from "@/features/courses/types";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface CoursesMegaMenuProps {
  data: CoursesMegaMenuData;
  className?: string;
  onItemClick?: () => void;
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

/**
 * Full-width Desktop MegaMenu dropdown for "All Courses" in header (>= lg screens).
 * Features:
 * 1. Full-width #FAF8F5 surface background.
 * 2. 2-column layout (Categories on left, Courses on right).
 * 3. Category selection triggers on 1.5s deliberate hover or instantly on click (active state persists as cursor moves to Courses column).
 * 4. Fixed symmetrical height: switching categories or varying course counts never shifts dropdown height.
 * 5. All action buttons turn orange on hover.
 */
export function CoursesMegaMenu({ data, className, onItemClick }: CoursesMegaMenuProps) {
  const t = useTranslations("megaMenu");
  const [activeCategory, setActiveCategory] = useState<string>(
    data.categories[0]?.id ?? "digital-marketing",
  );
  const hoverTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  const activeCourses = data.coursesByCategory[activeCategory] ?? [];

  const handleCategoryMouseEnter = (categoryId: string) => {
    // Clear any existing timer
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }

    if (categoryId === activeCategory) {
      return;
    }

    // Require at least 1.5s hover before switching active category
    hoverTimeoutRef.current = setTimeout(() => {
      setActiveCategory(categoryId);
      hoverTimeoutRef.current = null;
    }, 400);
  };

  const handleCategoryMouseLeave = () => {
    // Cancel timer if cursor leaves before 1.5s
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
  };

  const handleCategoryClick = (categoryId: string) => {
    // Immediate switch on click and cancel any pending hover timer
    if (hoverTimeoutRef.current) {
      clearTimeout(hoverTimeoutRef.current);
      hoverTimeoutRef.current = null;
    }
    setActiveCategory(categoryId);
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (hoverTimeoutRef.current) {
        clearTimeout(hoverTimeoutRef.current);
      }
    };
  }, []);

  // Helper to translate category name dynamically or fallback gracefully
  const getCategoryName = (cat: CourseCategoryDto) => {
    if (cat.nameKey && t.has(cat.nameKey as never)) {
      return t(cat.nameKey as never);
    }
    return cat.fallbackName;
  };

  return (
    <div className={cn("grid grid-cols-12 gap-8 lg:gap-10", className)}>
      {/* Left Column: Courses Categories (5 cols on lg, 5 cols on xl) */}
      <div className="col-span-6 flex flex-col justify-between border-r border-neutral-200/80 pr-6 lg:pr-8 xl:col-span-5">
        <div>
          <h3 className="font-manrope pb-3 text-base font-bold text-neutral-900 lg:text-lg">
            {t("categoriesHeading")}
          </h3>

          {/* 2-Column Categories Grid */}
          <div className="grid grid-cols-2 gap-2.5">
            {data.categories.map((cat) => {
              const isActive = cat.id === activeCategory;
              return (
                <button
                  type="button"
                  key={cat.id}
                  onClick={() => handleCategoryClick(cat.id)}
                  onMouseEnter={() => handleCategoryMouseEnter(cat.id)}
                  onMouseLeave={handleCategoryMouseLeave}
                  onFocus={() => handleCategoryClick(cat.id)}
                  aria-pressed={isActive}
                  className={cn(
                    "group focus-visible:ring-brand-action flex w-full cursor-pointer items-center justify-between gap-2 rounded-[10px] p-2 text-left transition-all duration-200 focus-visible:ring-2 focus-visible:outline-none lg:p-2.5",
                    isActive
                      ? "bg-brand-action text-white shadow-sm"
                      : "hover:border-brand-action border border-neutral-200/80 bg-white text-neutral-800 hover:shadow-xs",
                  )}
                >
                  <div className="flex min-w-0 items-center gap-2 lg:gap-2.5">
                    <div
                      className={cn(
                        "flex size-9.5 shrink-0 items-center justify-center rounded-[8px] transition-colors lg:size-10",
                        isActive
                          ? "bg-white/20 text-white"
                          : "text-brand-primary border border-neutral-200/60 bg-[#FAF8F5] shadow-xs",
                      )}
                    >
                      <CategoryIcon icon={cat.icon} className="size-4.5" />
                    </div>
                    <div className="flex min-w-0 flex-col">
                      <span className="line-clamp-1 text-[13px] leading-tight font-bold lg:text-sm">
                        {getCategoryName(cat)}
                      </span>
                      <span
                        className={cn(
                          "mt-0.5 text-[11px] leading-tight font-medium lg:text-xs",
                          isActive ? "text-white/90" : "text-neutral-500",
                        )}
                      >
                        {t("courseCount", { count: cat.courseCount })}
                      </span>
                    </div>
                  </div>
                  <ChevronRight
                    className={cn(
                      "size-4 shrink-0 transition-transform duration-200",
                      isActive
                        ? "translate-x-0.5 text-white"
                        : "text-neutral-400 group-hover:translate-x-0.5",
                    )}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom Full-Width Action Button (Turns Orange on hover) */}
        <Link
          href="/courses"
          onClick={onItemClick}
          className="group hover:bg-brand-action focus-visible:ring-brand-action mt-5 flex w-full items-center justify-center gap-2.5 rounded-[10px] bg-neutral-900 py-3 text-sm font-semibold text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none lg:text-base"
        >
          <span>{t("allCoursesBtn")}</span>
          <ArrowRight
            className="size-4 transition-transform duration-200 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </Link>
      </div>

      {/* Right Column: Courses for selected category (6 cols on lg, 7 cols on xl) */}
      <div className="col-span-6 flex flex-col justify-between xl:col-span-7">
        <div>
          {/* Header Row: Courses title + See All button */}
          <div className="flex items-center justify-between pb-3">
            <h3 className="font-manrope text-base font-bold text-neutral-900 lg:text-lg">
              {t("coursesHeading")}
            </h3>
            <Link
              href={`/courses?category=${activeCategory}`}
              onClick={onItemClick}
              className="group hover:bg-brand-action focus-visible:ring-brand-action inline-flex items-center gap-2 rounded-full bg-neutral-900 px-4 py-1.5 text-xs font-semibold text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none sm:text-sm"
            >
              <span>{t("seeAll")}</span>
              <ArrowRight
                className="size-3.5 transition-transform duration-200 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </div>

          {/* Courses List: Fixed height matching exactly 3 cards, smooth sleek scroll when more */}
          <div className="flex h-[315px] [scrollbar-width:thin] [scrollbar-color:#d4d4d8_transparent] flex-col gap-2.5 overflow-y-auto pr-1.5 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-neutral-300 hover:[&::-webkit-scrollbar-thumb]:bg-neutral-400 [&::-webkit-scrollbar-track]:bg-transparent">
            {activeCourses.map((course) => (
              <Link
                key={course.id}
                href={course.href}
                onClick={onItemClick}
                className="group hover:border-brand-action/50 flex h-[98px] shrink-0 items-center gap-3.5 rounded-[12px] border border-neutral-200/80 bg-white p-2.5 transition-all duration-200 hover:shadow-xs lg:p-3"
              >
                <div className="relative h-18 w-26 shrink-0 overflow-hidden rounded-[8px] bg-neutral-200 shadow-xs lg:h-20 lg:w-28">
                  <Image
                    src={course.thumbnail}
                    alt={course.title}
                    fill
                    sizes="(max-width: 1280px) 104px, 112px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="flex min-w-0 flex-1 flex-col gap-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-brand-action rounded-full bg-[#fed7aa]/60 px-2 py-0.5 text-xs font-semibold">
                      {course.badgeLive ?? t("liveCourse")}
                    </span>
                    <span className="rounded-full bg-neutral-200/80 px-2 py-0.5 text-xs font-medium text-neutral-700">
                      {course.badgeType ?? t("online")}
                    </span>
                  </div>
                  <h4 className="font-manrope group-hover:text-brand-action line-clamp-1 text-sm font-bold text-neutral-900 transition-colors lg:text-[15px]">
                    {course.title}
                  </h4>
                  <div className="flex items-center gap-4 text-xs text-neutral-600">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="size-3.5 text-neutral-400" aria-hidden="true" />
                      {t("classStart", { date: course.startDate })}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Armchair className="size-3.5 text-neutral-400" aria-hidden="true" />
                      {t("seatsAvailable", { count: course.seatsAvailable })}
                    </span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Right: Free Courses button (Turns Orange on hover) */}
        <div className="flex justify-end pt-3">
          <Link
            href="/courses?type=free"
            onClick={onItemClick}
            className="group hover:bg-brand-action focus-visible:ring-brand-action inline-flex items-center gap-2 rounded-[8px] bg-neutral-900 px-5 py-2.5 text-xs font-semibold text-white transition-colors duration-200 focus-visible:ring-2 focus-visible:outline-none sm:text-sm"
          >
            <span>{t("freeCoursesBtn")}</span>
            <ArrowRight
              className="size-3.5 transition-transform duration-200 group-hover:translate-x-1"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </div>
  );
}
