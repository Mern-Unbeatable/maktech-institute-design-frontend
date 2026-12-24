"use client";

import {
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  Eye,
  Mail,
  Phone,
  Search,
  Users,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import { INSTRUCTOR_STUDENTS_MOCK_DATA } from "../mocks/instructorStudentsMockData";
import type { InstructorStudentItemDto, InstructorStudentsPageDataDto } from "../types";

export interface InstructorStudentsViewProps {
  initialData?: InstructorStudentsPageDataDto;
  pageSize?: number;
  className?: string;
}

const DEFAULT_PAGE_SIZE = 8;

export function InstructorStudentsView({
  initialData = INSTRUCTOR_STUDENTS_MOCK_DATA,
  pageSize = DEFAULT_PAGE_SIZE,
  className,
}: InstructorStudentsViewProps) {
  const t = useTranslations("instructorStudents");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [selectedCourseId, setSelectedCourseId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [selectedStudent, setSelectedStudent] = useState<InstructorStudentItemDto | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const students = initialData.students;
  const courseOptions = initialData.courseOptions;

  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const filteredStudents = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return students.filter((student) => {
      const matchesCourse =
        selectedCourseId === "all" || student.courseId === selectedCourseId;
      if (!matchesCourse) return false;
      if (!query) return true;
      return (
        student.name.toLowerCase().includes(query) ||
        (student.nameBn?.toLowerCase().includes(query) ?? false) ||
        student.email.toLowerCase().includes(query) ||
        student.courseTitle.toLowerCase().includes(query) ||
        (student.courseTitleBn?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [students, selectedCourseId, searchQuery]);

  const totalCount = filteredStudents.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedStudents = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredStudents.slice(start, start + pageSize);
  }, [filteredStudents, safePage, pageSize]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, totalCount);

  const activeCourseOption = useMemo(() => {
    return (
      courseOptions.find((opt) => opt.id === selectedCourseId) ??
      courseOptions[0] ?? {
        id: "all",
        label: t("allCourses"),
      }
    );
  }, [courseOptions, selectedCourseId, t]);

  const handleSelectCourse = (courseId: string) => {
    setSelectedCourseId(courseId);
    setCurrentPage(1);
    setIsDropdownOpen(false);
  };

  const handleExportCsv = () => {
    const headers = ["Student", "Course", "Type", "Enrolled", "Progress", "Attendance", "Status"];
    const rows = filteredStudents.map((s) => [
      `"${s.name.replace(/"/g, '""')}"`,
      `"${s.courseTitle.replace(/"/g, '""')}"`,
      s.deliveryType,
      `"${s.enrolledDate}"`,
      `${s.progressPercent}%`,
      `${s.attendancePercent}%`,
      s.statusLabel,
    ]);
    const csvContent = [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "my-students.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(t("exportedToast"));
  };

  const getStudentName = (s: InstructorStudentItemDto) =>
    isBangla && s.nameBn ? s.nameBn : s.name;

  const getCourseTitle = (s: InstructorStudentItemDto) =>
    isBangla && s.courseTitleBn ? s.courseTitleBn : s.courseTitle;

  const getEnrolledDate = (s: InstructorStudentItemDto) =>
    isBangla && s.enrolledDateBn ? s.enrolledDateBn : s.enrolledDate;

  const getDeliveryBadgeLabel = (s: InstructorStudentItemDto) =>
    s.deliveryType === "live" ? t("badges.live") : t("badges.offline");

  const getStatusLabel = (s: InstructorStudentItemDto) => {
    if (isBangla) {
      return (
        s.statusLabelBn ??
        (s.statusTone === "danger" ? t("badges.inactive") : t("badges.active"))
      );
    }
    return (
      s.statusLabel ||
      (s.statusTone === "danger" ? t("badges.inactive") : t("badges.active"))
    );
  };

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans", className)}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header Row & Action Controls */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
            {t("heading")}
          </h1>
          {/* // FIGMA-DEVIATION: harmonized dashboard subtitle size (12px-14px) matching all portal pages */}
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78] sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        {/* Right Controls: Export List CTA + Course Filter Dropdown */}
        <div className="flex flex-wrap items-center gap-2.5 sm:gap-3.5">
          <Button
            type="button"
            variant="primary"
            onClick={handleExportCsv}
            className="h-9 rounded-[9px] border border-white px-3.5 font-plus-jakarta-sans text-xs font-bold shadow-none gap-1.5"
          >
            <Download className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{t("exportList")}</span>
          </Button>

          {/* Course Filter Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
              className="inline-flex h-9 min-w-[165px] sm:w-[210px] cursor-pointer items-center justify-between gap-2 rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 font-plus-jakarta-sans text-xs sm:text-[13px] font-normal text-[#121212] transition-colors hover:border-neutral-300"
            >
              <span className="truncate">
                {isBangla && activeCourseOption.labelBn
                  ? activeCourseOption.labelBn
                  : activeCourseOption.label}
              </span>
              <ChevronDown
                className={cn(
                  "size-3.5 shrink-0 text-[#121212] transition-transform duration-200",
                  isDropdownOpen && "rotate-180",
                )}
                aria-hidden="true"
              />
            </button>

            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div
                  role="listbox"
                  className="absolute right-0 top-full z-40 mt-1.5 w-full min-w-[210px] rounded-[12px] border border-neutral-200 bg-white py-1.5 shadow-xl"
                >
                  {courseOptions.map((option) => {
                    const isSelected = selectedCourseId === option.id;
                    const label =
                      isBangla && option.labelBn ? option.labelBn : option.label;

                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="option"
                        aria-selected={isSelected}
                        onClick={() => handleSelectCourse(option.id)}
                        className={cn(
                          "flex w-full items-center justify-between px-3.5 py-2 text-left text-xs sm:text-[13px] font-medium transition-colors cursor-pointer",
                          isSelected
                            ? "bg-[#FFF2EA] text-[#FD640F]"
                            : "text-neutral-700 hover:bg-neutral-50 hover:text-neutral-900",
                        )}
                      >
                        <span className="truncate">{label}</span>
                        {isSelected && <Check className="size-3.5 shrink-0 text-[#FD640F]" />}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 2. Search Bar + Students Data Table Card */}
      <div id="instructor-students-table-top" className="flex w-full flex-col gap-3 sm:gap-3.5 scroll-mt-6">
        <div className="group flex h-10 sm:h-[42px] w-full items-center gap-2.5 rounded-[10px] border border-[#E9E9EC] bg-white px-3.5 shadow-2xs transition-colors focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10">
          <Search
            className="size-4 shrink-0 text-[#6D6F78] transition-colors group-focus-within:text-[#FD640F]"
            aria-hidden="true"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchPlaceholder")}
            className="w-full bg-transparent font-plus-jakarta-sans text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:outline-none"
          />
          {searchQuery.length > 0 && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              aria-label={t("clearSearch")}
              className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFF2EB] text-[#FD640F] transition-colors hover:bg-[#FD640F] hover:text-white"
            >
              <X className="size-3.5" />
            </button>
          )}
        </div>

        <div className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs">
        {paginatedStudents.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[680px] lg:min-w-full border-collapse text-left">
              {/* // FIGMA-DEVIATION: exact #FFF2EB header fill applied on thead, tr, and th for consistent browser & HMR rendering */}
              <thead className="bg-[#FFF2EB]">
                <tr className="bg-[#FFF2EB]">
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] first:rounded-tl-[12px] py-3 pl-4 pr-3 sm:pl-5 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                  >
                    {t("columns.student")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                  >
                    {t("columns.course")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                  >
                    {t("columns.enrolled")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                  >
                    {t("columns.progress")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                  >
                    {t("columns.attendance")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                  >
                    {t("columns.status")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] last:rounded-tr-[12px] py-3 pl-3 pr-4 sm:pr-5 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                  >
                    {t("columns.action")}
                  </th>
                </tr>
              </thead>

              {/* // FIGMA-DEVIATION: exact #E4E4E4 row divider matching Figma specification */}
              <tbody className="divide-y divide-[#E4E4E4]">
                {paginatedStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="transition-colors hover:bg-[#FAF8F5]/60"
                  >
                    {/* Student Name (wraps cleanly on 2 lines for long names matching Figma) */}
                    {/* // FIGMA-DEVIATION: scaled down from Figma 1920px (20px) to 13px-14px to match dashboard proportions across laptop/desktop */}
                    <td className="py-3 sm:py-3.5 pl-4 pr-3 sm:pl-5 align-middle font-plus-jakarta-sans text-[13px] sm:text-sm font-medium leading-snug text-[#0C0C0C] max-w-[140px] sm:max-w-[160px]">
                      {getStudentName(student)}
                    </td>

                    {/* Course Title + Delivery Badge */}
                    <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle">
                      <div className="flex flex-col items-start gap-1">
                        <span className="font-plus-jakarta-sans text-xs sm:text-[13px] font-medium leading-snug text-[#0C0C0C]">
                          {getCourseTitle(student)}
                        </span>
                        <Badge
                          variant={student.deliveryType === "live" ? "live" : "offline"}
                          className="text-[11px]"
                        >
                          {getDeliveryBadgeLabel(student)}
                        </Badge>
                      </div>
                    </td>

                    {/* Enrolled Date */}
                    <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal leading-snug text-[#121212] whitespace-nowrap">
                      {getEnrolledDate(student)}
                    </td>

                    {/* Progress Bar & Percentage */}
                    <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle">
                      <div className="flex items-center gap-2">
                        {/* // FIGMA-DEVIATION: exact #EEEEEE progress track */}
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
                        <span className="font-plus-jakarta-sans text-[11px] sm:text-xs font-normal text-[#121212] tabular-nums">
                          {formatNumber(student.progressPercent)}%
                        </span>
                      </div>
                    </td>

                    {/* Attendance */}
                    {/* // FIGMA-DEVIATION: exact #373737 attendance text color from Figma */}
                    <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle text-xs sm:text-[13px] font-normal leading-snug text-[#373737] tabular-nums whitespace-nowrap">
                      {formatNumber(student.attendancePercent)}%
                    </td>

                    {/* Status Pill */}
                    <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle">
                      <Badge
                        variant={student.statusTone === "danger" ? "danger" : "success"}
                        className="text-[11px]"
                      >
                        {getStatusLabel(student)}
                      </Badge>
                    </td>

                    {/* Action CTA */}
                    <td className="py-3 sm:py-3.5 pl-3 pr-4 sm:pr-5 align-middle">
                      <button
                        type="button"
                        onClick={() => setSelectedStudent(student)}
                        className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border border-white bg-[#FD640F] px-2.5 py-1 font-plus-jakarta-sans text-xs font-bold text-white transition-colors hover:bg-[#ea580c] active:scale-98"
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
            <Users className="size-10 text-neutral-300 mb-3" />
            <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
              {t("emptyState")}
            </p>
          </div>
        )}

        {/* 3. Table Footer & Common Pagination Bar */}
        {totalCount > 0 && (
          <div className="flex flex-col items-center justify-center gap-3 rounded-b-[12px] border-t border-[#E9E9EC] bg-[#F2F0ED] px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 sm:text-left">
            <p className="font-plus-jakarta-sans text-xs font-medium text-[#6D6F78] sm:text-[13px] sm:font-normal sm:text-[#121212] shrink-0">
              {t("showingResults", {
                start: formatNumber(startIdx),
                end: formatNumber(endIdx),
                total: formatNumber(totalCount),
              })}
            </p>

            {totalPages > 1 && (
              <Pagination
                page={safePage}
                totalPages={totalPages}
                scrollToId="instructor-students-table-top"
                onPageChange={setCurrentPage}
                className="w-full sm:w-auto"
              />
            )}
          </div>
        )}
        </div>
      </div>

      {/* 4. Student Details Modal (Triggered when clicking View) */}
      {selectedStudent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="student-detail-modal-title"
          onClick={() => setSelectedStudent(null)}
        >
          <div
            className="w-full max-w-lg rounded-[16px] bg-white p-6 shadow-2xl border border-neutral-200 flex flex-col gap-5"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200/80 pb-4">
              <div className="flex flex-col gap-1">
                <h2
                  id="student-detail-modal-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-neutral-900"
                >
                  {getStudentName(selectedStudent)}
                </h2>
                <div className="flex items-center gap-2">
                  <Badge
                    variant={selectedStudent.deliveryType === "live" ? "live" : "offline"}
                  >
                    {getDeliveryBadgeLabel(selectedStudent)}
                  </Badge>
                  <Badge
                    variant={selectedStudent.statusTone === "danger" ? "danger" : "success"}
                  >
                    {getStatusLabel(selectedStudent)}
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

            {/* Modal Body */}
            <div className="flex flex-col gap-4 text-sm font-plus-jakarta-sans">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="rounded-[10px] bg-brand-hero-end p-3 border border-neutral-200/60">
                  <span className="text-xs text-[#6D6F78] block">{t("modal.course")}</span>
                  <span className="font-semibold text-neutral-900 mt-0.5 block">
                    {getCourseTitle(selectedStudent)}
                  </span>
                </div>
                <div className="rounded-[10px] bg-brand-hero-end p-3 border border-neutral-200/60">
                  <span className="text-xs text-[#6D6F78] block">{t("modal.enrolledDate")}</span>
                  <span className="font-semibold text-neutral-900 mt-0.5 block">
                    {getEnrolledDate(selectedStudent)}
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2.5 rounded-[10px] border border-neutral-200/80 p-3">
                  <Mail className="size-4 shrink-0 text-brand-action" />
                  <div className="min-w-0">
                    <span className="text-[11px] text-[#6D6F78] block">{t("modal.email")}</span>
                    <span className="text-xs font-medium text-neutral-900 truncate block">
                      {selectedStudent.email}
                    </span>
                  </div>
                </div>
                {selectedStudent.phone && (
                  <div className="flex items-center gap-2.5 rounded-[10px] border border-neutral-200/80 p-3">
                    <Phone className="size-4 shrink-0 text-brand-action" />
                    <div className="min-w-0">
                      <span className="text-[11px] text-[#6D6F78] block">{t("modal.phone")}</span>
                      <span className="text-xs font-medium text-neutral-900 truncate block">
                        {selectedStudent.phone}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Progress & Attendance Summary */}
              <div className="rounded-[12px] border border-neutral-200/80 p-4 flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-neutral-700">
                    {t("modal.progress")}
                  </span>
                  <span className="text-xs font-bold text-brand-action tabular-nums">
                    {formatNumber(selectedStudent.progressPercent)}%
                  </span>
                </div>
                <div className="h-2 w-full overflow-hidden rounded-full bg-[#EEEEEE]">
                  <div
                    className="h-full rounded-full bg-brand-action"
                    style={{ width: `${selectedStudent.progressPercent}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs text-[#6D6F78] pt-1">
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

            {/* Modal Footer */}
            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setSelectedStudent(null)}
                className="cursor-pointer rounded-[8px] bg-brand-hero-dark px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                {t("modal.close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorStudentsView;
