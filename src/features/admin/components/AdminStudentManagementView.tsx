"use client";

import { Eye, Mail, Phone, Search, Users, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import { ADMIN_STUDENTS_MOCK_DATA } from "../mocks/adminStudentsMockData";
import type {
  AdminManagedStudentDto,
  AdminStudentDeliveryType,
  AdminStudentManagementDto,
} from "../types";

export type AdminStudentStatusFilter = "all" | "active" | "danger";

const ITEMS_PER_PAGE = 6;
const TABLE_TOP_ID = "admin-students-table-top";

export interface AdminStudentManagementViewProps {
  data?: AdminStudentManagementDto;
  className?: string;
}

function deliveryBadgeVariant(
  type: AdminStudentDeliveryType,
): "live" | "offline" | "pending" | "brand" {
  switch (type) {
    case "live":
      return "live";
    case "offline":
      return "offline";
    case "recorded":
      return "pending";
    case "free":
      return "brand";
  }
}

/**
 * Admin Student Management — KPI strip, search/filters, roster table, common pagination.
 * LAYOUT: Header → stats → filter bar → peach-header table → Pagination footer → view modal.
 */
export function AdminStudentManagementView({
  data = ADMIN_STUDENTS_MOCK_DATA,
  className,
}: AdminStudentManagementViewProps) {
  const t = useTranslations("adminStudents");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [search, setSearch] = useState("");
  const [courseId, setCourseId] = useState("all");
  const [statusFilter, setStatusFilter] =
    useState<AdminStudentStatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedStudent, setSelectedStudent] =
    useState<AdminManagedStudentDto | null>(null);

  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();
    return data.students.filter((student) => {
      const matchesCourse = courseId === "all" || student.courseId === courseId;
      const matchesStatus =
        statusFilter === "all" || student.statusTone === statusFilter;
      if (!matchesCourse || !matchesStatus) return false;
      if (!query) return true;
      const name = (
        isBangla && student.nameBn ? student.nameBn : student.name
      ).toLowerCase();
      const course = (
        isBangla && student.courseTitleBn
          ? student.courseTitleBn
          : student.courseTitle
      ).toLowerCase();
      return (
        name.includes(query) ||
        student.email.toLowerCase().includes(query) ||
        course.includes(query)
      );
    });
  }, [courseId, data.students, isBangla, search, statusFilter]);

  const totalCount = filteredStudents.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedStudents = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredStudents.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredStudents, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const resetFilters = () => {
    setSearch("");
    setCourseId("all");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const getName = (s: AdminManagedStudentDto) =>
    isBangla && s.nameBn ? s.nameBn : s.name;
  const getCourse = (s: AdminManagedStudentDto) =>
    isBangla && s.courseTitleBn ? s.courseTitleBn : s.courseTitle;
  const getDate = (s: AdminManagedStudentDto) =>
    isBangla && s.enrolledDateBn ? s.enrolledDateBn : s.enrolledDate;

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
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {data.stats.map((stat) => (
          <div
            key={stat.id}
            className="flex h-20 flex-col justify-between rounded-[13px] border border-[#E8E9ED] bg-white p-[15px]"
          >
            <p className="font-plus-jakarta-sans text-xs font-semibold text-[#697386] sm:text-sm">
              {t(`stats.${stat.labelKey}`)}
            </p>
            <p className="font-manrope text-lg font-extrabold text-[#121212] sm:text-[21px]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <div
        id={TABLE_TOP_ID}
        className="scroll-mt-6 flex flex-col gap-3 border-b border-[#E8E9ED] pb-4 sm:flex-row sm:items-center sm:gap-2"
      >
        <label className="relative flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-[8px] border border-[#E8E9ED] bg-white px-3">
          <Search className="size-4 shrink-0 text-[#8C919B]" aria-hidden="true" />
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            className="font-plus-jakarta-sans w-full min-w-0 bg-transparent py-2.5 text-sm text-[#121212] outline-none placeholder:text-[#121212]/50"
          />
        </label>

        <select
          value={courseId}
          onChange={(e) => {
            setCourseId(e.target.value);
            setCurrentPage(1);
          }}
          aria-label={t("courseLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[220px]"
        >
          {data.courseOptions.map((option) => (
            <option key={option.id} value={option.id}>
              {isBangla && option.labelBn ? option.labelBn : option.label}
            </option>
          ))}
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as AdminStudentStatusFilter);
            setCurrentPage(1);
          }}
          aria-label={t("statusLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("statusAll")}</option>
          <option value="active">{t("statusActive")}</option>
          <option value="danger">{t("statusInactive")}</option>
        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="font-plus-jakarta-sans inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E8E9ED] bg-white px-4 text-xs font-bold text-[#343841] transition-colors hover:bg-neutral-50"
        >
          {t("reset")}
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs">
        {paginatedStudents.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left lg:min-w-full">
              <thead className="bg-[#FFF2EB]">
                <tr className="bg-[#FFF2EB]">
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 pr-3 pl-4 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black first:rounded-tl-[12px] sm:pl-5"
                  >
                    {t("columns.student")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                  >
                    {t("columns.course")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                  >
                    {t("columns.enrolled")}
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
                    {t("columns.attendance")}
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
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition-colors hover:bg-[#FAF8F5]/60"
                  >
                    <td className="max-w-[160px] py-3 pr-3 pl-4 align-middle font-plus-jakarta-sans text-[13px] leading-snug font-medium text-[#0C0C0C] sm:py-3.5 sm:pl-5 sm:text-sm">
                      <div className="flex flex-col gap-0.5">
                        <span>{getName(student)}</span>
                        <span className="truncate text-xs font-normal text-[#6D6F78]">
                          {student.email}
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 align-middle sm:px-4 sm:py-3.5">
                      <div className="flex flex-col items-start gap-1">
                        <span className="font-plus-jakarta-sans text-xs leading-snug font-medium text-[#0C0C0C] sm:text-[13px]">
                          {getCourse(student)}
                        </span>
                        <Badge
                          variant={deliveryBadgeVariant(student.deliveryType)}
                          className="text-[11px]"
                        >
                          {t(`badges.${student.deliveryType}`)}
                        </Badge>
                      </div>
                    </td>
                    <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-normal whitespace-nowrap text-[#121212] sm:px-4 sm:py-3.5 sm:text-[13px]">
                      {getDate(student)}
                    </td>
                    <td className="px-3 py-3 align-middle sm:px-4 sm:py-3.5">
                      <div className="flex items-center gap-2">
                        <div
                          className="h-1.5 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[#EEEEEE]"
                          role="progressbar"
                          aria-valuenow={student.progressPercent}
                          aria-valuemin={0}
                          aria-valuemax={100}
                        >
                          <div
                            className="h-full rounded-[10px] bg-[#FD640F] transition-all duration-300"
                            style={{ width: `${student.progressPercent}%` }}
                          />
                        </div>
                        <span className="font-plus-jakarta-sans text-[11px] font-normal text-[#121212] tabular-nums sm:text-xs">
                          {formatNumber(student.progressPercent)}%
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3 align-middle text-xs leading-snug font-normal whitespace-nowrap text-[#373737] tabular-nums sm:px-4 sm:py-3.5 sm:text-[13px]">
                      {formatNumber(student.attendancePercent)}%
                    </td>
                    <td className="px-3 py-3 align-middle sm:px-4 sm:py-3.5">
                      <Badge
                        variant={
                          student.statusTone === "danger" ? "danger" : "success"
                        }
                        className="text-[11px]"
                      >
                        {student.statusTone === "danger"
                          ? t("statusInactive")
                          : t("statusActive")}
                      </Badge>
                    </td>
                    <td className="py-3 pr-4 pl-3 align-middle sm:py-3.5 sm:pr-5">
                      <button
                        type="button"
                        onClick={() => setSelectedStudent(student)}
                        className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border border-white bg-[#FD640F] px-2.5 py-1 text-xs font-bold text-white transition-colors hover:bg-[#ea580c] active:scale-98"
                      >
                        <Eye className="size-3.5 shrink-0" aria-hidden="true" />
                        <span>{t("view")}</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Users className="mb-3 size-10 text-neutral-300" />
            <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
              {t("emptyTitle")}
            </p>
            <p className="font-plus-jakarta-sans mt-1 text-xs text-neutral-500">
              {t("emptyDescription")}
            </p>
          </div>
        )}

        {totalCount > 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-b-[12px] border-t border-[#E9E9EC] bg-[#F2F0ED] px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 sm:text-left">
            <p className="font-plus-jakarta-sans shrink-0 text-xs font-medium text-[#6D6F78] sm:text-[13px] sm:font-normal sm:text-[#121212]">
              {t("showingResults", {
                start: formatNumber(startIdx),
                end: formatNumber(endIdx),
                total: formatNumber(totalCount),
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

      {selectedStudent ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="admin-student-detail-title"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="flex w-full max-w-lg flex-col gap-5 rounded-[16px] border border-neutral-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200/80 pb-4">
              <div className="flex flex-col gap-1">
                <h2
                  id="admin-student-detail-title"
                  className="font-manrope text-lg font-bold text-neutral-900 sm:text-xl"
                >
                  {getName(selectedStudent)}
                </h2>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={deliveryBadgeVariant(selectedStudent.deliveryType)}
                  >
                    {t(`badges.${selectedStudent.deliveryType}`)}
                  </Badge>
                  <Badge
                    variant={
                      selectedStudent.statusTone === "danger"
                        ? "danger"
                        : "success"
                    }
                  >
                    {selectedStudent.statusTone === "danger"
                      ? t("statusInactive")
                      : t("statusActive")}
                  </Badge>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                aria-label={t("modal.close")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="font-plus-jakarta-sans flex flex-col gap-4 text-sm">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-[10px] border border-neutral-200/60 bg-[#F7F7F5] p-3">
                  <span className="block text-xs text-[#6D6F78]">
                    {t("modal.course")}
                  </span>
                  <span className="mt-0.5 block font-semibold text-neutral-900">
                    {getCourse(selectedStudent)}
                  </span>
                </div>
                <div className="rounded-[10px] border border-neutral-200/60 bg-[#F7F7F5] p-3">
                  <span className="block text-xs text-[#6D6F78]">
                    {t("modal.enrolledDate")}
                  </span>
                  <span className="mt-0.5 block font-semibold text-neutral-900">
                    {getDate(selectedStudent)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-[10px] border border-neutral-200/80 p-3">
                  <Mail className="size-4 shrink-0 text-[#FD640F]" />
                  <div className="min-w-0">
                    <span className="block text-[11px] text-[#6D6F78]">
                      {t("modal.email")}
                    </span>
                    <span className="block truncate text-xs font-medium text-neutral-900">
                      {selectedStudent.email}
                    </span>
                  </div>
                </div>
                {selectedStudent.phone ? (
                  <div className="flex items-center gap-2.5 rounded-[10px] border border-neutral-200/80 p-3">
                    <Phone className="size-4 shrink-0 text-[#FD640F]" />
                    <div className="min-w-0">
                      <span className="block text-[11px] text-[#6D6F78]">
                        {t("modal.phone")}
                      </span>
                      <span className="block truncate text-xs font-medium text-neutral-900">
                        {selectedStudent.phone}
                      </span>
                    </div>
                  </div>
                ) : null}
              </div>

              <div className="flex flex-col gap-3 rounded-[12px] border border-neutral-200/80 p-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-700">
                    {t("modal.progress")}
                  </span>
                  <span className="text-xs font-bold text-[#FD640F] tabular-nums">
                    {formatNumber(selectedStudent.progressPercent)}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEEEEE]">
                  <div
                    className="h-full rounded-full bg-[#FD640F]"
                    style={{ width: `${selectedStudent.progressPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between pt-1 text-xs text-[#6D6F78]">
                  <span>
                    {t("modal.lessonsCompleted", {
                      completed: formatNumber(selectedStudent.completedLessons),
                      total: formatNumber(selectedStudent.totalLessons),
                    })}
                  </span>
                  <span>
                    {t("modal.attendance")}:{" "}
                    <strong className="text-neutral-900">
                      {formatNumber(selectedStudent.attendancePercent)}%
                    </strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="cursor-pointer rounded-[8px] bg-[#121212] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 sm:text-sm"
              >
                {t("modal.close")}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default AdminStudentManagementView;
