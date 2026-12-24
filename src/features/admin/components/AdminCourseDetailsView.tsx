"use client";

import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";

import {
  CourseCertificateSection,
  CourseDetailsHero,
  CourseInstructorCard,
  CourseReviewsSection,
  CourseStickyCard,
  CourseToolsSection,
} from "@/features/courses";
import type { CourseDetailsDto } from "@/features/courses/types";
import { InstructorCourseModulesView } from "@/features/instructor";
import type { InstructorCourseModulesPageDataDto } from "@/features/instructor/types";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { AdminEnrolledStudentDto } from "../types";
import {
  AdminCourseEnrolledStudentsTab,
  type StatusFilter,
} from "./AdminCourseEnrolledStudentsTab";

export type AdminCourseDetailsTab = "details" | "students" | "classes";

export interface AdminCourseDetailsViewProps {
  course: CourseDetailsDto | null;
  classes: InstructorCourseModulesPageDataDto | null;
  students: AdminEnrolledStudentDto[];
  studentTotal: number;
  studentPage: number;
  studentSearch: string;
  studentStatus: StatusFilter;
  isLoading?: boolean;
  onStudentSearchChange: (value: string) => void;
  onStudentStatusChange: (value: StatusFilter) => void;
  onStudentPageChange: (page: number) => void;
  className?: string;
}

function parseCourseDetailsTab(value: string | null): AdminCourseDetailsTab {
  if (value === "students" || value === "classes") return value;
  return "details";
}

/**
 * Admin course details — same public section components, dashboard Figma composition:
 * Continuous 2-col from xl: (hero + About + Certificate) | (video + What You'll Get +
 * Tools + Instructor + Reviews). Stacked like mobile below xl.
 * Modules curriculum block is omitted on Details (belongs on Classes tab).
 * Active tab is synced to `?tab=` so it survives reload.
 */
