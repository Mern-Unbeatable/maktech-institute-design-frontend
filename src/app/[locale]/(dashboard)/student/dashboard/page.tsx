import {
  ArrowRight,
  BookOpen,
  Calendar,
  CheckCircle2,
  Clock,
  Layers,
} from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import { setRequestLocale } from "next-intl/server";

import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface DashboardPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: DashboardPageProps): Promise<Metadata> {
  const { locale } = await params;
  return buildMetadata({
    title: locale === "bn" ? "শিক্ষার্থী ড্যাশবোর্ড — ম্যাকটেক" : "Student Dashboard — MakTech Institute",
    description: "Access your enrolled courses, schedule, assignments and learning progress.",
    pathname: "/student/dashboard",
    locale,
  });
}

// Student Dashboard metrics matching screenshot
const METRICS = [
  {
    id: "enrolled",
    label: "Enrolled courses",
    value: "4",
    icon: BookOpen,
    iconBg: "bg-orange-50 text-[#FD640F]",
  },
  {
    id: "in-progress",
    label: "In progress",
    value: "3",
    icon: Clock,
    iconBg: "bg-blue-50 text-blue-600",
  },
  {
    id: "completed",
    label: "Completed",
    value: "1",
    icon: CheckCircle2,
    iconBg: "bg-emerald-50 text-emerald-600",
  },
  {
    id: "upcoming",
    label: "Upcoming live",
    value: "2",
    icon: Calendar,
    iconBg: "bg-purple-50 text-purple-600",
  },
];

const ENROLLED_COURSES = [
  {
    id: "course-1",
    title: "Complete Digital Marketing Masterclass",
    description: "Learn SEO, social media marketing, content strategy, and paid advertising.",
    image: "/courses/course-digital-marketing.jpg",
    tags: [
      { text: "Live Course", bg: "bg-orange-100/80 text-[#FD640F]" },
      { text: "Online", bg: "bg-neutral-100 text-neutral-600" },
    ],
    lessons: "12 of 28 lessons",
    progress: "55%",
    progressPercent: 55,
  },
  {
    id: "course-2",
    title: "Turn Social Media into a Growth Engine.",
    description: "Create engaging content and run effective Facebook and Instagram ad campaigns.",
    image: "/courses/course-social-media.jpg",
    tags: [{ text: "Recorded Courses", bg: "bg-orange-100/80 text-[#FD640F]" }],
    lessons: "12 of 28 lessons",
    progress: "55%",
    progressPercent: 55,
  },
  {
    id: "course-3",
    title: "SEO & Google Ads: From Beginner to Pro",
    description: "Boost search rankings and drive targeted traffic with SEO and Google Ads.",
    image: "/courses/course-seo-ads.jpg",
    tags: [{ text: "Free Courses", bg: "bg-orange-100/80 text-[#FD640F]" }],
    lessons: "12 of 28 lessons",
    progress: "55%",
    progressPercent: 55,
  },
  {
    id: "course-4",
    title: "SEO & Google Ads: From Beginner to Pro",
    description: "Boost search rankings and drive targeted traffic with SEO and Google Ads.",
    image: "/courses/course-web-dev.jpg",
    tags: [
      { text: "Live Course", bg: "bg-orange-100/80 text-[#FD640F]" },
      { text: "Offline", bg: "bg-neutral-100 text-neutral-600" },
    ],
    lessons: "12 of 28 lessons",
    progress: "55%",
    progressPercent: 55,
  },
];

const FREE_CATEGORIES = [
  { name: "Digital Marketing", count: "3 Courses", active: true },
  { name: "Web Development", count: "3 Courses", active: false },
  { name: "Networking & IT Support", count: "2 Courses", active: false },
  { name: "AI & Data Science", count: "2 Courses", active: false },
  { name: "Mobile App Development", count: "2 Courses", active: false },
  { name: "AI & Automation", count: "3 Courses", active: false },
  { name: "Graphic Design", count: "3 Courses", active: false },
];

