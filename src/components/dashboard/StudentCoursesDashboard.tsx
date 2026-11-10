"use client";

import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  RotateCcw,
} from "lucide-react";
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

interface StudentCoursesDashboardProps {
  isBangla?: boolean;
}

export function StudentCoursesDashboard({ isBangla = false }: StudentCoursesDashboardProps) {
  const [courses, setCourses] = useState<EnrolledCourseItem[]>(DEFAULT_ENROLLED_COURSES);
  const [activeFilter, setActiveFilter] = useState<string>("all");

  const isEmpty = courses.length === 0;

  // Compute metrics based on active enrolled courses
  const metrics = [
    {
      id: "enrolled",
      label: "Enrolled courses",
      labelBn: "এনরোল করা কোর্স",
      value: courses.length,
      icon: BookOpen,
      iconBg: "bg-orange-50 text-[#FD640F] border border-orange-100/60",
    },
    {
      id: "in-progress",
      label: "In progress",
      labelBn: "চলমান কোর্স",
      value: courses.filter((c) => c.progressPercent < 100).length,
      icon: Clock,
      iconBg: "bg-blue-50 text-blue-600 border border-blue-100/60",
    },
    {
      id: "completed",
      label: "Completed",
      labelBn: "সম্পূর্ণ কোর্স",
      value: courses.filter((c) => c.progressPercent === 100).length,
      icon: CheckCircle2,
      iconBg: "bg-emerald-50 text-emerald-600 border border-emerald-100/60",
    },
    {
      id: "upcoming",
      label: "Upcoming live",
      labelBn: "আসন্ন লাইভ ক্লাস",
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
    { id: "all", label: `All Courses (${counts.all})`, labelBn: `সকল কোর্স (${counts.all})` },
    { id: "live", label: `Live Online (${counts.live})`, labelBn: `লাইভ অনলাইন (${counts.live})` },
    { id: "offline", label: `Offline (${counts.offline})`, labelBn: `অফলাইন (${counts.offline})` },
    { id: "recorded", label: `Recorded (${counts.recorded})`, labelBn: `রেকর্ডেড (${counts.recorded})` },
    { id: "free", label: `Free (${counts.free})`, labelBn: `ফ্রি (${counts.free})` },
  ];

  // Filter courses based on active tab
  const filteredCourses = courses.filter((course) => {
    if (activeFilter === "all") return true;
    return course.type === activeFilter;
  });

  return (
    <div className="flex w-full flex-col gap-8">
      {/* 1. Top Metrics 4-Card Summary Strip */}
      <div className="grid grid-cols-2 gap-3.5 sm:gap-4 lg:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;
          return (
            <div
              key={metric.id}
              className="flex items-center gap-3.5 rounded-[16px] border border-neutral-200/80 bg-white p-4 shadow-xs sm:p-5"
            >
              <div
                className={cn(
                  "flex size-11 shrink-0 items-center justify-center rounded-[12px] sm:size-12",
                  metric.iconBg,
                )}
              >
                <Icon className="size-5 sm:size-6" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans truncate text-xs font-medium text-neutral-500">
                  {isBangla ? metric.labelBn : metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-xl font-bold text-neutral-900 sm:text-2xl">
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
              {isBangla ? "আমার রেজিস্ট্রিকৃত কোর্সসমূহ" : "My enrolled courses"}
            </h1>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
              {isBangla
                ? "যেখান থেকে শেষ করেছিলেন সেখান থেকে শুরু করুন এবং পরবর্তী লক্ষ্য অর্জন করুন।"
                : "Continue where you left off and reach your next milestone."}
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
            <span>{isEmpty ? "Load Demo Courses" : "Test Empty State (0 Courses)"}</span>
          </button>
        </div>

        {/* Filter Pills Row */}
        {!isEmpty && (
          <div className="flex flex-wrap items-center gap-2">
            {filters.map((filter) => {
              const isActive = activeFilter === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  className={cn(
                    "cursor-pointer rounded-[8px] px-3.5 py-1.5 text-xs font-semibold transition-all",
                    isActive
                      ? "bg-[#121212] text-white shadow-xs"
                      : "border border-neutral-200/90 bg-white text-neutral-600 hover:border-neutral-300 hover:text-neutral-900",
                  )}
                >
                  {isBangla ? filter.labelBn : filter.label}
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
                ctaText={isBangla ? "শেখা চালিয়ে যান" : "Continue learning"}
                href={`/courses/${course.slug}`}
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
              {isBangla ? "কোনো কোর্স পাওয়া যায়নি" : "No Courses Enrolled Yet"}
            </h3>
            <p className="font-plus-jakarta-sans mt-1.5 mb-5 max-w-md text-xs text-neutral-500 sm:text-sm">
              {isBangla
                ? "আপনার এই সেকশনে এখনো কোনো কোর্স নেই। নিচে ফ্রি কোর্সসমূহ এক্সপ্লোর করুন অথবা সম্পূর্ণ কোর্স ক্যাটালগ দেখুন।"
                : "You have not enrolled in any courses in this category yet. Explore our free courses below or browse our catalog to get started."}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              {isEmpty && (
                <button
                  type="button"
                  onClick={() => setCourses(DEFAULT_ENROLLED_COURSES)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] bg-[#121212] px-5 py-2.5 text-xs font-semibold text-white transition-all hover:bg-[#FD640F] sm:text-sm"
                >
                  <span>{isBangla ? "ডেমো কোর্স লোড করুন" : "Load Demo Courses"}</span>
                  <RotateCcw className="size-3.5" />
                </button>
              )}
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-[8px] border border-neutral-300 bg-white px-5 py-2.5 text-xs font-semibold text-neutral-800 transition-all hover:border-neutral-400 hover:bg-neutral-50 sm:text-sm"
              >
                <span>{isBangla ? "সকল কোর্স দেখুন" : "Explore All Courses"}</span>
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
          title={isBangla ? "ফ্রি কোর্সসমূহ এক্সপ্লোর করুন" : "Explore Free Courses"}
          subtitle={
            isBangla
              ? "কোনো খরচ ছাড়াই নতুন স্কিল শিখুন"
              : "Build a new skill with no commitment"
          }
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