export function AdminCourseDetailsView({
  course,
  classes,
  students,
  studentTotal,
  studentPage,
  studentSearch,
  studentStatus,
  isLoading = false,
  onStudentSearchChange,
  onStudentStatusChange,
  onStudentPageChange,
  className,
}: AdminCourseDetailsViewProps) {
  const t = useTranslations("adminCourseDetails");
  const tCourse = useTranslations("courseDetails");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const activeTab = parseCourseDetailsTab(searchParams.get("tab"));

  const setActiveTab = (tab: AdminCourseDetailsTab) => {
    const params = new URLSearchParams(searchParams.toString());
    if (tab === "details") {
      params.delete("tab");
    } else {
      params.set("tab", tab);
    }
    const query = params.toString();
    router.replace(query ? `${pathname}?${query}` : pathname, { scroll: false });
  };

  const tabs: Array<{ id: AdminCourseDetailsTab; label: string }> = [
    { id: "details", label: t("tabs.details") },
    { id: "students", label: t("tabs.students") },
    { id: "classes", label: t("tabs.classes") },
  ];

  const outcomes = course?.learningOutcomes ?? [];

  const aboutSection = (
    <article className="prose prose-neutral min-w-0 max-w-none">
      <h2 className="font-manrope text-2xl font-bold text-neutral-900 not-prose sm:text-3xl">
        {tCourse("aboutHeading")}
      </h2>

      <div className="mt-4 flex flex-col gap-4 text-sm leading-relaxed text-neutral-700 sm:text-base">
        {course?.aboutParagraphs?.map((p, idx) => (
          <p key={idx}>{p}</p>
        ))}
      </div>

      {outcomes.length > 0 ? (
        <div className="mt-6">
          <h3 className="font-manrope text-base font-bold text-neutral-900 not-prose sm:text-lg">
            {tCourse("whatYoullLearn")}
          </h3>
          <ol className="mt-3 list-none grid grid-cols-1 gap-2 pl-0 text-sm text-neutral-700">
            {outcomes.map((outcome, idx) => (
              <li key={idx} className="flex items-start gap-2.5">
                <span className="shrink-0 font-semibold text-neutral-900">{idx + 1}.</span>
                <span>{outcome}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {course?.afterCompletionText ? (
        <div className="mt-8">
          <h3 className="font-manrope text-base font-bold text-neutral-900 not-prose sm:text-lg">
            {tCourse("whatYoullGetAfter")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700 sm:text-base">
            {course?.afterCompletionText}
          </p>
        </div>
      ) : null}

      {course?.experienceRequirements ? (
        <div className="mt-6">
          <h3 className="font-manrope text-base font-bold text-neutral-900 not-prose sm:text-lg">
            {tCourse("canYouJoin")}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-neutral-700 sm:text-base">
            {course?.experienceRequirements}
          </p>
        </div>
      ) : null}

      {course?.closingNote ? (
        <p className="mt-6 text-sm font-semibold text-neutral-900 sm:text-base">
          {course?.closingNote}
        </p>
      ) : null}
    </article>
  );

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {activeTab === "students"
            ? t("studentsHeading")
            : activeTab === "classes"
              ? t("classesHeading")
              : t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {activeTab === "students"
            ? t("studentsSubtitle")
            : activeTab === "classes"
              ? t("classesSubtitle")
              : t("subtitle")}
        </p>
      </div>

      <div className="max-w-full overflow-x-auto [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
        <div
          role="tablist"
          aria-label={t("tabsAria")}
          className="inline-flex w-max min-w-0 flex-nowrap items-center gap-2 rounded-full bg-[#E6E6E6] p-0.5 sm:gap-4"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "font-plus-jakarta-sans shrink-0 cursor-pointer rounded-full px-5 py-1.5 text-sm font-medium whitespace-nowrap transition-colors sm:px-6",
                  isActive
                    ? "bg-[#FD640F] text-white"
                    : "bg-transparent text-[#282828] hover:bg-white/50",
                )}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {activeTab === "details" ? (
        course ? (
          // One continuous 2-col stack on xl+ so About height does not leave a dead gap
          // beside What You'll Get (Certificate continues left; Tools/Instructor/Reviews fill right).
          <CourseDetailsHero
            course={course}
            showEnrollmentActions={false}
            hideModulesHighlight
            hideMarketingMeta
            batchLabel={course.batchName}
            columnsFrom="xl"
            className="py-0 sm:py-2 lg:py-4"
            leftFooter={
              <div className="flex flex-col gap-8 sm:gap-10">
                {aboutSection}
                {course.certificateImage ? (
                  <CourseCertificateSection certificateImage={course.certificateImage} />
                ) : null}
              </div>
            }
            rightFooter={
              <div className="flex flex-col gap-8 sm:gap-10">
                <CourseStickyCard
                  course={course}
                  showEnrollmentActions={false}
                  hideMarketingMeta
                />
                <CourseToolsSection tools={course.tools ?? []} />
                {course.instructor?.name ? (
                  <CourseInstructorCard instructor={course.instructor} />
                ) : null}
                {course.reviews?.length ? (
                  <CourseReviewsSection reviews={course.reviews} />
                ) : null}
              </div>
            }
          />
        ) : null
      ) : activeTab === "students" ? (
        <AdminCourseEnrolledStudentsTab
          students={students}
          totalCount={studentTotal}
          page={studentPage}
          searchQuery={studentSearch}
          statusFilter={studentStatus}
          onSearchChange={onStudentSearchChange}
          onStatusChange={onStudentStatusChange}
          onPageChange={onStudentPageChange}
        />
      ) : classes ? (
        <div className="flex flex-col gap-4">
          <div className="flex justify-end">
            <Link
              href={`/admin/dashboard/courses/${classes.courseSlug}/curriculum`}
              className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FD640F] px-4 py-2 text-sm font-medium text-white transition-opacity hover:opacity-95"
            >
              {t("editCurriculum")}
            </Link>
          </div>
          <InstructorCourseModulesView
            variant="admin"
            initialData={classes}
            className="gap-5 sm:gap-6"
          />
        </div>
      ) : isLoading ? null : null}
    </div>
  );
}
