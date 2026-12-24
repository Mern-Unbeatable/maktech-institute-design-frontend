"use client";

import { Eye, Search, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useRef, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils/cn";

import type { AdminEnrolledStudentDto } from "../types";

export interface AdminCourseEnrolledStudentsTabProps {
  students?: AdminEnrolledStudentDto[];
  totalCount?: number;
  page?: number;
  pageSize?: number;
  searchQuery?: string;
  statusFilter?: StatusFilter;
  onSearchChange?: (value: string) => void;
  onStatusChange?: (value: StatusFilter) => void;
  onPageChange?: (page: number) => void;
  className?: string;
}

export type StatusFilter = "all" | "active" | "inactive";

const DEFAULT_PAGE_SIZE = 7;

/**
 * Admin course details → Students tab.
 * LAYOUT: Search + status filter, then peach-header table
 * (Student, Email, Enrolled, Progress, Attendance, Status, Action)
 * + footer results + common Pagination.
 */
export function AdminCourseEnrolledStudentsTab({
  students = [],
  totalCount = 0,
  page = 1,
  pageSize = DEFAULT_PAGE_SIZE,
  searchQuery = "",
  statusFilter = "all",
  onSearchChange,
  onStatusChange,
  onPageChange,
  className,
}: AdminCourseEnrolledStudentsTabProps) {
  const t = useTranslations("adminCourseDetails.studentsTab");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const [selectedStudent, setSelectedStudent] =
    useState<AdminEnrolledStudentDto | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const closeTimerRef = useRef<number | null>(null);

  const closeDrawer = () => {
    setDrawerOpen(false);
    if (closeTimerRef.current) window.clearTimeout(closeTimerRef.current);
    closeTimerRef.current = window.setTimeout(() => setSelectedStudent(null), 300);
  };

  const openDrawer = (student: AdminEnrolledStudentDto) => {
    if (closeTimerRef.current) {
      window.clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    setSelectedStudent(student);
  };

  useEffect(() => {
    if (!selectedStudent) return;
    const frame = window.requestAnimationFrame(() => setDrawerOpen(true));
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeDrawer();
    };
    document.addEventListener("keydown", onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedStudent]);

  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(page, totalPages);
  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * pageSize + 1;
  const endIdx = Math.min(safePage * pageSize, totalCount);

  return (
    <div
      id="admin-course-students-table"
      className={cn("flex w-full flex-col gap-3 scroll-mt-6 sm:gap-3.5", className)}
    >
      {/* Search + Status filter */}
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-3">
        <div className="group flex h-10 w-full min-w-0 flex-1 items-center gap-2.5 rounded-[10px] border border-[#E9E9EC] bg-white px-3.5 shadow-2xs transition-colors focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10 sm:h-[42px]">
          <Search
            className="size-4 shrink-0 text-[#6D6F78] transition-colors group-focus-within:text-[#FD640F]"
            aria-hidden="true"
          />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => onSearchChange?.(e.target.value)}
            placeholder={t("searchPlaceholder")}
            aria-label={t("searchLabel")}
            className="font-plus-jakarta-sans w-full bg-transparent text-xs text-[#121212] placeholder:text-[#6D6F78] focus:outline-none sm:text-[13px]"
          />
          {searchQuery.length > 0 ? (
            <button
              type="button"
              onClick={() => onSearchChange?.("")}
              aria-label={t("clearSearch")}
              className="inline-flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#FFF2EB] text-[#FD640F] transition-colors hover:bg-[#FD640F] hover:text-white"
            >
              <X className="size-3.5" aria-hidden="true" />
            </button>
          ) : null}
        </div>

        <select
          value={statusFilter}
          onChange={(e) => onStatusChange?.(e.target.value as StatusFilter)}
          aria-label={t("statusFilterLabel")}
          className="font-plus-jakarta-sans h-10 w-full shrink-0 cursor-pointer rounded-[10px] border border-[#E9E9EC] bg-white px-3.5 text-xs text-[#121212] outline-none sm:h-[42px] sm:w-[180px] sm:text-[13px]"
        >
          <option value="all">{t("statusFilterAll")}</option>
          <option value="active">{t("status.active")}</option>
          <option value="inactive">{t("status.inactive")}</option>
        </select>
      </div>

      <div className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs">
        {students.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[720px] border-collapse text-left lg:min-w-full">
              <thead className="bg-[#FFF2EB]">
                <tr className="bg-[#FFF2EB]">
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] first:rounded-tl-[12px] py-3 pr-3 pl-4 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:pl-5"
                  >
                    {t("columns.student")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                  >
                    {t("columns.email")}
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
                    className="bg-[#FFF2EB] last:rounded-tr-[12px] py-3 pr-4 pl-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:pr-5"
                  >
                    {t("columns.action")}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#E4E4E4]">
                {students.map((student) => {
                  const name = isBangla && student.nameBn ? student.nameBn : student.name;
                  const enrolled =
                    isBangla && student.enrolledDateBn
                      ? student.enrolledDateBn
                      : student.enrolledDate;
                  const statusLabel =
                    student.statusTone === "danger" ? t("status.inactive") : t("status.active");

                  return (
                    <tr
                      key={student.id}
                      className="transition-colors hover:bg-[#FAF8F5]/60"
                    >
                      {/* // FIGMA-DEVIATION: scaled from Figma 20px name to dashboard 13–14px */}
                      <td className="max-w-[140px] py-3 pr-3 pl-4 align-middle font-plus-jakarta-sans text-[13px] leading-snug font-medium text-[#0C0C0C] sm:max-w-[180px] sm:py-3.5 sm:pl-5 sm:text-sm">
                        {name}
                      </td>
                      <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-medium break-all text-[#0C0C0C] sm:px-4 sm:py-3.5 sm:text-[13px]">
                        {student.email}
                      </td>
                      <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-normal whitespace-nowrap text-[#121212] sm:px-4 sm:py-3.5 sm:text-[13px]">
                        {enrolled}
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
                          <span className="font-plus-jakarta-sans text-[11px] font-normal tabular-nums text-[#121212] sm:text-xs">
                            {formatNumber(student.progressPercent)}%
                          </span>
                        </div>
                      </td>
                      <td className="px-3 py-3 align-middle text-xs leading-snug font-normal whitespace-nowrap text-[#373737] tabular-nums sm:px-4 sm:py-3.5 sm:text-[13px]">
                        {formatNumber(student.attendancePercent)}%
                      </td>
                      <td className="px-3 py-3 align-middle sm:px-4 sm:py-3.5">
                        <Badge
                          variant={student.statusTone === "danger" ? "danger" : "success"}
                          className="text-[11px]"
                        >
                          {statusLabel}
                        </Badge>
                      </td>
                      <td className="py-3 pr-4 pl-3 align-middle sm:py-3.5 sm:pr-5">
                        <button
                          type="button"
                          onClick={() => openDrawer(student)}
                          className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[4px] border border-white bg-[#FD640F] px-2.5 py-1 font-plus-jakarta-sans text-xs font-bold text-white transition-colors hover:bg-[#ea580c] active:scale-98"
                        >
                          <Eye className="size-3.5 shrink-0" aria-hidden="true" />
                          <span>{t("view")}</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
              {t("empty")}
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
                scrollToId="admin-course-students-table"
                onPageChange={(nextPage) => onPageChange?.(nextPage)}
                className="w-full sm:w-auto"
              />
            ) : null}
          </div>
        ) : null}
      </div>

      {selectedStudent ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <button
            type="button"
            aria-label={t("drawer.close")}
            onClick={closeDrawer}
            className={cn(
              "absolute inset-0 bg-black/50 transition-opacity duration-300",
              drawerOpen ? "opacity-100" : "opacity-0",
            )}
          />
          <aside
            role="dialog"
            aria-modal="true"
            aria-labelledby="admin-course-student-drawer-title"
            className={cn(
              "relative z-10 flex h-full w-full max-w-[400px] flex-col bg-white shadow-2xl transition-transform duration-300 ease-out",
              drawerOpen ? "translate-x-0" : "translate-x-full",
            )}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E9E9EC] px-5 py-4">
              <div className="min-w-0">
                <h2
                  id="admin-course-student-drawer-title"
                  className="font-manrope truncate text-lg font-bold text-[#121212]"
                >
                  {isBangla && selectedStudent.nameBn
                    ? selectedStudent.nameBn
                    : selectedStudent.name}
                </h2>
                <div className="mt-2">
                  <Badge
                    variant={
                      selectedStudent.statusTone === "danger" ? "danger" : "success"
                    }
                    className="text-[11px]"
                  >
                    {selectedStudent.statusTone === "danger"
                      ? t("status.inactive")
                      : t("status.active")}
                  </Badge>
                </div>
              </div>
              <button
                type="button"
                onClick={closeDrawer}
                aria-label={t("drawer.close")}
                className="inline-flex size-8 shrink-0 cursor-pointer items-center justify-center rounded-full bg-[#F2F0ED] text-[#6D6F78] transition-colors hover:bg-[#E9E9EC] hover:text-[#121212]"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex flex-1 flex-col gap-3 overflow-y-auto px-5 py-4 font-plus-jakarta-sans">
              <div className="rounded-[10px] border border-[#E9E9EC] p-3">
                <span className="block text-[11px] text-[#6D6F78]">{t("columns.email")}</span>
                <span className="mt-0.5 block break-all text-sm font-medium text-[#121212]">
                  {selectedStudent.email}
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E9E9EC] p-3">
                <span className="block text-[11px] text-[#6D6F78]">{t("drawer.phone")}</span>
                <span className="mt-0.5 block text-sm font-medium tabular-nums text-[#121212]">
                  {selectedStudent.phone?.trim()
                    ? formatNumber(selectedStudent.phone.trim())
                    : t("drawer.phoneMissing")}
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E9E9EC] p-3">
                <span className="block text-[11px] text-[#6D6F78]">{t("columns.enrolled")}</span>
                <span className="mt-0.5 block text-sm font-medium text-[#121212]">
                  {isBangla && selectedStudent.enrolledDateBn
                    ? selectedStudent.enrolledDateBn
                    : selectedStudent.enrolledDate}
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E9E9EC] p-3">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] text-[#6D6F78]">{t("columns.progress")}</span>
                  <span className="text-sm font-semibold tabular-nums text-[#FD640F]">
                    {formatNumber(selectedStudent.progressPercent)}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-[10px] bg-[#EEEEEE]">
                  <div
                    className="h-full rounded-[10px] bg-[#FD640F]"
                    style={{ width: `${selectedStudent.progressPercent}%` }}
                  />
                </div>
              </div>
              <div className="rounded-[10px] border border-[#E9E9EC] p-3">
                <span className="block text-[11px] text-[#6D6F78]">{t("columns.attendance")}</span>
                <span className="mt-0.5 block text-sm font-medium tabular-nums text-[#121212]">
                  {formatNumber(selectedStudent.attendancePercent)}%
                </span>
              </div>
            </div>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
