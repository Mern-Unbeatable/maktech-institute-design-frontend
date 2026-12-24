"use client";

import {
  Award,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  FileText,
  FolderGit2,
  Share2,
  Upload,
  UploadCloud,
  Video,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import {
  getInstructorCourse,
  instructorCourseApiErrorMessage,
  saveInstructorLessonRecording,
  saveInstructorLessonResources,
  saveInstructorLiveLink,
  uploadInstructorCourseMedia,
} from "../api/instructorCoursesApi";
import type {
  InstructorCourseModuleDto,
  InstructorCourseModulesPageDataDto,
  InstructorModuleItemDto,
} from "../types";

export interface InstructorCourseModulesViewProps {
  initialData?: InstructorCourseModulesPageDataDto;
  /**
   * `instructor` — upload/share manage CTAs + back link (default).
   * `admin` — read-only Class Overview with View CTAs (no back link / upload modals).
   */
  variant?: "instructor" | "admin";
  /** Override back-link visibility. Defaults to true for instructor, false for admin. */
  showBackLink?: boolean;
  className?: string;
}

export function InstructorCourseModulesView({
  initialData,
  variant = "instructor",
  showBackLink,
  className,
}: InstructorCourseModulesViewProps) {
  const t = useTranslations("instructorCourseModules");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const isAdmin = variant === "admin";
  const shouldShowBackLink = showBackLink ?? !isAdmin;

  const [data, setData] = useState<InstructorCourseModulesPageDataDto>(
    () =>
      initialData ?? {
        courseSlug: "",
        courseTitle: "",
        modulesCount: 0,
        classesCount: 0,
        projectsCount: 0,
        resourcesCount: 0,
        modules: [],
      },
  );

  useEffect(() => {
    if (initialData) setData(initialData);
  }, [initialData]);

  // Accordion state: defaults to first module open
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(
    () => data.modules[0]?.id ?? "module-01",
  );

  // Active Modal Type: "recording" (Modal 1) | "live_link" (Modal 2) | "resources" (Modal 3) | null
  type ActiveModalType = "recording" | "live_link" | "resources" | null;
  const [activeModalType, setActiveModalType] = useState<ActiveModalType>(null);
  const [activeModalItem, setActiveModalItem] =
    useState<InstructorModuleItemDto | null>(null);

  // Form states for modals
  const [videoTitle, setVideoTitle] = useState<string>("");
  const [recordingFile, setRecordingFile] = useState<File | null>(null);
  const [liveClassLink, setLiveClassLink] = useState<string>("");
  const [resourcesTitle, setResourcesTitle] = useState<string>("");
  const [resourceFile, setResourceFile] = useState<File | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const recordingFileName = recordingFile?.name ?? "";
  const resourceFileName = resourceFile?.name ?? "";

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const closeModal = () => {
    setActiveModalType(null);
    setActiveModalItem(null);
  };

  // Close modal on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeModal();
      }
    };
    if (activeModalType) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeModalType]);

  const toggleModule = (id: string) => {
    setExpandedModuleId((prev) => (prev === id ? null : id));
  };

  // Open Modal 1: Upload Class Recording
  const handleOpenUploadRecord = (item: InstructorModuleItemDto) => {
    setActiveModalItem(item);
    setVideoTitle(isBangla && item.titleBn ? item.titleBn : item.title);
    setRecordingFile(null);
    setActiveModalType("recording");
  };

  // Open Modal 2: Share Live Class Link
  const handleOpenShareLink = (item: InstructorModuleItemDto) => {
    setActiveModalItem(item);
    setLiveClassLink(item.meetingUrl ?? "");
    setActiveModalType("live_link");
  };

  // Open Modal 3: Share Learning Resources
  const handleOpenUploadResource = (item: InstructorModuleItemDto) => {
    setActiveModalItem(item);
    setResourcesTitle(isBangla && item.titleBn ? item.titleBn : item.title);
    setResourceFile(null);
    setActiveModalType("resources");
  };

  const courseSlug = data.courseSlug ?? "";

  const refreshCourse = async () => {
    setData(await getInstructorCourse(courseSlug));
  };

  const handleSubmitRecording = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalItem || !recordingFile || !courseSlug) {
      showToast(t("modal.fileRequired"));
      return;
    }
    setIsSaving(true);
    try {
      const videoUrl = await uploadInstructorCourseMedia(recordingFile);
      await saveInstructorLessonRecording(courseSlug, activeModalItem.id, {
        videoUrl,
        title: videoTitle,
      });
      await refreshCourse();
      showToast(t("modal.recordingUploadedToast"));
      closeModal();
    } catch (error: unknown) {
      showToast(instructorCourseApiErrorMessage(error, t("modal.saveError")));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSaveLiveLink = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalItem || !courseSlug || !liveClassLink.trim()) {
      showToast(t("modal.saveError"));
      return;
    }
    setIsSaving(true);
    try {
      await saveInstructorLiveLink(
        courseSlug,
        activeModalItem.id,
        liveClassLink.trim(),
      );
      await refreshCourse();
      showToast(t("modal.linkSavedToast"));
      closeModal();
    } catch (error: unknown) {
      showToast(instructorCourseApiErrorMessage(error, t("modal.saveError")));
    } finally {
      setIsSaving(false);
    }
  };

  const handleSubmitResources = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeModalItem || !resourceFile || !courseSlug) {
      showToast(t("modal.fileRequired"));
      return;
    }
    setIsSaving(true);
    try {
      const resourceUrl = await uploadInstructorCourseMedia(resourceFile);
      await saveInstructorLessonResources(courseSlug, activeModalItem.id, {
        resourceUrl,
        title: resourcesTitle,
      });
      await refreshCourse();
      showToast(t("modal.resourcesSharedToast"));
      closeModal();
    } catch (error: unknown) {
      showToast(instructorCourseApiErrorMessage(error, t("modal.saveError")));
    } finally {
      setIsSaving(false);
    }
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

      {/* 1. Top Navigation: Back Link (instructor page only) */}
      {shouldShowBackLink ? (
        <div>
          <Link
            href="/instructor/dashboard/courses"
            className="inline-flex items-center gap-1.5 font-manrope text-sm font-medium text-neutral-700 transition-colors hover:text-[#FD640F]"
          >
            <ChevronLeft className="size-4" />
            <span>{t("back")}</span>
          </Link>
        </div>
      ) : null}

      {/* 2. Course Module Summary Header */}
      <div className="flex flex-col gap-1">
        <h2
          className={cn(
            "font-manrope font-bold tracking-tight text-neutral-900",
            isAdmin ? "text-lg sm:text-xl" : "text-xl sm:text-2xl",
          )}
        >
          {t("summaryHeading", {
            modules: formatNumber(data.modulesCount),
            classes: formatNumber(data.classesCount),
          })}
        </h2>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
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
                      {module.quizCount ? (
                        <>
                          <span>·</span>
                          <span>{t("quizCount", { count: module.quizCount })}</span>
                        </>
                      ) : null}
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

                      {/* Right: Admin View CTA or Instructor manage CTA */}
                      <div className="shrink-0 self-end sm:self-center pl-8 sm:pl-0">
                        {isAdmin ? (
                          item.type !== "live_class" ? (
                            <button
                              type="button"
                              className="inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#121212] px-3.5 py-2 font-plus-jakarta-sans text-xs font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98 sm:px-4 sm:text-sm"
                            >
                              {t("view")}
                            </button>
                          ) : null
                        ) : item.actionType === "upload_record" ? (
                          <button
                            type="button"
                            onClick={() => handleOpenUploadRecord(item)}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <span>{t("uploadRecord")}</span>
                            <Upload className="size-4" />
                          </button>
                        ) : item.actionType === "share_link" ? (
                          <button
                            type="button"
                            onClick={() => handleOpenShareLink(item)}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <span>{t("shareLink")}</span>
                            <Share2 className="size-4" />
                          </button>
                        ) : item.type === "quiz" ? (
                          <Link
                            href={`/instructor/dashboard/courses/${data.courseSlug}/quiz?lessonId=${item.id}`}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <span>{t("upload")}</span>
                            <Upload className="size-4" />
                          </Link>
                        ) : item.type === "assignment" ? (
                          <Link
                            href={`/instructor/dashboard/courses/${data.courseSlug}/assignment?lessonId=${item.id}`}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <span>{t("upload")}</span>
                            <Upload className="size-4" />
                          </Link>
                        ) : (
                          <button
                            type="button"
                            onClick={() => handleOpenUploadResource(item)}
                            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-3.5 sm:px-4 py-2 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-neutral-800 active:scale-98"
                          >
                            <span>{t("upload")}</span>
                            <Upload className="size-4" />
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

      {/* ======================================================== */}
      {/* MODAL 1: Upload Class Recording (instructor manage only) */}
      {/* ======================================================== */}
      {!isAdmin && activeModalType === "recording" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="fixed inset-0" onClick={closeModal} />
          <div className="relative z-10 w-full max-w-[530px] rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Circular Close Button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-5 top-5 flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#E8E8E8] text-[#4C4C4C] transition-colors hover:bg-[#D8D8D8]"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>

            {/* Header */}
            <div className="flex flex-col gap-1 pr-8">
              <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#101828]">
                {t("modal.recordingTitle")}
              </h3>
              <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#667085] leading-relaxed mt-0.5">
                {t("modal.recordingSubtitle")}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitRecording} className="mt-5 flex flex-col gap-4 sm:gap-5">
              {/* Field 1: Video Title */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="recording-video-title"
                  className="font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-[#344054]"
                >
                  {t("modal.videoTitleLabel")}
                </label>
                <input
                  id="recording-video-title"
                  type="text"
                  value={videoTitle}
                  onChange={(e) => setVideoTitle(e.target.value)}
                  placeholder={t("modal.videoTitlePlaceholder")}
                  className="w-full rounded-[10px] border border-[#D0D5DD] bg-[#F9FAFB] px-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              {/* Field 2: Upload Recording Dropzone */}
              <div className="flex flex-col gap-1.5">
                <label className="font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-[#344054]">
                  {t("modal.uploadRecordingLabel")}
                </label>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) setRecordingFile(file);
                  }}
                  className="flex flex-col items-center justify-center rounded-[16px] border-2 border-dashed border-[#D0D5DD] bg-[#F9FAFB]/50 p-6 sm:p-7 text-center transition-colors hover:border-[#98A2B3]"
                >
                  <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-[#F2F4F7] text-[#475467]">
                    <UploadCloud className="size-6 text-[#475467]" />
                  </div>
                  <p className="font-manrope text-sm sm:text-base font-bold text-[#101828]">
                    {t("modal.dragDropVideo")}
                  </p>
                  <p className="font-plus-jakarta-sans text-xs text-[#667085] mt-0.5">
                    {t("modal.orBrowse")}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#667085]">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="size-3.5 text-[#667085]" />
                      <span>{t("modal.videoFormats")}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="size-3.5 text-[#667085]" />
                      <span>{t("modal.maxSize")}</span>
                    </span>
                  </div>
                  {recordingFileName && (
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      <Check className="size-3.5" />
                      <span className="max-w-[260px] truncate">{recordingFileName}</span>
                    </div>
                  )}
                  <label className="mt-4 cursor-pointer rounded-full bg-[#1D1E22] px-5 py-2 font-plus-jakarta-sans text-xs font-semibold text-white shadow-xs transition-colors hover:bg-black">
                    {t("modal.browseVideo")}
                    <input
                      type="file"
                      accept="video/mp4,video/quicktime,video/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setRecordingFile(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Bottom CTA Button (Left aligned with Upload icon on the right) */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#18181B] px-5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-black active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{t("modal.uploadRecordBtn")}</span>
                  <Upload className="size-4" />
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 2: Share Live Class Link (media_1794645642067_d99b18d6.png) */}
      {/* ======================================================== */}
      {!isAdmin && activeModalType === "live_link" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="fixed inset-0" onClick={closeModal} />
          <div className="relative z-10 w-full max-w-[480px] rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Circular Close Button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-5 top-5 flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#E8E8E8] text-[#4C4C4C] transition-colors hover:bg-[#D8D8D8]"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>

            {/* Header */}
            <div className="flex flex-col gap-1 pr-8">
              <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#101828]">
                {t("modal.liveLinkTitle")}
              </h3>
              <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#667085] leading-relaxed mt-0.5">
                {t("modal.liveLinkSubtitle")}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSaveLiveLink} className="mt-5 flex flex-col gap-4 sm:gap-5">
              {/* Field: Live Class Link (Dashed Border Input) */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="live-class-link-input"
                  className="font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-[#344054]"
                >
                  {t("modal.liveClassLinkLabel")}
                </label>
                <input
                  id="live-class-link-input"
                  type="url"
                  value={liveClassLink}
                  onChange={(e) => setLiveClassLink(e.target.value)}
                  placeholder="https://meet.example.com/ui/ux-class1234"
                  required
                  className="w-full rounded-[10px] border-2 border-dashed border-[#D0D5DD] bg-[#F9FAFB] px-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-[#475467] placeholder:text-[#98A2B3] focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              {/* Bottom CTA Button (Left aligned Save button) */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#18181B] px-6 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-black active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{t("modal.saveBtn")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ======================================================== */}
      {/* MODAL 3: Share Learning Resources (media_1794645650018_a037e378.png) */}
      {/* ======================================================== */}
      {!isAdmin && activeModalType === "resources" && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-[2px] animate-in fade-in duration-200">
          <div className="fixed inset-0" onClick={closeModal} />
          <div className="relative z-10 w-full max-w-[530px] rounded-[24px] bg-white p-6 sm:p-8 shadow-2xl animate-in zoom-in-95 duration-200">
            {/* Circular Close Button */}
            <button
              type="button"
              onClick={closeModal}
              className="absolute right-5 top-5 flex size-8 cursor-pointer items-center justify-center rounded-full bg-[#E8E8E8] text-[#4C4C4C] transition-colors hover:bg-[#D8D8D8]"
              aria-label="Close"
            >
              <X className="size-4" />
            </button>

            {/* Header */}
            <div className="flex flex-col gap-1 pr-8">
              <h3 className="font-manrope text-lg sm:text-xl font-bold text-[#101828]">
                {t("modal.resourcesTitle")}
              </h3>
              <p className="font-plus-jakarta-sans text-xs sm:text-sm text-[#667085] leading-relaxed mt-0.5">
                {t("modal.resourcesSubtitle")}
              </p>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmitResources} className="mt-5 flex flex-col gap-4 sm:gap-5">
              {/* Field 1: Resources Title */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="resource-title-input"
                  className="font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-[#344054]"
                >
                  {t("modal.resourceTitleLabel")}
                </label>
                <input
                  id="resource-title-input"
                  type="text"
                  value={resourcesTitle}
                  onChange={(e) => setResourcesTitle(e.target.value)}
                  placeholder={t("modal.resourceTitlePlaceholder")}
                  className="w-full rounded-[10px] border border-[#D0D5DD] bg-[#F9FAFB] px-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-[#101828] placeholder:text-[#98A2B3] focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              {/* Field 2: Upload Resource Dropzone */}
              <div className="flex flex-col gap-1.5">
                <label className="font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-[#344054]">
                  {t("modal.uploadResourceLabel")}
                </label>
                <div
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    const file = e.dataTransfer.files?.[0];
                    if (file) setResourceFile(file);
                  }}
                  className="flex flex-col items-center justify-center rounded-[16px] border-2 border-dashed border-[#D0D5DD] bg-[#F9FAFB]/50 p-6 sm:p-7 text-center transition-colors hover:border-[#98A2B3]"
                >
                  <div className="mb-3 flex size-12 items-center justify-center rounded-full bg-[#F2F4F7] text-[#475467]">
                    <UploadCloud className="size-6 text-[#475467]" />
                  </div>
                  <p className="font-manrope text-sm sm:text-base font-bold text-[#101828]">
                    {t("modal.dragDropFiles")}
                  </p>
                  <p className="font-plus-jakarta-sans text-xs text-[#667085] mt-0.5">
                    {t("modal.orBrowse")}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center justify-center gap-3 text-xs text-[#667085]">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="size-3.5 text-[#667085]" />
                      <span>{t("modal.resourceFormats")}</span>
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 className="size-3.5 text-[#667085]" />
                      <span>{t("modal.maxSize")}</span>
                    </span>
                  </div>
                  {resourceFileName && (
                    <div className="mt-3 inline-flex items-center gap-1.5 rounded-md bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                      <Check className="size-3.5" />
                      <span className="max-w-[260px] truncate">{resourceFileName}</span>
                    </div>
                  )}
                  <label className="mt-4 cursor-pointer rounded-full bg-[#1D1E22] px-5 py-2 font-plus-jakarta-sans text-xs font-semibold text-white shadow-xs transition-colors hover:bg-black">
                    {t("modal.browseFiles")}
                    <input
                      type="file"
                      accept=".pdf,.docx,.doc,.pptx,.ppt,.xlsx,.xls,.zip"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) setResourceFile(file);
                      }}
                    />
                  </label>
                </div>
              </div>

              {/* Bottom CTA Button (Left aligned Share button) */}
              <div className="pt-1">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#18181B] px-6 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-medium text-white shadow-xs transition-colors hover:bg-black active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>{t("modal.shareBtn")}</span>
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
