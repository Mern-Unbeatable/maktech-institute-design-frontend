"use client";

import { Search, UserPlus, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

import { ADMIN_ASSIGNABLE_COURSES_MOCK } from "../mocks/adminAssignableCoursesMockData";
import type { AdminAssignableCourseDto } from "../types";

export interface AdminAssignCourseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (course: AdminAssignableCourseDto) => void;
  courses?: AdminAssignableCourseDto[];
  className?: string;
}

function formatNumber(value: number, isBangla: boolean): string {
  if (!isBangla) return value.toLocaleString("en-US");
  const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
  return String(value).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
}

/**
 * Assign New Course modal — search + selectable course list + Cancel/Confirm.
 * LAYOUT: Dimmed blur overlay → white card (header / search+list / footer actions).
 */
export function AdminAssignCourseModal({
  isOpen,
  onClose,
  onConfirm,
  courses = ADMIN_ASSIGNABLE_COURSES_MOCK,
  className,
}: AdminAssignCourseModalProps) {
  const t = useTranslations("adminInstructors.assignModal");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [search, setSearch] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setSearch("");
      setSelectedId(null);
    }
  }, [isOpen]);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();
    if (!query) return courses;
    return courses.filter((course) => {
      const name = (isBangla && course.nameBn ? course.nameBn : course.name).toLowerCase();
      return name.includes(query);
    });
  }, [courses, isBangla, search]);

  if (!isOpen) return null;

  const selectedCourse =
    courses.find((course) => course.id === selectedId) ?? null;

  const handleConfirm = () => {
    if (!selectedCourse) return;
    onConfirm(selectedCourse);
    onClose();
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,24,39,0.64)] p-4 backdrop-blur-[3px]",
        className,
      )}
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="assign-course-title"
        className="flex w-full max-w-[670px] flex-col overflow-hidden rounded-[12px] border border-[#E2E8F0] bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#F1F5F9] px-5 pt-5 pb-4 sm:px-7 sm:pt-6 sm:pb-4">
          <h2
            id="assign-course-title"
            className="font-manrope text-lg font-bold tracking-tight text-[#0F172A] sm:text-xl"
          >
            {t("title")}
          </h2>
          <button
            type="button"
            aria-label={t("close")}
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-[#94A3B8] transition-colors hover:bg-slate-50 hover:text-[#64748B]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex flex-col gap-4 px-5 py-4 sm:px-7 sm:py-5">
          <label className="relative flex min-h-[44px] items-center gap-2 rounded-[8px] border border-[#CBD5E1] bg-white px-3 shadow-[0px_1px_2px_rgba(0,0,0,0.05)]">
            <Search
              className="size-4 shrink-0 text-[#94A3B8]"
              aria-hidden="true"
            />
            <span className="sr-only">{t("searchLabel")}</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t("searchPlaceholder")}
              className="font-plus-jakarta-sans w-full min-w-0 bg-transparent py-2.5 text-sm text-[#0F172A] outline-none placeholder:text-[#94A3B8]"
            />
          </label>

          <div className="max-h-[295px] overflow-y-auto rounded-[8px] border border-[#E2E8F0]">
            {filteredCourses.length > 0 ? (
              filteredCourses.map((course, index) => {
                const name =
                  isBangla && course.nameBn ? course.nameBn : course.name;
                const isSelected = selectedId === course.id;

                return (
                  <div
                    key={course.id}
                    className={cn(
                      "flex items-center justify-between gap-3 p-3.5 sm:gap-4",
                      index > 0 && "border-t border-[#F2F2F2]",
                      isSelected && "bg-[#FFF7F2]",
                    )}
                  >
                    <div className="flex min-w-0 flex-1 flex-col gap-1">
                      <p className="font-plus-jakarta-sans text-sm font-bold text-[#0F172A] sm:text-base">
                        {name}
                      </p>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4F4F50] sm:text-[13px]">
                        <span>
                          {t("classesCount", {
                            count: formatNumber(course.totalClasses, isBangla),
                          })}
                        </span>
                        <span>
                          {t("enrolledCount", {
                            count: formatNumber(course.enrolledCount, isBangla),
                          })}
                        </span>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedId(course.id)}
                      className={cn(
                        "inline-flex h-8 shrink-0 cursor-pointer items-center justify-center rounded-[8px] px-3 text-xs font-medium transition-colors active:scale-98 sm:px-4",
                        isSelected
                          ? "bg-[#121212] text-white"
                          : "bg-[#FD640F] text-white hover:bg-[#ea580c]",
                      )}
                    >
                      {isSelected ? t("selected") : t("selectCourse")}
                    </button>
                  </div>
                );
              })
            ) : (
              <div className="px-4 py-8 text-center">
                <p className="font-plus-jakarta-sans text-sm text-[#64748B]">
                  {t("empty")}
                </p>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 px-5 pt-2 pb-5 sm:px-7 sm:pb-6">
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-8 cursor-pointer items-center justify-center rounded-[8px] border border-[#CBD5E1] bg-white px-4 text-xs font-semibold text-[#334155] shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-slate-50"
          >
            {t("cancel")}
          </button>
          <button
            type="button"
            onClick={handleConfirm}
            disabled={!selectedCourse}
            className="inline-flex h-8 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#FD640F] px-4 text-xs font-semibold text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <UserPlus className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{t("confirm")}</span>
          </button>
        </div>
      </div>
    </div>
  );
}
