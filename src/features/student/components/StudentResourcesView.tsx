"use client";

import {
  CheckCircle2,
  ChevronDown,
  Download,
  FileText,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { cn } from "@/lib/utils/cn";

import {
  MOCK_STUDENT_COURSES_FILTER,
  MOCK_STUDENT_RESOURCES,
} from "../mocks/studentResourcesMockData";
import type { StudentResourceDto } from "../types";
import { StudentResourceCard } from "./StudentResourceCard";

export interface StudentResourcesViewProps {
  initialResources?: StudentResourceDto[];
  className?: string;
}

export function StudentResourcesView({
  initialResources = MOCK_STUDENT_RESOURCES,
  className,
}: StudentResourcesViewProps) {
  const t = useTranslations("studentLearning.resources");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const ITEMS_PER_PAGE = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activePreviewResource, setActivePreviewResource] =
    useState<StudentResourceDto | null>(null);
  const [downloadToastResource, setDownloadToastResource] = useState<string | null>(null);

  // Filter logic
  const filteredResources = useMemo(() => {
    return initialResources.filter((res) => {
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
  }, [initialResources, selectedCourse, searchQuery]);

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
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {t("description")}
        </p>
      </div>

      {/* 2. Spacious Search & Course Filter Controls (Responsive: stacked on mobile, single row on desktop) */}
      <div className="flex w-full flex-col gap-3 sm:flex-row sm:items-center sm:gap-3.5 pt-1.5 sm:pt-2">
        {/* Search Input Field */}
        <div className="flex h-[52px] min-w-0 flex-1 items-center gap-3.5 rounded-[14px] bg-white px-4.5 border border-[#E8E6E2] shadow-xs transition-all focus-within:border-[#FD640F] focus-within:ring-2 focus-within:ring-[#FD640F]/15">
          <Search className="size-5 shrink-0 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            className="font-plus-jakarta-sans w-full bg-transparent text-[15px] text-[#121212] placeholder:text-neutral-400 placeholder:text-[15px] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="p-1.5 -mr-1 rounded-full text-neutral-400 hover:text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Course Filter Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="inline-flex h-[52px] w-full min-w-[200px] cursor-pointer items-center justify-between rounded-[14px] bg-white px-4.5 font-plus-jakarta-sans text-[15px] font-normal text-[#121212] border border-[#E8E6E2] shadow-xs transition-colors hover:border-neutral-300 sm:w-[240px]"
          >
            <span className="truncate">
              {isBangla && activeCourseOption?.labelBn
                ? activeCourseOption.labelBn
                : activeCourseOption?.label || t("allCourses")}
            </span>
            <ChevronDown
              className={cn(
                "size-4.5 shrink-0 text-neutral-500 transition-transform duration-200",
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
              <div className="absolute right-0 top-full z-40 mt-1.5 w-full sm:w-[260px] rounded-[14px] border border-neutral-200 bg-white py-1.5 shadow-xl animate-in fade-in slide-in-from-top-1">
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
                        "flex w-full cursor-pointer items-center justify-between px-4 py-2.5 text-left font-plus-jakarta-sans text-xs transition-colors hover:bg-neutral-50 sm:text-sm",
                        isSelected
                          ? "bg-[#FFF2EA] font-bold text-[#FD640F]"
                          : "text-[#121212]",
                      )}
                    >
                      <span className="truncate">
                        {isBangla && course.labelBn ? course.labelBn : course.label}
                      </span>
                      {isSelected && (
                        <CheckCircle2 className="size-4 shrink-0 text-[#FD640F]" />
                      )}
                    </button>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>

      {/* Active Filter Clear Helper Strip */}
      {(searchQuery || selectedCourse !== "all") && (
        <div className="flex items-center justify-between px-1 text-xs text-neutral-500 font-plus-jakarta-sans">
          <span>
            {isBangla
              ? `${filteredResources.length}টি রিসোর্স পাওয়া গেছে`
              : `Showing ${filteredResources.length} resources`}
          </span>
          <button
            type="button"
            onClick={handleClearFilters}
            className="inline-flex items-center gap-1 font-semibold text-[#FD640F] hover:underline cursor-pointer"
          >
            <RotateCcw className="size-3" />
            <span>{t("clearFilters")}</span>
          </button>
        </div>
      )}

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
    </div>
  );
}

export default StudentResourcesView;

