"use client";

import {
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  RotateCcw,
  Search,
  Upload,
  UploadCloud,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import {
  MOCK_STUDENT_COURSES_FILTER,
  MOCK_STUDENT_RESOURCES,
} from "../mocks/studentResourcesMockData";
import type { ResourceFormat, StudentResourceDto } from "../types";
import { StudentResourceCard } from "./StudentResourceCard";

export interface StudentResourcesViewProps {
  initialResources?: StudentResourceDto[];
  allowUpload?: boolean;
  className?: string;
}

const detectResourceFormat = (fileName: string): ResourceFormat => {
  const lower = fileName.toLowerCase();
  if (lower.endsWith(".pdf")) return "PDF";
  if (lower.endsWith(".zip") || lower.endsWith(".rar")) return "ZIP";
  if (lower.endsWith(".xls") || lower.endsWith(".xlsx") || lower.endsWith(".csv")) return "XLS";
  if (lower.endsWith(".fig") || lower.endsWith(".png") || lower.endsWith(".jpg") || lower.endsWith(".jpeg")) {
    return "FIG";
  }
  return "DOC";
};

const formatFileSize = (bytes: number): string => {
  if (bytes >= 1024 * 1024) {
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  }
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
};

export function StudentResourcesView({
  initialResources = MOCK_STUDENT_RESOURCES,
  allowUpload = false,
  className,
}: StudentResourcesViewProps) {
  const t = useTranslations("studentLearning.resources");
  const tInstructor = useTranslations("instructorResources");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const ITEMS_PER_PAGE = 12;
  const [resources, setResources] = useState<StudentResourceDto[]>(initialResources);
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activePreviewResource, setActivePreviewResource] =
    useState<StudentResourceDto | null>(null);
  const [downloadToastResource, setDownloadToastResource] = useState<string | null>(null);
  const [uploadToastMessage, setUploadToastMessage] = useState<string | null>(null);

  // Instructor Upload Resource Modal State
  const uploadCourseOptions = useMemo(
    () => MOCK_STUDENT_COURSES_FILTER.filter((c) => c.id !== "all"),
    [],
  );
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [uploadTitle, setUploadTitle] = useState("");
  const [uploadCourseSlug, setUploadCourseSlug] = useState(
    uploadCourseOptions[0]?.id ?? "complete-digital-marketing-masterclass",
  );
  const [uploadModuleLesson, setUploadModuleLesson] = useState("Module 01 · Lesson 03");
  const [uploadFileName, setUploadFileName] = useState("");
  const [uploadFileSize, setUploadFileSize] = useState("2.4 MB");

  // Filter logic
  const filteredResources = useMemo(() => {
    return resources.filter((res) => {
      // 1. Course match
      if (selectedCourse !== "all" && res.courseSlug !== selectedCourse) {
        return false;
      }

      // 2. Search query match
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase().trim();
        const matchesTitle = res.title.toLowerCase().includes(query);
        const matchesCourse = res.courseName.toLowerCase().includes(query);
        const matchesLesson = res.moduleAndLesson.toLowerCase().includes(query);
        const matchesFormat = res.format.toLowerCase().includes(query);
        return matchesTitle || matchesCourse || matchesLesson || matchesFormat;
      }

      return true;
    });
  }, [resources, selectedCourse, searchQuery]);

  const totalPages = Math.ceil(filteredResources.length / ITEMS_PER_PAGE);
  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

  // Paginated slice: shows at most 12 cards per page
  const paginatedResources = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredResources.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredResources, safeCurrentPage]);

  const handleDownload = (resource: StudentResourceDto) => {
    setDownloadToastResource(resource.title);
    setTimeout(() => {
      setDownloadToastResource(null);
    }, 3500);
  };

  const handleOpenUploadModal = () => {
    setUploadTitle("");
    setUploadCourseSlug(
      uploadCourseOptions[0]?.id ?? "complete-digital-marketing-masterclass",
    );
    setUploadModuleLesson("Module 01 · Lesson 03");
    setUploadFileName("");
    setUploadFileSize("2.4 MB");
    setIsUploadModalOpen(true);
  };

  const handleFileSelected = (file: File) => {
    setUploadFileName(file.name);
    setUploadFileSize(formatFileSize(file.size));
  };

  const handleSubmitUpload = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedTitle = uploadTitle.trim();
    if (!trimmedTitle || !uploadFileName.trim()) {
      setUploadToastMessage(tInstructor("missingUploadFieldsToast"));
      setTimeout(() => setUploadToastMessage(null), 3000);
      return;
    }

    const matchedCourse =
      uploadCourseOptions.find((c) => c.id === uploadCourseSlug) ??
      uploadCourseOptions[0];

    const today = new Date().toLocaleDateString("en-US", {
      month: "short",
      day: "2-digit",
      year: "numeric",
    });

    const newResource: StudentResourceDto = {
      id: `res-custom-${Date.now()}`,
      title: trimmedTitle,
      courseName:
        isBangla && matchedCourse?.labelBn
          ? matchedCourse.labelBn
          : (matchedCourse?.label ?? "Digital Marketing"),
      courseSlug: matchedCourse?.id ?? uploadCourseSlug,
      moduleAndLesson: uploadModuleLesson.trim() || "Module 01 · Lesson 01",
      fileSize: uploadFileSize,
      uploadedDate: today,
      format: detectResourceFormat(uploadFileName),
      downloadUrl: "#",
      previewUrl: "#",
    };

    setResources((prev) => [newResource, ...prev]);
    setCurrentPage(1);
    setIsUploadModalOpen(false);
    setUploadToastMessage(tInstructor("uploadSuccessToast"));
    setTimeout(() => setUploadToastMessage(null), 3500);
  };

  const handleClearFilters = () => {
    setSearchQuery("");
    setSelectedCourse("all");
    setCurrentPage(1);
  };

  const activeCourseOption = MOCK_STUDENT_COURSES_FILTER.find(
    (c) => c.id === selectedCourse,
  );

  return (
    <div
      id="student-resources-catalog-top"
      className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}
    >
      {/* 1. Header Row (Exact match to Courses Page heading size, weight & typography) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {allowUpload ? tInstructor("heading") : t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {allowUpload ? tInstructor("description") : t("description")}
          </p>
        </div>

        {allowUpload && (
          <Button
            type="button"
            variant="primary"
            onClick={handleOpenUploadModal}
            className="h-9 rounded-[9px] border border-white px-3.5 font-plus-jakarta-sans text-xs font-bold shadow-none gap-1.5 self-end sm:self-auto shrink-0"
          >
            <Upload className="size-3.5 shrink-0" aria-hidden="true" />
            <span>{tInstructor("uploadResources")}</span>
          </Button>
        )}
      </div>

      {/* 2. Search & Course Filter Container */}
      <div className="flex w-full flex-col items-stretch gap-3 rounded-[15px] bg-white p-3.5 outline outline-1 outline-[#E8E6E2] -outline-offset-1 sm:flex-row sm:items-end sm:gap-2.5">
        {/* Search Input Field */}
        <div className="flex h-[42px] w-full min-w-0 shrink-0 items-center gap-2 rounded-[11px] bg-white px-3 outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-all focus-within:outline-[#FD640F] sm:flex-1">
          <Search className="size-4 shrink-0 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            className="font-plus-jakarta-sans w-full bg-transparent text-sm text-[#121212] placeholder:text-neutral-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="text-neutral-400 hover:text-neutral-700"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Course Filter Dropdown */}
        <div className="relative flex flex-col gap-1">
          <span className="font-plus-jakarta-sans px-1 text-[8px] font-extrabold uppercase tracking-wider text-[#888888]">
            {t("courseLabel")}
          </span>

          <div className="relative">
            <button
              type="button"
              onClick={() => setIsDropdownOpen((prev) => !prev)}
              className="inline-flex h-[42px] w-full min-w-[200px] cursor-pointer items-center justify-between rounded-[10px] bg-white px-3 font-plus-jakarta-sans text-sm font-normal text-[#121212] outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-colors hover:border-neutral-300 sm:w-[240px]"
            >
              <span className="truncate">
                {isBangla && activeCourseOption?.labelBn
                  ? activeCourseOption.labelBn
                  : activeCourseOption?.label || t("allCourses")}
              </span>
              <ChevronDown
                className={cn(
                  "size-4 shrink-0 text-neutral-500 transition-transform duration-200",
                  isDropdownOpen && "rotate-180",
                )}
              />
            </button>

            {/* Dropdown Menu */}
            {isDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setIsDropdownOpen(false)}
                />
                <div className="absolute right-0 top-full z-40 mt-1.5 w-full rounded-[12px] border border-neutral-200 bg-white py-1.5 shadow-lg">
                  {MOCK_STUDENT_COURSES_FILTER.map((course) => {
                    const isSelected = selectedCourse === course.id;
                    return (
                      <button
                        key={course.id}
                        type="button"
                        onClick={() => {
                          setSelectedCourse(course.id);
                          setCurrentPage(1);
                          setIsDropdownOpen(false);
                        }}
                        className={cn(
                          "flex w-full cursor-pointer items-center justify-between px-3.5 py-2 text-left font-plus-jakarta-sans text-xs transition-colors hover:bg-neutral-50 sm:text-sm",
                          isSelected
                            ? "bg-[#FD640F]/10 font-bold text-[#FD640F]"
                            : "text-[#121212]",
                        )}
                      >
                        <span className="truncate">
                          {isBangla && course.labelBn ? course.labelBn : course.label}
                        </span>
                        {isSelected && <CheckCircle2 className="size-4 shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* 3. Resources Cards Grid (Exact 4-column layout matching Figma & Screenshot) */}
      {filteredResources.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-7 lg:gap-[30px] xl:gap-[34px]">
            {paginatedResources.map((resource) => (
              <StudentResourceCard
                key={resource.id}
                resource={resource}
                onView={(res) => setActivePreviewResource(res)}
                onDownload={handleDownload}
              />
            ))}
          </div>

          {/* 4. Bottom Pagination (After 12 cards, matches Figma pagination specification) */}
          {totalPages > 1 && (
            <div className="mt-4 flex w-full justify-center pt-2 sm:mt-6 sm:pt-4">
              <Pagination
                page={safeCurrentPage}
                totalPages={totalPages}
                scrollToId="student-resources-catalog-top"
                onPageChange={(page) => setCurrentPage(page)}
              />
            </div>
          )}
        </>
      ) : (
        /* Empty State */
        <div className="flex w-full flex-col items-center justify-center rounded-[20px] border border-dashed border-neutral-300 bg-white p-12 text-center shadow-xs sm:p-16">
          <div className="flex size-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            <Search className="size-7" />
          </div>
          <h3 className="font-manrope mt-4 text-base font-bold text-neutral-900 sm:text-lg">
            {t("emptyTitle")}
          </h3>
          <p className="font-plus-jakarta-sans mt-1 max-w-md text-xs text-neutral-500 sm:text-sm">
            {t("emptyDescription")}
          </p>
          <button
            type="button"
            onClick={handleClearFilters}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-[8px] bg-[#FD640F] px-4 py-2 font-manrope text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#e05508] sm:text-sm"
          >
            <RotateCcw className="size-3.5" />
            <span>{t("clearFilters")}</span>
          </button>
        </div>
      )}

      {/* 4. Interactive Resource Preview Modal */}
      {activePreviewResource && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
        >
          <div className="relative flex w-full max-w-xl flex-col rounded-[20px] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between border-b border-neutral-200 pb-4">
              <div className="flex items-center gap-3">
                <div className="flex size-10 items-center justify-center rounded-[10px] bg-[#FFE9E8] text-[#E4493D]">
                  <FileText className="size-5" />
                </div>
                <div>
                  <h3 className="font-manrope text-base font-bold text-[#121212] sm:text-lg">
                    {activePreviewResource.title}
                  </h3>
                  <p className="font-plus-jakarta-sans text-xs text-neutral-500">
                    {activePreviewResource.courseName} • {activePreviewResource.moduleAndLesson}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActivePreviewResource(null)}
                className="rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                aria-label="Close modal"
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Document Preview Placeholder Surface */}
            <div className="my-6 flex flex-col items-center justify-center rounded-[14px] border border-dashed border-neutral-300 bg-[#FAF8F5] p-8 text-center sm:p-12">
              <FileText className="size-14 text-neutral-400" />
              <h4 className="font-manrope mt-3 text-sm font-bold text-neutral-800 sm:text-base">
                {activePreviewResource.title}
              </h4>
              <p className="font-plus-jakarta-sans mt-1 text-xs text-neutral-500">
                Format: <span className="font-bold text-neutral-700">{activePreviewResource.format}</span> | Size:{" "}
                <span className="font-bold text-neutral-700">{activePreviewResource.fileSize}</span> | Uploaded:{" "}
                <span className="font-bold text-neutral-700">{activePreviewResource.uploadedDate}</span>
              </p>
              <span className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1 font-manrope text-xs font-semibold text-emerald-800">
                <CheckCircle2 className="size-3.5" />
                <span>Verified Official Course Material</span>
              </span>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setActivePreviewResource(null)}
                className="rounded-[10px] border border-neutral-300 bg-white px-4 py-2 font-manrope text-xs font-semibold text-neutral-700 hover:bg-neutral-50 sm:text-sm"
              >
                {t("close")}
              </button>
              <button
                type="button"
                onClick={() => {
                  handleDownload(activePreviewResource);
                  setActivePreviewResource(null);
                }}
                className="inline-flex items-center gap-2 rounded-[10px] bg-[#FD640F] px-5 py-2 font-manrope text-xs font-semibold text-white shadow-xs hover:bg-[#e05508] sm:text-sm"
              >
                <Download className="size-4" />
                <span>{t("download")}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 5. Download Confirmation Notification Toast */}
      {downloadToastResource && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[12px] bg-[#121212] px-5 py-3.5 text-white shadow-xl animate-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-5 text-emerald-400 shrink-0" />
          <div className="flex flex-col">
            <span className="font-manrope text-xs font-bold text-white sm:text-sm">
              Downloading Resource
            </span>
            <span className="font-plus-jakarta-sans truncate max-w-xs text-[11px] text-neutral-300">
              {downloadToastResource}
            </span>
          </div>
        </div>
      )}

      {/* 6. Upload Resource Modal & Confirmation Toast (Instructor Mode) */}
      {allowUpload && isUploadModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="upload-resource-modal-title"
          onClick={() => setIsUploadModalOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-[520px] flex-col gap-5 rounded-[16px] border border-[#E9E9EC] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="upload-resource-modal-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
                >
                  {tInstructor("modal.title")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
                  {tInstructor("modal.subtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsUploadModalOpen(false)}
                aria-label={tInstructor("modal.cancel")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] bg-[#F7F7F5] text-[#121212] transition-colors hover:bg-neutral-200"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitUpload} className="flex flex-col gap-3.5 sm:gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="upload-resource-title"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {tInstructor("modal.resourceTitleLabel")}
                </label>
                <input
                  id="upload-resource-title"
                  type="text"
                  value={uploadTitle}
                  onChange={(e) => setUploadTitle(e.target.value)}
                  placeholder={tInstructor("modal.resourceTitlePlaceholder")}
                  className="h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="upload-resource-course"
                    className="text-xs font-semibold text-[#121212]"
                  >
                    {tInstructor("modal.courseLabel")}
                  </label>
                  <div className="relative">
                    <select
                      id="upload-resource-course"
                      value={uploadCourseSlug}
                      onChange={(e) => setUploadCourseSlug(e.target.value)}
                      className="h-10 sm:h-[42px] w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                    >
                      {uploadCourseOptions.map((course) => (
                        <option key={course.id} value={course.id}>
                          {isBangla && course.labelBn ? course.labelBn : course.label}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#121212]"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="upload-resource-module"
                    className="text-xs font-semibold text-[#121212]"
                  >
                    {tInstructor("modal.moduleLessonLabel")}
                  </label>
                  <input
                    id="upload-resource-module"
                    type="text"
                    value={uploadModuleLesson}
                    onChange={(e) => setUploadModuleLesson(e.target.value)}
                    placeholder={tInstructor("modal.moduleLessonPlaceholder")}
                    className="h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#121212]">
                  {tInstructor("modal.fileLabel")}
                </span>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) handleFileSelected(file);
                  }}
                  className="flex flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-[#E9E9EC] bg-[#FAF8F5] p-5 text-center transition-colors hover:border-[#FD640F]/50"
                >
                  <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-[#FFF2EB] text-[#FD640F]">
                    <UploadCloud className="size-5" aria-hidden="true" />
                  </div>
                  <p className="font-manrope text-xs sm:text-sm font-bold text-[#121212]">
                    {tInstructor("modal.dragDropTitle")}
                  </p>
                  <p className="font-plus-jakarta-sans mt-0.5 text-[11px] text-[#6D6F78]">
                    {tInstructor("modal.orBrowse")} · {tInstructor("modal.supportedFormats")}
                  </p>

                  {uploadFileName && (
                    <div className="mt-2.5 inline-flex items-center gap-1.5 rounded-md bg-[#EAF8F1] px-2.5 py-1 text-xs font-medium text-[#16845B]">
                      <Check className="size-3.5 shrink-0" />
                      <span className="max-w-[260px] truncate">{uploadFileName}</span>
                    </div>
                  )}

                  <label className="mt-3 inline-flex h-8 cursor-pointer items-center justify-center rounded-[8px] border border-[#E9E9EC] bg-white px-3.5 font-plus-jakarta-sans text-xs font-semibold text-[#121212] shadow-2xs transition-colors hover:bg-neutral-50">
                    {tInstructor("modal.browseBtn")}
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,.ppt,.pptx,.xls,.xlsx,.zip,.fig,.png,.jpg"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileSelected(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              <div className="mt-1 flex items-center justify-end gap-2.5 border-t border-[#E9E9EC] pt-4">
                <button
                  type="button"
                  onClick={() => setIsUploadModalOpen(false)}
                  className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
                >
                  {tInstructor("modal.cancel")}
                </button>
                <Button
                  type="submit"
                  variant="primary"
                  className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none"
                >
                  {tInstructor("modal.submit")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {uploadToastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{uploadToastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default StudentResourcesView;

