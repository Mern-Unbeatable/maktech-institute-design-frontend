"use client";

import {
  BookOpen,
  CalendarDays,
  CheckCircle2,
  Eye,
  Mail,
  Phone,
  Plus,
  Users,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import Image from "next/image";
import { useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { AdminAssignCourseModal } from "./AdminAssignCourseModal";
import type {
  AdminAssignableCourseDto,
  AdminInstructorAssignedCourseDto,
  AdminInstructorDetailsDto,
} from "../types";

export interface AdminInstructorDetailsViewProps {
  data: AdminInstructorDetailsDto;
  className?: string;
}

const ITEMS_PER_PAGE = 6;
const TABLE_TOP_ID = "admin-instructor-courses-table-top";

function formatNumber(value: number | string, isBangla: boolean): string {
  if (!isBangla) {
    return typeof value === "number" ? value.toLocaleString("en-US") : value;
  }
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  const raw =
    typeof value === "number" ? value.toLocaleString("en-US") : String(value);
  return raw.replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
}

/**
 * Admin Instructor Details — profile, KPI strip, assigned courses table + common Pagination.
 * LAYOUT: Header → profile → 4 KPI cards → Assigned Courses table → footer Pagination (6/page).
 */
export function AdminInstructorDetailsView({
  data,
  className,
}: AdminInstructorDetailsViewProps) {
  const t = useTranslations("adminInstructors.details");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const [currentPage, setCurrentPage] = useState(1);
  const [isAssignOpen, setIsAssignOpen] = useState(false);
  const [courses, setCourses] = useState<AdminInstructorAssignedCourseDto[]>(
    data.courses,
  );

  const name = isBangla && data.nameBn ? data.nameBn : data.name;
  const title = isBangla && data.titleBn ? data.titleBn : data.title;
  const joined =
    isBangla && data.joinedLabelBn ? data.joinedLabelBn : data.joinedLabel;

  const totalCount = courses.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedCourses = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return courses.slice(start, start + ITEMS_PER_PAGE);
  }, [courses, safePage]);

  const handleAssignCourse = (course: AdminAssignableCourseDto) => {
    const alreadyAssigned = courses.some((item) => item.id === course.id);
    if (alreadyAssigned) return;

    const nextCourse: AdminInstructorAssignedCourseDto = {
      id: course.id,
      name: course.name,
      nameBn: course.nameBn,
      category: course.name,
      categoryBn: course.nameBn,
      totalClasses: course.totalClasses,
      completedClasses: 0,
      progressPercent: 0,
      students: course.enrolledCount,
      status: "inProgress",
      href: `/admin/dashboard/courses/${course.id}`,
    };

    setCourses((prev) => [nextCourse, ...prev]);
    setCurrentPage(1);
  };

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const kpiCards = [
    {
      id: "assigned",
      label: t("stats.assignedCourses"),
      value: formatNumber(data.stats.assignedCourses, isBangla),
      iconBg: "bg-[#E2DFFF]",
      iconColor: "text-[#3525CD]",
      Icon: BookOpen,
    },
    {
      id: "students",
      label: t("stats.totalStudents"),
      value: formatNumber(data.stats.totalStudents, isBangla),
      iconBg: "bg-[#C9E6FF]",
      iconColor: "text-[#006591]",
      Icon: Users,
    },
    {
      id: "classes",
      label: t("stats.totalClasses"),
      value: formatNumber(data.stats.totalClasses, isBangla),
      iconBg: "bg-[#E5EEFF]",
      iconColor: "text-[#0B1C30]",
      Icon: CalendarDays,
    },
    {
      id: "completed",
      label: t("stats.completedClasses"),
      value: formatNumber(data.stats.completedClasses, isBangla),
      percent: formatNumber(data.stats.completedPercent, isBangla),
      iconBg: "bg-[#6FFBBE]",
      iconColor: "text-[#005338]",
      Icon: CheckCircle2,
    },
  ] as const;

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 max-w-3xl text-xs text-[#464555] sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:gap-6">
        <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-[#E5EEFF] shadow-sm sm:size-28">
          <Image
            src={data.avatarUrl}
            alt={name}
            fill
            sizes="112px"
            className="object-cover"
          />
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <h2 className="font-manrope text-lg font-bold text-[#0B1C30] sm:text-xl">
            {name}
          </h2>
          <p className="font-plus-jakarta-sans mt-1 text-xs text-[#3D3D3D] sm:text-sm">
            {title}
          </p>

          <div className="mt-4 flex flex-col gap-2.5">
            <div className="flex items-center gap-2">
              <Mail className="size-4 shrink-0 text-[#464555]" aria-hidden="true" />
              <span className="font-plus-jakarta-sans truncate text-sm text-[#0B1C30]">
                {data.email}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Phone
                className="size-4 shrink-0 text-[#464555]"
                aria-hidden="true"
              />
              <span className="font-plus-jakarta-sans text-sm text-[#0B1C30]">
                {data.phone}
              </span>
            </div>
            <div className="flex items-center gap-2">
              <CalendarDays
                className="size-4 shrink-0 text-[#464555]"
                aria-hidden="true"
              />
              <p className="font-plus-jakarta-sans text-sm">
                <span className="text-[#464555]">{t("joined")} </span>
                <span className="text-[#0B1C30]">{joined}</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 xl:grid-cols-4">
        {kpiCards.map((card) => (
          <div
            key={card.id}
            className="flex flex-col justify-between rounded-[12px] bg-white p-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] sm:p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 flex-col">
                <p className="font-plus-jakarta-sans text-[11px] font-semibold tracking-[0.06em] text-[#464555] uppercase sm:text-xs">
                  {card.label}
                </p>
                <div className="mt-1 flex items-baseline gap-2">
                  <p className="font-manrope text-2xl font-bold text-[#0B1C30] sm:text-[28px] sm:leading-9">
                    {card.value}
                  </p>
                  {"percent" in card && card.percent ? (
                    <span className="text-xs font-semibold tracking-wide text-[#005338]">
                      ({card.percent}%)
                    </span>
                  ) : null}
                </div>
              </div>
              <div
                className={cn(
                  "flex size-10 shrink-0 items-center justify-center rounded-[8px]",
                  card.iconBg,
                  card.iconColor,
                )}
              >
                <card.Icon className="size-5" aria-hidden="true" />
              </div>
            </div>
          </div>
        ))}
      </div>

      <div
        id={TABLE_TOP_ID}
        className="scroll-mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between"
      >
        <h2 className="font-manrope text-lg font-bold text-[#121212] sm:text-xl">
          {t("assignedCoursesHeading")}
        </h2>
        <button
          type="button"
          onClick={() => setIsAssignOpen(true)}
          className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] bg-[#FD640F] px-4 text-xs font-semibold tracking-wide text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#ea580c] active:scale-98"
        >
          <Plus className="size-4 shrink-0" aria-hidden="true" />
          <span>{t("assignNewCourse")}</span>
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs">
        <div className="w-full overflow-x-auto">
          <table className="w-full min-w-[960px] border-collapse text-left lg:min-w-full">
            <thead className="bg-[#FFF2EB]">
              <tr>
                <th
                  scope="col"
                  className="bg-[#FFF2EB] py-3 pr-3 pl-4 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black first:rounded-tl-[12px] sm:pl-5"
                >
                  {t("columns.name")}
                </th>
                <th
                  scope="col"
                  className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                >
                  {t("columns.category")}
                </th>
                <th
                  scope="col"
                  className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                >
                  {t("columns.totalClasses")}
                </th>
                <th
                  scope="col"
                  className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                >
                  {t("columns.progress")}
                </th>
                <th
                  scope="col"
                  className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                >
                  {t("columns.students")}
                </th>
                <th
                  scope="col"
                  className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                >
                  {t("columns.status")}
                </th>
                <th
                  scope="col"
                  className="bg-[#FFF2EB] py-3 pr-4 pl-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black last:rounded-tr-[12px] sm:pr-5"
                >
                  {t("columns.action")}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E4E4E4]">
              {paginatedCourses.map((course) => {
                const courseName =
                  isBangla && course.nameBn ? course.nameBn : course.name;
                const category =
                  isBangla && course.categoryBn
                    ? course.categoryBn
                    : course.category;

                return (
                  <tr
                    key={course.id}
                    className="transition-colors hover:bg-[#FAF8F5]/60"
                  >
                    <td className="max-w-[280px] py-3 pr-3 pl-4 align-middle font-plus-jakarta-sans text-[13px] leading-snug font-medium text-[#0C0C0C] sm:py-3.5 sm:pl-5 sm:text-sm">
                      {courseName}
                    </td>
                    <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-medium text-[#0C0C0C] sm:px-4 sm:py-3.5 sm:text-[13px]">
                      {category}
                    </td>
                    <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-medium whitespace-nowrap text-[#0C0C0C] sm:px-4 sm:py-3.5 sm:text-[13px]">
                      {t("classesCount", {
                        count: formatNumber(course.totalClasses, isBangla),
                      })}
                    </td>
                    <td className="px-3 py-3 align-middle sm:px-4 sm:py-3.5">
                      <div className="flex w-[144px] flex-col gap-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] leading-5 text-[#464555]">
                            {t("completedCount", {
                              count: formatNumber(
                                course.completedClasses,
                                isBangla,
                              ),
                            })}
                          </span>
                          <span className="text-[11px] leading-5 font-semibold text-[#0B1C30] tabular-nums">
                            {formatNumber(course.progressPercent, isBangla)}%
                          </span>
                        </div>
                        <div
                          className="h-1.5 w-full overflow-hidden rounded-full bg-[#E5EEFF]"
                          role="progressbar"
                          aria-valuenow={course.progressPercent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className="h-full rounded-full bg-[#4F46E5] transition-all"
                            style={{ width: `${course.progressPercent}%` }}
                          />
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-normal text-[#121212] tabular-nums sm:px-4 sm:py-3.5 sm:text-[13px]">
                      {formatNumber(course.students, isBangla)}
                    </td>
                    <td className="px-3 py-3 align-middle sm:px-4 sm:py-3.5">
                      <Badge
                        variant={
                          course.status === "completed" ? "success" : "info"
                        }
                        className="text-[11px]"
                      >
                        {course.status === "completed"
                          ? t("statusCompleted")
                          : t("statusInProgress")}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4 pl-3 align-middle sm:py-3.5 sm:pr-5">
                      {course.href ? (
                        <Link
                          href={course.href}
                          aria-label={t("viewCourse", { name: courseName })}
                          className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-[#121212] transition-colors hover:bg-black/5"
                        >
                          <Eye className="size-4" aria-hidden="true" />
                        </Link>
                      ) : (
                        <span className="inline-flex size-8 items-center justify-center text-[#121212]">
                          <Eye className="size-4" aria-hidden="true" />
                        </span>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {totalCount > 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-b-[12px] border-t border-[#E9E9EC] bg-[#F2F0ED] px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 sm:text-left">
            <p className="font-plus-jakarta-sans shrink-0 text-xs font-medium text-[#6D6F78] sm:text-[13px] sm:font-normal sm:text-[#121212]">
              {t("showingResults", {
                start: formatNumber(startIdx, isBangla),
                end: formatNumber(endIdx, isBangla),
                total: formatNumber(totalCount, isBangla),
              })}
            </p>
            {totalPages > 1 ? (
              <Pagination
                page={safePage}
                totalPages={totalPages}
                scrollToId={TABLE_TOP_ID}
                onPageChange={setCurrentPage}
                className="w-full sm:w-auto"
              />
            ) : null}
          </div>
        ) : null}
      </div>

      <AdminAssignCourseModal
        isOpen={isAssignOpen}
        onClose={() => setIsAssignOpen(false)}
        onConfirm={handleAssignCourse}
      />
    </div>
  );
}

export default AdminInstructorDetailsView;
