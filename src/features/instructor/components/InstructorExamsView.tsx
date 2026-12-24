"use client";

import {
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardCheck,
  Clock,
  ExternalLink,
  Eye,
  FileCheck2,
  FileText,
  ListChecks,
  Search,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { INSTRUCTOR_EXAMS_MOCK_DATA } from "../mocks/instructorExamsMockData";
import type {
  InstructorAssessmentSubmissionDto,
  InstructorExamMetricIcon,
  InstructorExamsPageDataDto,
} from "../types";

export interface InstructorExamsViewProps {
  initialData?: InstructorExamsPageDataDto;
  pageSize?: number;
  className?: string;
}

const DEFAULT_PAGE_SIZE = 8;

const getMetricIcon = (iconName: InstructorExamMetricIcon) => {
  switch (iconName) {
    case "ClipboardCheck":
      return ClipboardCheck;
    case "CheckCircle2":
      return CheckCircle2;
    case "Clock":
      return Clock;
    case "FileCheck2":
      return FileCheck2;
  }
};

export function InstructorExamsView({
  initialData = INSTRUCTOR_EXAMS_MOCK_DATA,
  pageSize = DEFAULT_PAGE_SIZE,
  className,
}: InstructorExamsViewProps) {
  const t = useTranslations("instructorExams");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const router = useRouter();

  const [submissions, setSubmissions] = useState<InstructorAssessmentSubmissionDto[]>(
    initialData.submissions,
  );
  const [gradedCountOffset, setGradedCountOffset] = useState<number>(0);

  const [selectedCourseId, setSelectedCourseId] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [isDropdownOpen, setIsDropdownOpen] = useState<boolean>(false);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Submission details & evaluation modal state
  const [selectedSubmission, setSelectedSubmission] =
    useState<InstructorAssessmentSubmissionDto | null>(null);
  const [gradeInput, setGradeInput] = useState<string>("");
  const [feedbackInput, setFeedbackInput] = useState<string>("");

  // Create Assessment modal state
  const [isCreateModalOpen, setIsCreateModalOpen] = useState<boolean>(false);
  const defaultCreateCourse =
    initialData.courseOptions.find((c) => c.id !== "all") ??
    initialData.courseOptions[0];
  const [createCourseId, setCreateCourseId] = useState<string>(
    defaultCreateCourse?.id ?? "dm-masterclass",
  );
  const [createType, setCreateType] = useState<"quiz" | "assignment">("quiz");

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

  const computedMetrics = useMemo(() => {
    return initialData.metrics.map((metric) => {
      if (metric.id === "pending-submissions") {
        return {
          ...metric,
          value: Math.max(0, metric.value - gradedCountOffset),
        };
      }
      if (metric.id === "evaluated") {
        return {
          ...metric,
          value: metric.value + gradedCountOffset,
        };
      }
      return metric;
    });
  }, [initialData.metrics, gradedCountOffset]);

  const filteredSubmissions = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return submissions.filter((item) => {
      const matchesCourse =
        selectedCourseId === "all" || item.courseId === selectedCourseId;
      if (!matchesCourse) return false;
      if (!query) return true;
      return (
        item.studentName.toLowerCase().includes(query) ||
        (item.studentNameBn?.toLowerCase().includes(query) ?? false) ||
        item.studentEmail.toLowerCase().includes(query) ||
        item.assessmentTitle.toLowerCase().includes(query) ||
        (item.assessmentTitleBn?.toLowerCase().includes(query) ?? false) ||
        item.moduleLabel.toLowerCase().includes(query) ||
        (item.moduleLabelBn?.toLowerCase().includes(query) ?? false) ||
        item.courseTitle.toLowerCase().includes(query) ||
        (item.courseTitleBn?.toLowerCase().includes(query) ?? false)
      );
    });
  }, [submissions, selectedCourseId, searchQuery]);

  const totalCount = filteredSubmissions.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / pageSize));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedSubmissions = useMemo(() => {
    const start = (safePage - 1) * pageSize;
    return filteredSubmissions.slice(start, start + pageSize);
  }, [filteredSubmissions, safePage, pageSize]);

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

  const handleOpenSubmissionModal = (item: InstructorAssessmentSubmissionDto) => {
    setSelectedSubmission(item);
    setGradeInput(
      item.obtainedMarks !== undefined ? String(item.obtainedMarks) : "",
    );
    setFeedbackInput(
      (isBangla && item.feedbackBn ? item.feedbackBn : item.feedback) ?? "",
    );
  };

  const handleSaveEvaluation = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!selectedSubmission) return;

    const parsedMarks = Number(gradeInput.trim());
    if (
      gradeInput.trim() === "" ||
      Number.isNaN(parsedMarks) ||
      parsedMarks < 0 ||
      parsedMarks > selectedSubmission.totalMarks
    ) {
      showToast(
        t("invalidMarksToast", {
          max: formatNumber(selectedSubmission.totalMarks),
        }),
      );
      return;
    }

    const wasPending = selectedSubmission.status === "pending";
    const trimmedFeedback = feedbackInput.trim();

    setSubmissions((prev) =>
      prev.map((item) => {
        if (item.id !== selectedSubmission.id) return item;
        return {
          ...item,
          obtainedMarks: Math.round(parsedMarks),
          status: "evaluated",
          feedback: trimmedFeedback || item.feedback,
          feedbackBn: trimmedFeedback || item.feedbackBn,
        };
      }),
    );

    if (wasPending) {
      setGradedCountOffset((c) => c + 1);
    }

    setSelectedSubmission(null);
    showToast(t("evaluatedToast"));
  };

  const handleNavigateCreate = () => {
    const matchedCourse =
      courseOptions.find((opt) => opt.id === createCourseId) ??
      courseOptions.find((opt) => opt.slug);
    const slug = matchedCourse?.slug ?? "complete-digital-marketing-masterclass-b25";
    setIsCreateModalOpen(false);
    router.push(`/instructor/dashboard/courses/${slug}/${createType}`);
  };

  const getStudentName = (s: InstructorAssessmentSubmissionDto) =>
    isBangla && s.studentNameBn ? s.studentNameBn : s.studentName;

  const getAssessmentTitle = (s: InstructorAssessmentSubmissionDto) =>
    isBangla && s.assessmentTitleBn ? s.assessmentTitleBn : s.assessmentTitle;

  const getModuleLabel = (s: InstructorAssessmentSubmissionDto) =>
    isBangla && s.moduleLabelBn ? s.moduleLabelBn : s.moduleLabel;

  const getSubmittedDate = (s: InstructorAssessmentSubmissionDto) =>
    isBangla && s.submittedDateBn ? s.submittedDateBn : s.submittedDate;

  const getCourseTitle = (s: InstructorAssessmentSubmissionDto) =>
    isBangla && s.courseTitleBn ? s.courseTitleBn : s.courseTitle;

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans", className)}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header Row & Create Assessment CTA */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78] sm:text-sm">
            {t("subtitle")}
          </p>
        </div>
      </div>

      {/* 2. 4-Card Assessment Metrics Strip */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4 lg:gap-5">
        {computedMetrics.map((metric) => {
          const Icon = getMetricIcon(metric.iconName);
          return (
            <div
              key={metric.id}
              className="flex h-full flex-col items-start gap-2.5 rounded-[14px] border border-[#E9E9EC] bg-white p-3.5 shadow-2xs sm:flex-row sm:gap-3.5 sm:p-[18px]"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] text-[#FD640F] sm:size-[42px] sm:rounded-[11px]">
                <Icon className="size-4 sm:size-5" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-xs font-normal leading-snug text-[#6D6F78]">
                  {isBangla && metric.labelBn ? metric.labelBn : metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-xl font-extrabold leading-tight text-[#121212] tabular-nums sm:text-2xl">
                  {formatNumber(metric.value)}
                </span>
                <span className="font-plus-jakarta-sans mt-0.5 text-[11px] font-normal leading-snug text-[#6D6F78]">
                  {isBangla && metric.periodLabelBn
                    ? metric.periodLabelBn
                    : metric.periodLabel}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. Search Bar Beside Course Filter + Submissions Table */}
      <div id="instructor-exams-table-top" className="flex w-full flex-col gap-3 sm:gap-3.5 scroll-mt-6">
        {/* Filter Toolbar: Search Bar Beside Course Dropdown */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="group flex h-10 sm:h-[42px] w-full shrink-0 sm:flex-1 items-center gap-2.5 rounded-[10px] border border-[#E9E9EC] bg-white px-3.5 shadow-2xs transition-colors focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/10">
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
              className="min-w-0 w-full bg-transparent font-plus-jakarta-sans text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:outline-none"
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

          {/* Course Filter Dropdown */}
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              aria-haspopup="listbox"
              aria-expanded={isDropdownOpen}
              className="inline-flex h-10 sm:h-[42px] w-full sm:w-[220px] cursor-pointer items-center justify-between gap-2 rounded-[10px] border border-[#E9E9EC] bg-white px-3.5 font-plus-jakarta-sans text-xs sm:text-[13px] font-normal text-[#121212] shadow-2xs transition-colors hover:border-neutral-300"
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
                  className="absolute right-0 top-full z-40 mt-1.5 w-full min-w-[220px] rounded-[12px] border border-neutral-200 bg-white py-1.5 shadow-xl"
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
                          "flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left text-xs sm:text-[13px] font-medium transition-colors",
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

        {/* Data Table Card (Matching My Students table & typography scale) */}
        <div className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs">
          {paginatedSubmissions.length > 0 ? (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[700px] lg:min-w-full border-collapse text-left">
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
                      {t("columns.assessment")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.module")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.marks")}
                    </th>
                    <th
                      scope="col"
                      className="bg-[#FFF2EB] py-3 px-3 sm:px-4 font-plus-jakarta-sans text-xs font-medium text-black whitespace-nowrap"
                    >
                      {t("columns.submitted")}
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

                <tbody className="divide-y divide-[#E4E4E4]">
                  {paginatedSubmissions.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-[#FAF8F5]/60"
                    >
                      {/* Student Name */}
                      <td className="py-3 sm:py-3.5 pl-4 pr-3 sm:pl-5 align-middle font-plus-jakarta-sans text-[13px] sm:text-sm font-medium leading-snug text-[#0C0C0C] whitespace-nowrap">
                        {getStudentName(item)}
                      </td>

                      {/* Assessment Title */}
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal leading-snug text-[#555555]">
                        {getAssessmentTitle(item)}
                      </td>

                      {/* Module */}
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal leading-snug text-[#555555] whitespace-nowrap">
                        {getModuleLabel(item)}
                      </td>

                      {/* Marks */}
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] tabular-nums whitespace-nowrap">
                        {item.obtainedMarks !== undefined ? (
                          <span>
                            <span className="font-medium text-[#16845B]">
                              {formatNumber(item.obtainedMarks)}
                            </span>
                            <span className="font-normal text-[#373737]">
                              /{formatNumber(item.totalMarks)}
                            </span>
                          </span>
                        ) : (
                          <span className="font-medium text-[#16845B]">--</span>
                        )}
                      </td>

                      {/* Submitted Date */}
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle font-plus-jakarta-sans text-xs sm:text-[13px] font-normal leading-snug text-[#555555] whitespace-nowrap">
                        {getSubmittedDate(item)}
                      </td>

                      {/* Status Pill */}
                      <td className="py-3 sm:py-3.5 px-3 sm:px-4 align-middle">
                        <Badge
                          variant={item.status === "evaluated" ? "success" : "pending"}
                          className="text-[11px]"
                        >
                          {item.status === "evaluated"
                            ? t("badges.evaluated")
                            : t("badges.pending")}
                        </Badge>
                      </td>

                      {/* Action Button */}
                      <td className="py-3 sm:py-3.5 pl-3 pr-4 sm:pr-5 align-middle">
                        <button
                          type="button"
                          onClick={() => handleOpenSubmissionModal(item)}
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
              <ClipboardCheck className="mb-3 size-10 text-neutral-300" />
              <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
                {t("emptyState")}
              </p>
            </div>
          )}

          {/* Table Footer & Shared Common Pagination */}
          {totalCount > 0 && (
            <div className="flex flex-col items-center justify-center gap-3 rounded-b-[12px] border-t border-[#E9E9EC] bg-[#F2F0ED] px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 sm:text-left">
              <p className="font-plus-jakarta-sans shrink-0 text-xs font-medium text-[#6D6F78] sm:text-[13px] sm:font-normal sm:text-[#121212]">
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
                  scrollToId="instructor-exams-table-top"
                  onPageChange={setCurrentPage}
                  className="w-full sm:w-auto"
                />
              )}
            </div>
          )}
        </div>
      </div>

      {/* 4. Submission Details & Evaluation Modal */}
      {selectedSubmission && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="submission-detail-modal-title"
          onClick={() => setSelectedSubmission(null)}
        >
          <div
            className="flex w-full max-w-lg flex-col gap-5 rounded-[16px] border border-[#E9E9EC] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center gap-2">
                  <Badge
                    variant={
                      selectedSubmission.status === "evaluated" ? "success" : "pending"
                    }
                    className="text-[11px]"
                  >
                    {selectedSubmission.status === "evaluated"
                      ? t("badges.evaluated")
                      : t("badges.pending")}
                  </Badge>
                  <Badge variant="offline" className="text-[11px]">
                    {selectedSubmission.assessmentType === "quiz"
                      ? t("badges.quiz")
                      : t("badges.assignment")}
                  </Badge>
                </div>
                <h2
                  id="submission-detail-modal-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
                >
                  {t("modal.title")}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSubmission(null)}
                aria-label={t("modal.close")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] bg-[#F7F7F5] text-[#121212] transition-colors hover:bg-neutral-200"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-2 sm:text-[13px]">
              <div className="rounded-[10px] border border-neutral-200/60 bg-brand-hero-end p-3">
                <span className="block text-[11px] text-[#6D6F78]">{t("modal.student")}</span>
                <span className="mt-0.5 block font-semibold text-[#121212]">
                  {getStudentName(selectedSubmission)}
                </span>
              </div>
              <div className="rounded-[10px] border border-neutral-200/60 bg-brand-hero-end p-3">
                <span className="block text-[11px] text-[#6D6F78]">{t("modal.course")}</span>
                <span className="mt-0.5 block font-semibold text-[#121212]">
                  {getCourseTitle(selectedSubmission)}
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E9E9EC] p-3">
                <span className="block text-[11px] text-[#6D6F78]">{t("modal.assessment")}</span>
                <span className="mt-0.5 block font-medium text-[#121212]">
                  {getAssessmentTitle(selectedSubmission)}
                </span>
              </div>
              <div className="rounded-[10px] border border-[#E9E9EC] p-3">
                <span className="block text-[11px] text-[#6D6F78]">
                  {t("modal.module")} · {t("modal.submitted")}
                </span>
                <span className="mt-0.5 block font-medium text-[#121212]">
                  {getModuleLabel(selectedSubmission)} · {getSubmittedDate(selectedSubmission)}
                </span>
              </div>
            </div>

            {selectedSubmission.submissionUrl && (
              <a
                href={selectedSubmission.submissionUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center justify-center gap-2 rounded-[9px] bg-[#FFF2EB] px-4 text-xs font-bold text-[#FD640F] transition-colors hover:bg-[#FD640F] hover:text-white"
              >
                <span>{t("modal.submissionLink")}</span>
                <ExternalLink className="size-3.5" aria-hidden="true" />
              </a>
            )}

            <form onSubmit={handleSaveEvaluation} className="flex flex-col gap-3.5">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="submission-marks-input"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {t("modal.marksLabel", {
                    total: formatNumber(selectedSubmission.totalMarks),
                  })}
                </label>
                <input
                  id="submission-marks-input"
                  type="number"
                  min={0}
                  max={selectedSubmission.totalMarks}
                  value={gradeInput}
                  onChange={(e) => setGradeInput(e.target.value)}
                  className="h-10 w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] tabular-nums focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="submission-feedback-input"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {t("modal.feedbackLabel")}
                </label>
                <textarea
                  id="submission-feedback-input"
                  rows={3}
                  value={feedbackInput}
                  onChange={(e) => setFeedbackInput(e.target.value)}
                  placeholder={t("modal.feedbackPlaceholder")}
                  className="w-full rounded-[9px] border border-[#E9E9EC] bg-white p-3 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              <div className="mt-1 flex items-center justify-end gap-2.5 border-t border-[#E9E9EC] pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedSubmission(null)}
                  className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
                >
                  {t("modal.close")}
                </button>
                <Button
                  type="submit"
                  variant="primary"
                  className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none"
                >
                  {selectedSubmission.status === "pending"
                    ? t("modal.saveEvaluation")
                    : t("modal.updateEvaluation")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Create Assessment Launcher Modal */}
      {isCreateModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="create-assessment-modal-title"
          onClick={() => setIsCreateModalOpen(false)}
        >
          <div
            className="flex w-full max-w-md flex-col gap-5 rounded-[16px] border border-[#E9E9EC] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="create-assessment-modal-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
                >
                  {t("createModal.title")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
                  {t("createModal.subtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                aria-label={t("createModal.cancel")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] bg-[#F7F7F5] text-[#121212] transition-colors hover:bg-neutral-200"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="create-assessment-course"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {t("createModal.courseLabel")}
                </label>
                <div className="relative">
                  <select
                    id="create-assessment-course"
                    value={createCourseId}
                    onChange={(e) => setCreateCourseId(e.target.value)}
                    className="h-10 w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                  >
                    {courseOptions
                      .filter((c) => c.id !== "all")
                      .map((opt) => (
                        <option key={opt.id} value={opt.id}>
                          {isBangla && opt.labelBn ? opt.labelBn : opt.label}
                        </option>
                      ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#121212]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-xs font-semibold text-[#121212]">
                  {t("createModal.typeLabel")}
                </span>
                <button
                  type="button"
                  onClick={() => setCreateType("quiz")}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-[10px] border p-3.5 text-left transition-colors",
                    createType === "quiz"
                      ? "border-[#FD640F] bg-[#FFF2EB]"
                      : "border-[#E9E9EC] bg-white hover:bg-neutral-50",
                  )}
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#FD640F] shadow-2xs">
                    <ListChecks className="size-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#121212]">
                      {t("createModal.quizTitle")}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6D6F78]">
                      {t("createModal.quizDesc")}
                    </p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setCreateType("assignment")}
                  className={cn(
                    "flex cursor-pointer items-start gap-3 rounded-[10px] border p-3.5 text-left transition-colors",
                    createType === "assignment"
                      ? "border-[#FD640F] bg-[#FFF2EB]"
                      : "border-[#E9E9EC] bg-white hover:bg-neutral-50",
                  )}
                >
                  <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-white text-[#FD640F] shadow-2xs">
                    <FileText className="size-4" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-[#121212]">
                      {t("createModal.assignmentTitle")}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#6D6F78]">
                      {t("createModal.assignmentDesc")}
                    </p>
                  </div>
                </button>
              </div>
            </div>

            <div className="mt-1 flex items-center justify-end gap-2.5 border-t border-[#E9E9EC] pt-4">
              <button
                type="button"
                onClick={() => setIsCreateModalOpen(false)}
                className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
              >
                {t("createModal.cancel")}
              </button>
              <Button
                type="button"
                variant="primary"
                onClick={handleNavigateCreate}
                className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none"
              >
                {t("createModal.continue")}
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorExamsView;
