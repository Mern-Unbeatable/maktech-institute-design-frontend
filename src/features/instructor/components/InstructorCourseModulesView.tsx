"use client";

import {
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Copy,
  FileText,
  FolderGit2,
  Share2,
  Upload,
  Video,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { MOCK_INSTRUCTOR_COURSE_MODULES } from "../mocks/instructorCourseModulesMockData";
import type {
  InstructorCourseModuleDto,
  InstructorCourseModulesPageDataDto,
  InstructorModuleItemDto,
} from "../types";

export interface InstructorCourseModulesViewProps {
  initialData?: InstructorCourseModulesPageDataDto;
  className?: string;
}

export function InstructorCourseModulesView({
  initialData,
  className,
}: InstructorCourseModulesViewProps) {
  const t = useTranslations("instructorCourseModules");
  const locale = useLocale();
  const isBangla = locale === "bn";

  // Defensive data fallback
  const data = useMemo(() => {
    return initialData ?? MOCK_INSTRUCTOR_COURSE_MODULES;
  }, [initialData]);

  // Accordion state: defaults to first module open
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(
    () => data.modules[0]?.id ?? "module-01",
  );

  // Modal states
  const [activeUploadItem, setActiveUploadItem] =
    useState<InstructorModuleItemDto | null>(null);
  const [activeShareItem, setActiveShareItem] =
    useState<InstructorModuleItemDto | null>(null);

  // Form states for modals
  const [meetingUrlInput, setMeetingUrlInput] = useState<string>("");
  const [selectedFileName, setSelectedFileName] = useState<string>("");
  const [uploadNotes, setUploadNotes] = useState<string>("");
  const [isCopied, setIsCopied] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const toggleModule = (id: string) => {
    setExpandedModuleId((prev) => (prev === id ? null : id));
  };

  // Open Upload modal
  const handleOpenUpload = (item: InstructorModuleItemDto) => {
    setActiveUploadItem(item);
    setSelectedFileName("");
    setUploadNotes("");
  };

  // Open Share Link modal
  const handleOpenShare = (item: InstructorModuleItemDto) => {
    setActiveShareItem(item);
    setMeetingUrlInput(item.meetingUrl ?? "https://meet.google.com/mak-inst-live");
    setIsCopied(false);
  };

  const handleCopyMeetingUrl = async () => {
    try {
      await navigator.clipboard.writeText(meetingUrlInput);
      setIsCopied(true);
      showToast(t("modal.linkCopiedToast"));
      setTimeout(() => setIsCopied(false), 2000);
    } catch {
      showToast(t("modal.linkCopiedToast"));
    }
  };

  const handleSaveMeetingUrl = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(t("modal.linkUpdatedToast"));
    setActiveShareItem(null);
  };

  const handleSubmitUpload = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(t("modal.uploadSuccessToast"));
    setActiveUploadItem(null);
  };

  // Bengali numeral conversion
  const formatNumber = (num: number) => {
    if (!isBangla) return num.toString();
    const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return num
      .toString()
      .split("")
      .map((d) => banglaDigits[parseInt(d, 10)] ?? d)
      .join("");
  };

  const renderContentIcon = (item: InstructorModuleItemDto) => {
    switch (item.type) {
      case "live_class":
        return (
          <div className="flex shrink-0 items-center gap-1 rounded-[6px] border border-red-500/30 bg-red-500/10 px-2 py-1 text-red-600">
            <Video className="size-4 text-red-600" />
            <span className="font-manrope text-[11px] font-black tracking-wider uppercase">
              LIVE
            </span>
          </div>
        );
      case "resources":
        return (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-neutral-300 bg-white text-neutral-700 shadow-2xs">
            <FileText className="size-4.5" />
          </div>
        );
      case "assignment":
        return (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-neutral-300 bg-white text-neutral-700 shadow-2xs">
            <FolderGit2 className="size-4.5" />
          </div>
        );
      case "quiz":
        return (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-neutral-300 bg-white text-neutral-700 shadow-2xs">
            <Award className="size-4.5" />
          </div>
        );
      default:
        return (
          <div className="flex size-9 shrink-0 items-center justify-center rounded-[8px] border border-neutral-300 bg-white text-neutral-700 shadow-2xs">
            <FileText className="size-4.5" />
          </div>
        );
    }
  };

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans relative", className)}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 text-[#00A74B] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Top Navigation: Back Link */}
      <div>
        <Link
          href="/instructor/dashboard/courses"
          className="inline-flex items-center gap-1.5 font-manrope text-sm font-medium text-neutral-700 transition-colors hover:text-[#FD640F]"
        >
          <ChevronLeft className="size-4" />
          <span>{t("back")}</span>
        </Link>
      </div>

      {/* 2. Course Module Summary Header */}
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          {t("summaryHeading", {
            modules: formatNumber(data.modulesCount),
            classes: formatNumber(data.classesCount),
          })}
        </h1>
        <p className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-600 mt-0.5">
          {t("summaryMeta", {
            projects: formatNumber(data.projectsCount),
            resources: formatNumber(data.resourcesCount),
          })}
        </p>
      </div>

      {/* 3. Modules Stack (Accordion Cards) */}
      <div className="flex flex-col gap-3.5 sm:gap-4">
        {data.modules.map((module: InstructorCourseModuleDto) => {
          const isExpanded = expandedModuleId === module.id;

          return isExpanded ? (
            /* Expanded Module View matching Figma Spec */
            <div
              key={module.id}
              className="flex w-full flex-col overflow-hidden rounded-[20px] sm:rounded-[22px] border border-[#E6E9EE] bg-[#F3F0EC] p-4 sm:p-6 shadow-xs gap-5 transition-all"
            >
              {/* Header Bar */}
              <button
                type="button"
                onClick={() => toggleModule(module.id)}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[#DEDEDE] pb-4 sm:pb-5 text-left"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4 pr-2">
                  <div className="flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-[12px] bg-[#121417] font-inter text-base font-bold text-white">
                    {module.number}
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col">
                    <h2 className="font-manrope text-base sm:text-lg font-semibold text-[#101828] truncate">
                      {isBangla && module.titleBn ? module.titleBn : module.title}
                    </h2>
                    <div className="font-plus-jakarta-sans mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-neutral-600">
                      <span>{t("classesCount", { count: module.classesCount })}</span>
                      <span>·</span>
                      <span>{t("projectsCount", { count: module.projectsCount })}</span>
                      <span>·</span>
                      <span>{t("resourcesCount", { count: module.resourcesCount })}</span>
                      {module.quizCount && (
                        <>
                          <span>·</span>
                          <span>{t("quizCount", { count: module.quizCount })}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex size-8 shrink-0 items-center justify-center text-neutral-500 hover:text-neutral-900 transition-colors">
                  <ChevronUp className="size-5" />
                </div>
              </button>

              {/* Items List inside Module */}
              <div className="flex flex-col gap-4">
                {module.items && module.items.length > 0 ? (
                  module.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between border-b border-[#DEDEDE] pb-3.5 sm:pb-4 last:border-b-0 last:pb-0"
                    >
                      {/* Left: Checkmark + Content Icon + Badges + Title */}
                      <div className="flex min-w-0 flex-1 items-center gap-2.5 sm:gap-3.5">
                        {/* Completed Checkmark */}
                        <div
                          className={cn(
                            "flex size-5 sm:size-6 shrink-0 items-center justify-center rounded-full",
                            item.completed
                              ? "bg-[#009E1D] text-white"
                              : "border border-neutral-300 bg-white text-transparent",
                          )}
                        >
                          <Check className="size-3 sm:size-3.5 stroke-[3]" />
                        </div>

                        {/* Visual Content Type Icon (Live badge, Document, Folder, Ribbon) */}
                        <div className="shrink-0">{renderContentIcon(item)}</div>

                        {/* Badges + Item Title */}
                        <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden">
                          {/* Badges Row */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-[4px] bg-[#FFF3EB] px-2 py-0.5 font-manrope text-[11px] font-semibold text-[#A9440D] border border-orange-200/60 shrink-0">
                              {isBangla && item.badgeLabelBn
                                ? item.badgeLabelBn
                                : item.badgeLabel}
                            </span>
                            <span className="rounded-[4px] bg-[#292522] px-2 py-0.5 font-manrope text-[11px] font-medium text-white shrink-0">
                              {isBangla && item.dateTextBn
                                ? item.dateTextBn
                                : item.dateText}
                            </span>
                            {item.completed && (
                              <span className="rounded-[4px] bg-[#009E1D] px-2 py-0.5 font-manrope text-[11px] font-semibold text-white shrink-0">
                                {t("completed")}
                              </span>
                            )}
                          </div>

                          {/* Title */}
                          <h3 className="font-manrope text-sm sm:text-base font-semibold text-[#101828] break-words">
                            {isBangla && item.titleBn ? item.titleBn : item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Right: Instructor Action CTA */}
                      <div className="shrink-0 self-end sm:self-center pl-8 sm:pl-0">
                        {item.actionType === "upload_record" ? (
                          <button
                            type="button"
                            onClick={() => handleOpenUpload(item)}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <Upload className="size-4" />
                            <span>{t("uploadRecord")}</span>
                          </button>
                        ) : item.actionType === "share_link" ? (
                          <button
                            type="button"
                            onClick={() => handleOpenShare(item)}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <Share2 className="size-4" />
                            <span>{t("shareLink")}</span>
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleOpenUpload(item)}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <Upload className="size-4" />
                            <span>{t("upload")}</span>
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="py-4 text-center font-plus-jakarta-sans text-xs text-neutral-500">
                    No classes available.
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Collapsed Module View matching Figma Spec */
            <button
              key={module.id}
              type="button"
              onClick={() => toggleModule(module.id)}
              className="group flex w-full cursor-pointer items-center justify-between rounded-[16px] sm:rounded-[18px] border border-[#E6E9EE] bg-[#F3F0EC] p-3.5 sm:p-5 shadow-2xs transition-all hover:border-neutral-300 hover:bg-[#ebe7e2] active:scale-[0.99]"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4 pr-2">
                <div className="flex size-10 sm:size-11 shrink-0 items-center justify-center rounded-[10px] bg-[#FAF8F5] border border-neutral-300/60 font-inter text-sm sm:text-base font-bold text-neutral-800">
                  {module.number}
                </div>
                <div className="flex min-w-0 flex-1 flex-col text-left">
                  <h2 className="font-manrope text-sm sm:text-base font-semibold text-[#101828] group-hover:text-[#FD640F] transition-colors truncate">
                    {isBangla && module.titleBn ? module.titleBn : module.title}
                  </h2>
                  <div className="font-plus-jakarta-sans mt-0.5 flex flex-wrap items-center gap-1.5 text-xs text-neutral-600">
                    <span>{t("classesCount", { count: module.classesCount })}</span>
                    <span>·</span>
                    <span>{t("projectsCount", { count: module.projectsCount })}</span>
                    <span>·</span>
                    <span>{t("resourcesCount", { count: module.resourcesCount })}</span>
                  </div>
                </div>
              </div>

              <div className="flex shrink-0 items-center justify-center text-neutral-400 group-hover:text-neutral-800 transition-colors">
                <ChevronRight className="size-4 sm:size-5" />
              </div>
            </button>
          );
        })}
      </div>

      {/* 4. Upload Content Modal Dialog */}
      {activeUploadItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="fixed inset-0"
            onClick={() => setActiveUploadItem(null)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-[20px] border border-neutral-200 bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setActiveUploadItem(null)}
              className="absolute right-4 top-4 flex size-8 cursor-pointer items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
            >
              <X className="size-4.5" />
            </button>

            <div className="flex flex-col gap-1 pr-6">
              <h3 className="font-manrope text-lg font-bold text-neutral-900">
                {activeUploadItem.actionType === "upload_record"
                  ? t("modal.uploadRecordingTitle")
                  : activeUploadItem.type === "assignment"
                    ? t("modal.uploadAssignmentTitle")
                    : activeUploadItem.type === "quiz"
                      ? t("modal.uploadQuizTitle")
                      : t("modal.uploadResourceTitle")}
              </h3>
              <p className="font-plus-jakarta-sans text-xs text-neutral-500 truncate">
                {isBangla && activeUploadItem.titleBn
                  ? activeUploadItem.titleBn
                  : activeUploadItem.title}
              </p>
            </div>

            <form onSubmit={handleSubmitUpload} className="mt-5 flex flex-col gap-4">
              {/* File Dropzone */}
              <div className="flex flex-col gap-1.5">
                <label className="font-plus-jakarta-sans text-xs font-semibold text-neutral-700">
                  {t("modal.chooseFile")}
                </label>
                <label className="flex flex-col items-center justify-center rounded-[12px] border-2 border-dashed border-neutral-300 bg-[#FAF8F5] p-6 text-center cursor-pointer hover:border-[#FD640F] hover:bg-[#FFF8F3] transition-colors">
                  <Upload className="size-7 text-[#FD640F] mb-2" />
                  <span className="font-plus-jakarta-sans text-xs font-medium text-neutral-700">
                    {selectedFileName || t("modal.dropzone")}
                  </span>
                  <input
                    type="file"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (file) {
                        setSelectedFileName(file.name);
                      }
                    }}
                  />
                </label>
              </div>

              {/* Notes Input */}
              <div className="flex flex-col gap-1.5">
                <label className="font-plus-jakarta-sans text-xs font-semibold text-neutral-700">
                  {t("modal.notesLabel")}
                </label>
                <textarea
                  value={uploadNotes}
                  onChange={(e) => setUploadNotes(e.target.value)}
                  placeholder={t("modal.notesPlaceholder")}
                  rows={3}
                  className="w-full rounded-[10px] border border-neutral-300 p-2.5 font-plus-jakarta-sans text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              {/* Action Buttons */}
              <div className="mt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveUploadItem(null)}
                  className="rounded-[8px] border border-neutral-300 bg-white px-4 py-2 font-plus-jakarta-sans text-xs font-medium text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  {t("modal.cancel")}
                </button>
                <button
                  type="submit"
                  className="rounded-[8px] bg-[#121212] px-5 py-2 font-plus-jakarta-sans text-xs font-medium text-white hover:bg-neutral-800 transition-colors cursor-pointer shadow-xs"
                >
                  {t("modal.submitUpload")}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 5. Share Meeting Link Modal Dialog */}
      {activeShareItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div
            className="fixed inset-0"
            onClick={() => setActiveShareItem(null)}
          />
          <div className="relative z-10 w-full max-w-lg rounded-[20px] border border-neutral-200 bg-white p-6 sm:p-7 shadow-2xl animate-in zoom-in-95 duration-200">
            <button
              type="button"
              onClick={() => setActiveShareItem(null)}
              className="absolute right-4 top-4 flex size-8 cursor-pointer items-center justify-center rounded-full text-neutral-500 hover:bg-neutral-100 hover:text-neutral-900 transition-colors"
            >
              <X className="size-4.5" />
            </button>

            <div className="flex flex-col gap-1 pr-6">
              <h3 className="font-manrope text-lg font-bold text-neutral-900">
                {t("modal.meetingLinkTitle")}
              </h3>
              <p className="font-plus-jakarta-sans text-xs text-neutral-500 truncate">
                {isBangla && activeShareItem.titleBn
                  ? activeShareItem.titleBn
                  : activeShareItem.title}
              </p>
            </div>

            <form onSubmit={handleSaveMeetingUrl} className="mt-5 flex flex-col gap-4">
              <div className="flex flex-col gap-1.5">
                <label className="font-plus-jakarta-sans text-xs font-semibold text-neutral-700">
                  {t("modal.meetingUrlLabel")}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="url"
                    value={meetingUrlInput}
                    onChange={(e) => setMeetingUrlInput(e.target.value)}
                    placeholder={t("modal.meetingUrlPlaceholder")}
                    required
                    className="flex-1 rounded-[10px] border border-neutral-300 px-3 py-2 font-plus-jakarta-sans text-xs text-neutral-900 placeholder:text-neutral-400 focus:border-[#FD640F] focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleCopyMeetingUrl}
                    className="inline-flex items-center gap-1.5 rounded-[10px] border border-[#E9E9EC] bg-[#FAF8F5] px-3 py-2 font-plus-jakarta-sans text-xs font-medium text-neutral-700 hover:bg-neutral-100 transition-colors cursor-pointer shrink-0"
                  >
                    <Copy className="size-3.5" />
                    <span>{isCopied ? t("modal.copied") : t("modal.copyLink")}</span>
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-2 flex items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => setActiveShareItem(null)}
                  className="rounded-[8px] border border-neutral-300 bg-white px-4 py-2 font-plus-jakarta-sans text-xs font-medium text-neutral-700 hover:bg-neutral-50 transition-colors cursor-pointer"
                >
                  {t("modal.cancel")}
                </button>
                <button
                  type="submit"
                  className="rounded-[8px] bg-[#121212] px-5 py-2 font-plus-jakarta-sans text-xs font-medium text-white hover:bg-neutral-800 transition-colors cursor-pointer shadow-xs"
                >
                  Save & Update
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorCourseModulesView;
