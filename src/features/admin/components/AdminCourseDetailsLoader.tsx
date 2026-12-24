"use client";

import { useSearchParams } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import type { CourseDetailsDto } from "@/features/courses/types";
import type {
  InstructorCourseModulesPageDataDto,
  InstructorModuleItemType,
} from "@/features/instructor/types";

import {
  courseApiErrorMessage,
  getAdminCourseClasses,
  getAdminCourseDetails,
  listAdminCourseStudents,
  type AdminCourseClassesResponse,
  type AdminCourseDetailsResponse,
  type AdminCourseStudentStatus,
} from "../api/adminCoursesApi";
import type { AdminEnrolledStudentDto } from "../types";
import {
  AdminCourseDetailsView,
  type AdminCourseDetailsTab,
} from "./AdminCourseDetailsView";

function parseCourseDetailsTab(value: string | null): AdminCourseDetailsTab {
  if (value === "students" || value === "classes") return value;
  return "details";
}

function plainText(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function pickLocale(locale: string, en: string, bn?: string) {
  return locale === "bn" && bn?.trim() ? bn : en;
}

function lines(value: string) {
  return plainText(value)
    .split(/\n+/)
    .map((line) => line.trim())
    .filter(Boolean);
}

function courseBadges(courseType: string, locale: string) {
  const bn = locale === "bn";
  if (courseType === "offline") {
    return {
      badgeLive: bn ? "অফলাইন কোর্স" : "Offline Course",
      badgeType: bn ? "অফলাইন" : "Offline",
    };
  }
  if (courseType === "recorded") {
    return {
      badgeLive: bn ? "রেকর্ড করা কোর্স" : "Recorded Course",
      badgeType: bn ? "রেকর্ডেড" : "Recorded",
    };
  }
  if (courseType === "free") {
    return {
      badgeLive: bn ? "ফ্রি কোর্স" : "Free Course",
      badgeType: bn ? "ফ্রি" : "Free",
    };
  }
  return {
    badgeLive: bn ? "লাইভ কোর্স" : "Live Course",
    badgeType: bn ? "অনলাইন" : "Online",
  };
}

function formatDate(value: string, locale: string) {
  if (!value) return "";
  const date = new Date(`${value}T00:00:00.000Z`);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString(locale === "bn" ? "bn-BD" : "en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
}

function toDetails(
  course: AdminCourseDetailsResponse,
  locale: string,
): CourseDetailsDto {
  const price = Number(course.price) || 0;
  const originalPrice = Number(course.originalPrice) || undefined;
  return {
    id: course.id,
    categoryId: course.categoryId,
    title: pickLocale(locale, course.title, course.titleBn),
    description: plainText(
      pickLocale(locale, course.shortDescription, course.shortDescriptionBn),
    ),
    thumbnail: course.bannerUrl,
    cardBanner: course.bannerUrl,
    ...courseBadges(course.courseType, locale),
    batchName:
      pickLocale(locale, course.batchName, course.batchNameBn).trim() || undefined,
    startDate: formatDate(course.batchStartDate, locale),
    seatsAvailable: course.availableSeats,
    totalSeats: course.totalSeats,
    price,
    originalPrice:
      originalPrice && originalPrice > price ? originalPrice : undefined,
    liveClassesCount: course.liveClasses,
    modulesCount: String(course.modulesCount),
    projectsCount: course.project,
    scheduleTime: course.classTime,
    videoPreviewUrl: course.introVideoUrl || undefined,
    aboutParagraphs: lines(
      pickLocale(locale, course.aboutCourse, course.aboutCourseBn),
    ),
    learningOutcomes:
      locale === "bn" && course.learningOutcomesBn?.length
        ? course.learningOutcomesBn
        : (course.learningOutcomes ?? []),
    stickyChecklist: lines(
      pickLocale(locale, course.whatYouGet, course.whatYouGetBn),
    ),
    tools: course.tools.map((tool) => ({ name: tool.name, logo: tool.logoUrl })),
    instructor: course.instructor.name
      ? {
          name: course.instructor.name,
          role: pickLocale(
            locale,
            course.instructor.profession,
            course.instructor.professionBn,
          ),
          bio: pickLocale(
            locale,
            course.instructor.profession,
            course.instructor.professionBn,
          ),
          avatar: course.instructor.imageUrl,
        }
      : undefined,
    certificateImage: course.certificateUrl || undefined,
    reviews: course.reviews.map((review, index) => ({
      id: `${course.id}-review-${index + 1}`,
      author: review.reviewerName,
      role: "",
      rating: review.rating,
      content: pickLocale(locale, review.text, review.textBn),
    })),
    href: `/admin/dashboard/courses/${course.slug}`,
    variant:
      course.courseType === "recorded"
        ? "recorded"
        : course.courseType === "free"
          ? "free"
          : "live",
  };
}

function toClasses(
  course: AdminCourseClassesResponse,
): InstructorCourseModulesPageDataDto {
  const modules = course.modules.map((mod, moduleIndex) => {
    const items = mod.items.map((item, itemIndex) => {
      const type: InstructorModuleItemType =
        item.type === "resource"
          ? "resources"
          : item.type === "assignment"
            ? "assignment"
            : item.type === "quiz"
              ? "quiz"
              : "live_class";
      return {
        id: `${course.slug}-${moduleIndex + 1}-${itemIndex + 1}`,
        title: item.name,
        titleBn: item.nameBn,
        type,
        badgeLabel:
          type === "resources"
            ? "Resources"
            : type === "assignment"
              ? "Assignment"
              : type === "quiz"
                ? "Quiz"
                : "Live Class",
        dateText: item.date,
        actionType: "upload" as const,
      };
    });
    return {
      id: `${course.slug}-module-${moduleIndex + 1}`,
      number: String(moduleIndex + 1).padStart(2, "0"),
      title: mod.name,
      titleBn: mod.nameBn,
      classesCount: items.filter((item) => item.type === "live_class").length,
      projectsCount: items.filter((item) => item.type === "assignment").length,
      resourcesCount: items.filter((item) => item.type === "resources").length,
      quizCount: items.filter((item) => item.type === "quiz").length,
      items,
    };
  });

  return {
    courseSlug: course.slug,
    courseTitle: course.title,
    courseTitleBn: course.titleBn,
    modulesCount: modules.length,
    classesCount: modules.reduce((sum, mod) => sum + mod.classesCount, 0),
    projectsCount: modules.reduce((sum, mod) => sum + mod.projectsCount, 0),
    resourcesCount: modules.reduce((sum, mod) => sum + mod.resourcesCount, 0),
    modules,
  };
}

const STUDENT_PAGE_SIZE = 7;

export function AdminCourseDetailsLoader({ slug }: { slug: string }) {
  const t = useTranslations("adminCourseDetails");
  const locale = useLocale();
  const searchParams = useSearchParams();
  const activeTab = parseCourseDetailsTab(searchParams.get("tab"));

  const [course, setCourse] = useState<AdminCourseDetailsResponse | null>(null);
  const [classes, setClasses] = useState<AdminCourseClassesResponse | null>(null);
  const [students, setStudents] = useState<AdminEnrolledStudentDto[]>([]);
  const [studentTotal, setStudentTotal] = useState(0);
  const [studentSearch, setStudentSearch] = useState("");
  const [appliedStudentSearch, setAppliedStudentSearch] = useState("");
  const [studentStatus, setStudentStatus] =
    useState<AdminCourseStudentStatus>("all");
  const [studentPage, setStudentPage] = useState(1);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const query = studentSearch.trim();
    const timer = window.setTimeout(
      () => {
        setAppliedStudentSearch(query);
        setStudentPage(1);
      },
      query ? 300 : 0,
    );
    return () => window.clearTimeout(timer);
  }, [studentSearch]);

  useEffect(() => {
    let mounted = true;
    setIsLoading(true);
    setLoadError(null);

    const request =
      activeTab === "classes"
        ? getAdminCourseClasses(slug).then((data) => {
            if (mounted) setClasses(data);
          })
        : activeTab === "students"
          ? listAdminCourseStudents(slug, {
              search: appliedStudentSearch,
              status: studentStatus,
              page: studentPage,
              limit: STUDENT_PAGE_SIZE,
            }).then((data) => {
              if (!mounted) return;
              setStudents(data.students);
              setStudentTotal(data.total);
            })
          : getAdminCourseDetails(slug).then((data) => {
              if (mounted) setCourse(data);
            });

    request
      .catch((error: unknown) => {
        if (mounted) setLoadError(courseApiErrorMessage(error, t("loadError")));
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [
    activeTab,
    appliedStudentSearch,
    slug,
    studentPage,
    studentStatus,
    t,
  ]);

  if (loadError) {
    return <p className="font-plus-jakarta-sans text-sm text-[#DC2626]">{loadError}</p>;
  }

  const tabReady =
    activeTab === "classes"
      ? Boolean(classes)
      : activeTab === "students"
        ? true
        : Boolean(course);

  if (isLoading && !tabReady) {
    return (
      <div className="flex flex-col gap-4" aria-busy="true" aria-live="polite" aria-label={t("loadingText")}>
        <div className="h-8 w-56 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
        <div className="h-64 animate-pulse rounded-[16px] bg-[#EEF0F3]" />
        <div className="h-40 animate-pulse rounded-[16px] bg-[#EEF0F3]" />
      </div>
    );
  }

  return (
    <AdminCourseDetailsView
      course={course ? toDetails(course, locale) : null}
      classes={classes ? toClasses(classes) : null}
      students={students}
      studentTotal={studentTotal}
      studentPage={studentPage}
      studentSearch={studentSearch}
      studentStatus={studentStatus}
      isLoading={isLoading}
      onStudentSearchChange={setStudentSearch}
      onStudentStatusChange={(status) => {
        setStudentStatus(status);
        setStudentPage(1);
      }}
      onStudentPageChange={setStudentPage}
    />
  );
}
