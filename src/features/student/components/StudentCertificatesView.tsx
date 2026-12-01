"use client";

import {
  Award,
  Check,
  CheckCircle2,
  ChevronDown,
  Copy,
  Download,
  ExternalLink,
  RotateCcw,
  ShieldCheck,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import {
  MOCK_CERTIFICATES_COURSES_FILTER,
  MOCK_STUDENT_CERTIFICATES,
} from "../mocks/studentCertificatesMockData";
import type { StudentCertificateDto } from "../types";
import { StudentCertificateCard } from "./StudentCertificateCard";

export interface StudentCertificatesViewProps {
  initialCertificates?: StudentCertificateDto[];
  className?: string;
}

export function StudentCertificatesView({
  initialCertificates = MOCK_STUDENT_CERTIFICATES,
  className,
}: StudentCertificatesViewProps) {
  const t = useTranslations("studentLearning.certificates");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const ITEMS_PER_PAGE = 6;
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCourse, setSelectedCourse] = useState("all");
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [activePreviewCertificate, setActivePreviewCertificate] =
    useState<StudentCertificateDto | null>(null);
  const [downloadToastId, setDownloadToastId] = useState<string | null>(null);
  const [isIdCopied, setIsIdCopied] = useState(false);

  // Filter certificates by selected course
  const filteredCertificates = useMemo(() => {
    if (selectedCourse === "all") return initialCertificates;
    return initialCertificates.filter((cert) => cert.courseSlug === selectedCourse);
  }, [initialCertificates, selectedCourse]);

  const totalPages = Math.ceil(filteredCertificates.length / ITEMS_PER_PAGE);
  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

  // Paginated slice: shows at most 6 certificate cards per page
  const paginatedCertificates = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredCertificates.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredCertificates, safeCurrentPage]);

  const handleDownload = (cert: StudentCertificateDto) => {
    setDownloadToastId(cert.certificateId);
    setTimeout(() => {
      setDownloadToastId(null);
    }, 3500);
  };

  const handleCopyId = (id: string) => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(id);
      setIsIdCopied(true);
      setTimeout(() => setIsIdCopied(false), 2500);
    }
  };

  const activeCourseOption = MOCK_CERTIFICATES_COURSES_FILTER.find(
    (c) => c.id === selectedCourse,
  );

  return (
    <div
      id="student-certificates-catalog-top"
      className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}
    >
      {/* 1. Header Row (Consistent typography matching My Courses and Resources pages) */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {t("description")}
          </p>
        </div>

        {/* Course Filter Dropdown */}
        <div className="relative">
          <button
            type="button"
            onClick={() => setIsDropdownOpen((prev) => !prev)}
            className="inline-flex h-[42px] w-full min-w-[180px] cursor-pointer items-center justify-between rounded-[10px] bg-white px-3 font-plus-jakarta-sans text-sm font-normal text-[#121212] outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-colors hover:border-neutral-300 sm:w-[240px]"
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
                {MOCK_CERTIFICATES_COURSES_FILTER.map((course) => {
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

      {/* 2. Certificates Grid (3-column responsive grid matching exact Figma layout) */}
      {filteredCertificates.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 lg:gap-6 xl:gap-[20px]">
            {paginatedCertificates.map((cert) => (
              <StudentCertificateCard
                key={cert.id}
                certificate={cert}
                onView={(c) => setActivePreviewCertificate(c)}
                onDownload={handleDownload}
              />
            ))}
          </div>

          {/* Bottom Pagination (Rendered after 6 items) */}
          {totalPages > 1 && (
            <div className="mt-4 flex w-full justify-center pt-2 sm:mt-6 sm:pt-4">
              <Pagination
                page={safeCurrentPage}
                totalPages={totalPages}
                scrollToId="student-certificates-catalog-top"
                onPageChange={(page) => setCurrentPage(page)}
              />
            </div>
          )}
        </>
      ) : (
        /* Empty State */
        <div className="flex w-full flex-col items-center justify-center rounded-[20px] border border-dashed border-neutral-300 bg-white p-12 text-center shadow-xs sm:p-16">
          <div className="flex size-14 items-center justify-center rounded-full bg-neutral-100 text-neutral-400">
            <Award className="size-7" />
          </div>
          <h3 className="font-manrope mt-4 text-base font-bold text-neutral-900 sm:text-lg">
            {t("emptyTitle")}
          </h3>
          <p className="font-plus-jakarta-sans mt-1 max-w-md text-xs text-neutral-500 sm:text-sm">
            {t("emptyDescription")}
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCourse("all");
              setCurrentPage(1);
            }}
            className="mt-5 inline-flex cursor-pointer items-center gap-2 rounded-[8px] bg-[#FD640F] px-4 py-2 font-manrope text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#e05508] sm:text-sm"
          >
            <RotateCcw className="size-3.5" />
            <span>{t("clearFilter")}</span>
          </button>
        </div>
      )}

      {/* 3. Full-Screen Interactive Certificate Preview Modal */}
      {activePreviewCertificate && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-3 sm:p-5 backdrop-blur-xs animate-in fade-in"
        >
          <div className="relative flex max-h-[95vh] w-full max-w-2xl flex-col overflow-y-auto rounded-[22px] bg-white p-5 shadow-2xl sm:p-7">
            {/* Modal Top Bar */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3.5">
              <div className="flex items-center gap-2.5">
                <div className="flex size-9 items-center justify-center rounded-[10px] bg-[#E7F7F0] text-[#0E7750]">
                  <ShieldCheck className="size-5" />
                </div>
                <div>
                  <h3 className="font-manrope text-base font-bold text-[#121212] sm:text-lg">
                    {t("completionTitle")}
                  </h3>
                  <p className="font-plus-jakarta-sans text-xs text-neutral-500">
                    {t("certificateId", { id: activePreviewCertificate.certificateId })}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setActivePreviewCertificate(null)}
                className="cursor-pointer rounded-lg p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700"
                aria-label={t("close")}
              >
                <X className="size-5" />
              </button>
            </div>

            {/* High-Resolution Diploma Canvas */}
            <div className="my-5 rounded-[16px] bg-[#181818] p-4 sm:p-6 shadow-md">
              <div
                style={{
                  background:
                    "radial-gradient(ellipse 70.71% 70.71% at 50% 50%, #F5DFBD 0%, rgba(245, 223, 189, 0.2) 100%), #FFFAF2",
                }}
                className="flex flex-col items-center justify-between p-6 text-center select-none outline outline-4 outline-[#D7A34B] -outline-offset-4 sm:p-8"
              >
                <div className="flex flex-col items-center">
                  <div className="flex size-8 items-center justify-center text-[#FD640F]">
                    <Award className="size-7 stroke-[2]" />
                  </div>
                  <span className="font-plus-jakarta-sans mt-1 text-[11px] font-bold tracking-[2.5px] text-[#888888] uppercase sm:text-xs">
                    {t("academyName")}
                  </span>
                </div>

                <h2 className="font-serif mt-3 text-2xl font-normal leading-tight text-[#121212] sm:text-3xl">
                  {t("completionTitle")}
                </h2>

                <p className="font-plus-jakarta-sans mt-3 text-xs text-[#888888]">
                  {t("proudlyPresented")}
                </p>

                <p className="font-serif mt-1 text-2xl font-medium text-[#121212] sm:text-3xl">
                  {activePreviewCertificate.studentName}
                </p>

                <p className="font-plus-jakarta-sans mt-2 text-xs text-[#888888]">
                  {t("successfullyCompleting")}
                </p>

                <p className="font-manrope mt-1 text-base font-bold text-[#9D5C20] sm:text-lg">
                  {activePreviewCertificate.courseTitle}
                </p>

                {/* Signatures & Seal */}
                <div className="mt-8 flex w-full items-end justify-between border-t border-[#D7A34B]/40 pt-4 text-xs">
                  <div className="text-center">
                    <span className="font-plus-jakarta-sans block font-bold text-[#121212]">
                      {activePreviewCertificate.leadInstructor}
                    </span>
                    <span className="font-plus-jakarta-sans text-[10px] text-[#888888]">
                      {activePreviewCertificate.instructorRole || t("leadInstructor")}
                    </span>
                  </div>

                  <div className="flex size-9 items-center justify-center rounded-full bg-[#D7A34B]/20 text-[#9D5C20]">
                    <ShieldCheck className="size-5 stroke-[2]" />
                  </div>

                  <div className="text-center">
                    <span className="font-plus-jakarta-sans block font-bold text-[#121212]">
                      {activePreviewCertificate.issueDate}
                    </span>
                    <span className="font-plus-jakarta-sans text-[10px] text-[#888888]">
                      {t("dateIssued")}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyId(activePreviewCertificate.certificateId)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[10px] border border-neutral-300 bg-white px-3.5 py-2 font-manrope text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-50"
                >
                  {isIdCopied ? (
                    <>
                      <Check className="size-3.5 text-emerald-600" />
                      <span className="text-emerald-700">{t("copied")}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="size-3.5" />
                      <span>{t("copyId")}</span>
                    </>
                  )}
                </button>

                <Link
                  href="/certificate/verify"
                  className="inline-flex items-center gap-1.5 rounded-[10px] border border-neutral-300 bg-white px-3.5 py-2 font-manrope text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-brand-action"
                >
                  <ExternalLink className="size-3.5" />
                  <span>{t("verifyOnline")}</span>
                </Link>
              </div>

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setActivePreviewCertificate(null)}
                  className="cursor-pointer rounded-[10px] border border-neutral-300 bg-white px-4 py-2 font-manrope text-xs font-semibold text-neutral-700 hover:bg-neutral-50 sm:text-sm"
                >
                  {t("close")}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    handleDownload(activePreviewCertificate);
                    setActivePreviewCertificate(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#FD640F] px-5 py-2 font-manrope text-xs font-semibold text-white shadow-xs hover:bg-[#e05508] sm:text-sm"
                >
                  <Download className="size-4" />
                  <span>{t("downloadPdf")}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 4. Download Confirmation Toast */}
      {downloadToastId && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 rounded-[12px] bg-[#121212] px-5 py-3.5 text-white shadow-xl animate-in slide-in-from-bottom-3">
          <CheckCircle2 className="size-5 shrink-0 text-emerald-400" />
          <div className="flex flex-col">
            <span className="font-manrope text-xs font-bold text-white sm:text-sm">
              {t("download")}
            </span>
            <span className="font-plus-jakarta-sans truncate max-w-xs text-[11px] text-neutral-300">
              {t("downloadToast", { id: downloadToastId })}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export default StudentCertificatesView;