export default async function StudentDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const account = DEMO_ACCOUNTS.student;
  const isBangla = locale === "bn";

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 font-plus-jakarta-sans">
          <Link
            href="/student/dashboard"
            className="hover:text-neutral-900 transition-colors flex items-center gap-1"
          >
            <span>{isBangla ? "শিক্ষার্থী" : "Student"}</span>
          </Link>
          <span>/</span>
          <span className="text-neutral-900 font-bold capitalize">
            {isBangla ? "আমার কোর্সসমূহ" : "My Courses"}
          </span>
        </div>

        <Link
          href="/courses"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-brand-action transition-colors"
        >
          <span>{isBangla ? "সব কোর্স ব্রাউজ করুন" : "Explore All Courses"}</span>
          <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {/* Main Student Header Card (Matching subpage layout) */}
      <div className="rounded-[20px] border border-neutral-200/80 bg-white p-6 sm:p-8 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-brand-action/10 text-brand-action">
              <Layers className="size-6" />
            </div>
            <div>
              <h1 className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
                {isBangla ? "আমার নথিভুক্ত কোর্সসমূহ" : "My Enrolled Courses"}
              </h1>
              <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-1">
                {isBangla
                  ? "যেখান থেকে শেষ করেছিলেন সেখান থেকে শুরু করুন এবং পরবর্তী লক্ষ্য অর্জন করুন।"
                  : "Continue where you left off and reach your next milestone."}
              </p>
            </div>
          </div>

          <div className="rounded-[10px] bg-[#FAF8F5] px-3.5 py-2 border border-neutral-200/80 text-xs font-medium text-neutral-700 shrink-0">
            <span className="text-neutral-400 block text-[10px] uppercase font-bold">
              {isBangla ? "শিক্ষার্থী:" : "Student:"}
            </span>
            <span className="font-bold text-neutral-900">{account.name}</span>
          </div>
        </div>

        {/* Integrated Metrics Row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 pt-5 border-t border-neutral-100">
          {METRICS.map((metric) => {
            const Icon = metric.icon;
            return (
              <div
                key={metric.id}
                className="flex items-center gap-3.5 rounded-[14px] border border-neutral-200/80 bg-[#FAF8F5] p-3.5 transition-all hover:bg-white hover:shadow-xs"
              >
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-[10px] ${metric.iconBg}`}
                >
                  <Icon className="size-5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-plus-jakarta-sans text-xs text-neutral-500 font-medium truncate">
                    {metric.label}
                  </span>
                  <span className="font-manrope text-2xl font-extrabold text-neutral-900 leading-tight">
                    {metric.value}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 2. My Enrolled Courses Section */}
      <div className="flex flex-col gap-4">
        {/* Filter Pills and Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h2 className="font-manrope text-lg font-bold text-neutral-900">
            {isBangla ? "চলমান ব্যাচ ও কোর্সসমূহ" : "Active Learning Modules"}
          </h2>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              className="rounded-[8px] bg-neutral-900 px-3.5 py-1.5 text-xs font-semibold text-white shadow-xs"
            >
              {isBangla ? "সব কোর্স (৪)" : "All Courses (4)"}
            </button>
            {["Live Online", "Offline", "Recorded", "Free"].map((filter) => (
              <button
                key={filter}
                type="button"
                className="rounded-[8px] border border-neutral-200/90 bg-white px-3.5 py-1.5 text-xs font-medium text-neutral-600 hover:border-neutral-300 hover:text-neutral-900 transition-colors"
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        {/* Course Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 mt-1">
          {ENROLLED_COURSES.map((course) => (
            <div
              key={course.id}
              className="group flex flex-col justify-between rounded-[20px] border border-neutral-200/80 bg-white p-4 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] transition-all hover:shadow-md"
            >
              {/* Media Aspect */}
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-neutral-100">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
              </div>

              {/* Course Meta */}
              <div className="mt-4 flex flex-col gap-2">
                {/* Tags */}
                <div className="flex items-center gap-2">
                  {course.tags.map((t) => (
                    <span
                      key={t.text}
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${t.bg}`}
                    >
                      {t.text}
                    </span>
                  ))}
                </div>

                <h3 className="font-manrope text-base font-bold text-neutral-900 line-clamp-1 group-hover:text-brand-action transition-colors">
                  {course.title}
                </h3>
                <p className="font-plus-jakarta-sans text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>

                {/* Progress Bar */}
                <div className="mt-3 flex flex-col gap-1.5">
                  <div className="flex items-center justify-between text-[11px] font-medium text-neutral-500">
                    <span>{course.lessons}</span>
                    <span className="font-bold text-neutral-800">{course.progress}</span>
                  </div>
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                    <div
                      className="h-full rounded-full bg-brand-action transition-all duration-300"
                      style={{ width: `${course.progressPercent}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* Action Button */}
              <div className="mt-4 pt-3 border-t border-neutral-100">
                <Link
                  href="/courses"
                  className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-neutral-900 py-2.5 text-xs font-bold text-white transition-all hover:bg-brand-action"
                >
                  <span>Continue learning</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Explore Free Courses Section */}
      <div className="flex flex-col gap-4 pt-4 border-t border-neutral-200/80">
        <div className="flex flex-col gap-1">
          <h2 className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
            Explore Free Courses
          </h2>
          <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500">
            Build a new skill with no commitment.
          </p>
        </div>

        {/* Free Category Pills */}
        <div className="flex flex-wrap items-center gap-2">
          {FREE_CATEGORIES.map((cat) => (
            <button
              key={cat.name}
              type="button"
              className={`rounded-[10px] px-3.5 py-2 text-xs font-semibold transition-all ${
                cat.active
                  ? "bg-brand-action text-white shadow-hero-cta"
                  : "border border-neutral-200/90 bg-white text-neutral-700 hover:border-neutral-300"
              }`}
            >
              <span>{cat.name}</span>
              <span className={`ml-1.5 text-[11px] opacity-80`}>{cat.count}</span>
            </button>
          ))}
        </div>

        {/* Free Courses Sample Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 sm:gap-6 mt-1">
          {ENROLLED_COURSES.slice(0, 3).map((course) => (
            <div
              key={`free-${course.id}`}
              className="group flex flex-col justify-between rounded-[20px] border border-neutral-200/80 bg-white p-4 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] transition-all hover:shadow-md"
            >
              <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[14px] bg-neutral-100">
                <Image
                  src={course.image}
                  alt={course.title}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                />
              </div>

              <div className="mt-4 flex flex-col gap-2">
                <span className="rounded-full bg-orange-100/80 px-2.5 py-0.5 text-[11px] font-semibold text-[#FD640F] w-fit">
                  Free Course
                </span>
                <h3 className="font-manrope text-base font-bold text-neutral-900 line-clamp-1 group-hover:text-brand-action transition-colors">
                  {course.title}
                </h3>
                <p className="font-plus-jakarta-sans text-xs text-neutral-500 line-clamp-2 leading-relaxed">
                  {course.description}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-neutral-100">
                <Link
                  href="/courses"
                  className="flex w-full items-center justify-center gap-2 rounded-[10px] bg-neutral-900 py-2.5 text-xs font-bold text-white transition-all hover:bg-brand-action"
                >
                  <span>Enroll Now</span>
                  <ArrowRight className="size-3.5" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
