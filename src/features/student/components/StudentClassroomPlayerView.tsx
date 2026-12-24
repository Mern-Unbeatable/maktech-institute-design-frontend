"use client";

import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  Lock,
  Save,
  ShieldAlert,
  User,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import {
  addStudentBookmark,
  getStudentAssignment,
  getStudentLessonNote,
  getStudentQuiz,
  recheckStudentAssignment,
  removeStudentBookmark,
  saveStudentLessonNote,
  saveStudentLessonProgress,
  submitStudentAssignment,
  submitStudentQuiz,
  uploadStudentCourseMedia,
} from "../api/studentCoursesApi";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { localizeAssignment, localizeQuiz } from "../localize";

import type {
  StudentCourseLearningDetailsDto,
  StudentCourseModuleDto,
  StudentLearningItemDto,
  StudentQuizDto,
} from "../types";
import { AssignmentWorkspaceView } from "./AssignmentWorkspaceView";
import { ClassroomLectureSheetViewer } from "./ClassroomLectureSheetViewer";
import { ClassroomVideoPlayer } from "./ClassroomVideoPlayer";
import { StudentModulesAccordion } from "./StudentModulesAccordion";
import { StudentQuizView } from "./StudentQuizView";

export interface StudentClassroomPlayerViewProps {
  data: StudentCourseLearningDetailsDto;
  courseSlug?: string;
  initialItemId?: string;
  className?: string;
}

export function StudentClassroomPlayerView({
  data,
  courseSlug,
  initialItemId,
  className,
}: StudentClassroomPlayerViewProps) {
  const t = useTranslations("studentLearning");
  const tp = useTranslations("studentLearning.player");
  const tnotes = useTranslations("studentLearning.notesTab");
  const locale = useLocale();

  // Flatten all items for sequential unlock logic and previous/next navigation
  const allItems = useMemo(() => {
    const list: { item: StudentLearningItemDto; module: StudentCourseModuleDto }[] = [];
    data.modules.forEach((mod) => {
      mod.items?.forEach((item) => {
        list.push({ item, module: mod });
      });
    });
    return list;
  }, [data.modules]);

  // Track completed items state
  const [completedItemIds, setCompletedItemIds] = useState<string[]>(() => {
    const initial: string[] = [];
    data.modules.forEach((mod) => {
      mod.items?.forEach((i) => {
        if (i.completed) initial.push(i.id);
      });
    });
    return initial;
  });

  // Calculate unlocked items:
  // First item is always unlocked. An item is unlocked if all previous items are completed.
  const unlockedItemIds = useMemo(() => {
    const unlocked: string[] = [];
    for (let i = 0; i < allItems.length; i++) {
      const current = allItems[i];
      if (!current) continue;

      if (i === 0) {
        unlocked.push(current.item.id);
      } else {
        const prev = allItems[i - 1];
        if (prev && completedItemIds.includes(prev.item.id)) {
          unlocked.push(current.item.id);
        }
      }
    }
    return unlocked;
  }, [allItems, completedItemIds]);

  // Find initial item or default to first item in module 1
  const initialModule =
    data.modules.find((mod) =>
      mod.items?.some((item) => item.id === initialItemId),
    ) ?? data.modules[0];
  const initialLesson =
    initialModule?.items?.find((item) => item.id === initialItemId) ||
    initialModule?.items?.[0];
  const defaultItem = initialLesson
    ? {
        ...initialLesson,
        moduleTitle: initialModule?.title,
        moduleNumber: initialModule?.number,
      }
    : {
      id: "",
      title: "",
      type: "recording" as const,
      badgeLabelKey: "liveClass" as const,
      dateText: "",
      completed: false,
      actionType: "recording" as const,
      videoUrl: "",
      videoPoster: "",
      duration: "",
      moduleTitle: "",
      moduleNumber: "",
      description: "",
    };

  const [activeItem, setActiveItem] = useState<StudentLearningItemDto>(defaultItem);
  const [activeTab, setActiveTab] = useState<
    "notes" | "bookmarks" | "copyright" | "overview" | "resources"
  >("notes");

  // Notes state (Simple plain textarea as requested: "No need those rich text")
  const [studentNotes, setStudentNotes] = useState<string>("");
  const [notesSaved, setNotesSaved] = useState<boolean>(false);
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>(
    data.bookmarkedLessonIds ?? [],
  );
  const [quiz, setQuiz] = useState<StudentQuizDto | null>(null);
  const [showAutoCompletedToast, setShowAutoCompletedToast] = useState<boolean>(false);

  const currentIndex = allItems.findIndex((x) => x.item.id === activeItem.id);
  const prevLesson = currentIndex > 0 ? allItems[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < allItems.length - 1
      ? allItems[currentIndex + 1]
      : null;

  const isCurrentCompleted = completedItemIds.includes(activeItem.id);
  const isNextLessonUnlocked = nextLesson ? unlockedItemIds.includes(nextLesson.item.id) : false;

  const handleSelectLesson = (item: StudentLearningItemDto, mod: StudentCourseModuleDto) => {
    setActiveItem({
      ...item,
      moduleTitle: mod.title,
      moduleNumber: mod.number,
      videoUrl: item.videoUrl || "",
      videoPoster: item.videoPoster || "",
      description: item.description,
    });
    setNotesSaved(false);
  };

  useEffect(() => {
    const current = data.modules
      .flatMap((mod) => (mod.items ?? []).map((item) => ({ item, mod })))
      .find((row) => row.item.id === activeItem.id);
    if (!current) return;
    setActiveItem((prev) => ({
      ...prev,
      title: current.item.title,
      description: current.item.description,
      moduleTitle: current.mod.title,
    }));
  }, [activeItem.id, data]);

  // Automatic completion upon reaching 80% watch progress
  const markCompleted = (lessonId: string) => {
    if (completedItemIds.includes(lessonId)) return;
    setCompletedItemIds((prev) => [...prev, lessonId]);
    setShowAutoCompletedToast(true);
    setTimeout(() => setShowAutoCompletedToast(false), 4000);
    if (courseSlug) {
      void saveStudentLessonProgress(courseSlug, lessonId, true);
    }
  };

  const handleVideoProgress = (progressRatio: number) => {
    if (progressRatio >= 0.8) markCompleted(activeItem.id);
  };

  // Lecture-sheet classes have no video to watch, so opening the sheet unlocks the next class.
  useEffect(() => {
    if (activeItem.videoUrl) return;
    if (!activeItem.resourceViewUrl && !activeItem.resourceDownloadUrl) return;
    markCompleted(activeItem.id);
  }, [
    activeItem.id,
    activeItem.videoUrl,
    activeItem.resourceViewUrl,
    activeItem.resourceDownloadUrl,
  ]);

  const handleSaveNotes = () => {
    if (!studentNotes.trim()) return;
    if (courseSlug) {
      void saveStudentLessonNote(courseSlug, activeItem.id, studentNotes).then(
        () => {
          setNotesSaved(true);
          setTimeout(() => setNotesSaved(false), 3000);
        },
      );
      return;
    }
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 3000);
  };

  const toggleBookmark = (id: string) => {
    const saved = bookmarkedItems.includes(id);
    setBookmarkedItems((prev) =>
      saved ? prev.filter((x) => x !== id) : [...prev, id],
    );
    if (!courseSlug) return;
    const request = saved
      ? removeStudentBookmark(courseSlug, id)
      : addStudentBookmark(courseSlug, id);
    void request
      .then((result) => setBookmarkedItems(result.lessonIds))
      .catch(() => {
        setBookmarkedItems((prev) =>
          saved ? [...prev, id] : prev.filter((x) => x !== id),
        );
      });
  };

  useEffect(() => {
    if (!courseSlug) return;
    let mounted = true;
    getStudentLessonNote(courseSlug, activeItem.id)
      .then((note) => {
        if (mounted) setStudentNotes(note.body);
      })
      .catch(() => {
        if (mounted) setStudentNotes("");
      });
    return () => {
      mounted = false;
    };
  }, [activeItem.id, courseSlug]);

  useEffect(() => {
    if (!courseSlug || activeItem.type !== "quiz") {
      setQuiz(null);
      return;
    }
    let mounted = true;
    getStudentQuiz(courseSlug, activeItem.id)
      .then((next) => {
        if (mounted) setQuiz(localizeQuiz(next, locale));
      })
      .catch(() => {
        if (mounted) setQuiz(null);
      });
    return () => {
      mounted = false;
    };
  }, [activeItem.id, activeItem.type, courseSlug, locale]);

  useEffect(() => {
    if (!courseSlug || activeItem.type !== "assignment") return;
    let mounted = true;
    getStudentAssignment(courseSlug, activeItem.id)
      .then((raw) => {
        if (!mounted) return;
        const assignment = localizeAssignment(raw, locale);
        setActiveItem((prev) =>
          prev.id === activeItem.id
            ? {
                ...prev,
                title: assignment.title || prev.title,
                instructionsOverview: assignment.overview,
                instructionsRequirements: assignment.requirements,
                assignmentDueDate: assignment.dueDate,
                assignmentPoints: assignment.points,
                evaluationStatus: assignment.status,
                evaluationScore: assignment.score ?? undefined,
                evaluationMaxScore: assignment.points,
                evaluationFeedback: assignment.feedback,
              }
            : prev,
        );
      })
      .catch(() => undefined);
    return () => {
      mounted = false;
    };
  }, [activeItem.id, activeItem.type, courseSlug, locale]);

  const isTextOrAssignment =
    activeItem.type === "assignment" || activeItem.type === "text_instruction";

  const activeModule = data.modules.find((mod) =>
    mod.items?.some((item) => item.id === activeItem.id),
  );
  const resourceClassId =
    activeItem.type === "resources" ? activeItem.classId : activeItem.id;
  const linkedResources =
    activeModule?.items?.filter(
      (item) => item.type === "resources" && item.classId === resourceClassId,
    ) ?? [];
  const classResources = [
    ...(activeItem.resourceViewUrl || activeItem.resourceDownloadUrl
      ? [activeItem]
      : []),
    ...linkedResources,
  ];
  const lectureDownloadUrl =
    activeItem.resourceDownloadUrl || classResources[0]?.resourceDownloadUrl || "";
  const lectureIsDeck = /\.pptx($|\?)/i.test(lectureDownloadUrl);

  // Dedicated full-width Quiz page when quiz is selected ("clicking start now will open this page")
  if (activeItem.type === "quiz") {
    if (courseSlug && !quiz) {
      return (
        <div className="flex w-full flex-col gap-6" aria-busy="true" aria-label={t("loading")}>
          <div className="h-4 w-20 animate-pulse rounded-[6px] bg-[#EEF0F3]" aria-hidden="true" />
          <div className="flex flex-col gap-6 rounded-[12px] border border-neutral-200/80 bg-white p-6 sm:p-10" aria-hidden="true">
            {["q-1", "q-2"].map((id) => (
              <div key={id} className="flex flex-col gap-3">
                <div className="h-5 w-3/4 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
                <div className="h-11 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
                <div className="h-11 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
              </div>
            ))}
          </div>
        </div>
      );
    }
    return (
      <StudentQuizView
        quiz={quiz ?? undefined}
        onSubmit={
          courseSlug
            ? async (answers) => {
                const next = localizeQuiz(
                  await submitStudentQuiz(
                    courseSlug,
                    activeItem.id,
                    answers,
                  ),
                  locale,
                );
                setQuiz(next);
                markCompleted(activeItem.id);
                return next;
              }
            : undefined
        }
        onBack={() => {
          if (prevLesson) {
            handleSelectLesson(prevLesson.item, prevLesson.module);
          } else {
            const first = allItems[0];
            if (first) handleSelectLesson(first.item, first.module);
          }
        }}
        className={className}
      />
    );
  }

  return (
    <div className={cn("flex w-full flex-col gap-6", className)}>
      {/* 1. Top Navigation: Back to Dashboard & Breadcrumbs */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Link
          href="/student/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 transition-colors hover:text-[#FD640F]"
        >
          <ChevronLeft className="size-4" />
          <span className="font-manrope">{t("back")}</span>
        </Link>

        {/* Course Title Badge */}
        <div className="flex items-center gap-2">
          <span className="font-plus-jakarta-sans text-xs text-neutral-500">
            {t(`badges.${activeItem.badgeLabelKey}`)}
          </span>
          <span className="text-neutral-300">•</span>
          <span className="font-manrope text-xs font-semibold text-neutral-800">
            {data.courseTitle}
          </span>
        </div>
      </div>

      {/* 2. Main 2-Column Classroom Layout */}
      {/* Video/title flex-1 takes all leftover width; modules are a fixed rail from xl */}
      <div className="flex w-full min-w-0 flex-col items-stretch gap-6 xl:flex-row xl:items-start xl:gap-6">
        {/* ============================================================== */}
        {/* LEFT COLUMN: Video + title (full remaining width)             */}
        {/* ============================================================== */}
        <div className="relative flex min-w-0 w-full flex-1 flex-col gap-5">
          {/* Automatic 80% Completed Notification Banner */}
          {showAutoCompletedToast && (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300 flex items-center justify-between rounded-[12px] border border-emerald-500/30 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-800 shadow-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="size-4 text-emerald-600" />
                <span>{tp("lessonCompletedToast")}</span>
              </div>
            </div>
          )}

          {isTextOrAssignment ? (
            /* Assignment & Text Instructions View */
            <AssignmentWorkspaceView
              key={activeItem.id}
              item={activeItem}
              onSubmitted={() => markCompleted(activeItem.id)}
              onSubmitWork={
                courseSlug
                  ? async (payload) => {
                      const fileUrl = payload.file
                        ? await uploadStudentCourseMedia(payload.file)
                        : undefined;
                      const saved = await submitStudentAssignment(
                        courseSlug,
                        activeItem.id,
                        {
                          fileUrl,
                          link: payload.link,
                          notes: payload.notes,
                        },
                      );
                      setActiveItem((prev) => ({
                        ...prev,
                        evaluationStatus: saved.status,
                        evaluationFeedback: saved.feedback,
                      }));
                    }
                  : undefined
              }
              onRecheck={
                courseSlug
                  ? async () => {
                      await recheckStudentAssignment(courseSlug, activeItem.id);
                    }
                  : undefined
              }
              onNavigateBack={() => {
                if (prevLesson) handleSelectLesson(prevLesson.item, prevLesson.module);
              }}
            />
          ) : (
            /* Video, lecture sheet, or empty class media */
            <>
              {activeItem.videoUrl ? (
                <ClassroomVideoPlayer
                  src={activeItem.videoUrl}
                  poster={activeItem.videoPoster}
                  title={activeItem.title}
                  onProgress={handleVideoProgress}
                />
              ) : lectureIsDeck ? (
                <ClassroomLectureSheetViewer
                  key={lectureDownloadUrl}
                  src={lectureDownloadUrl}
                  title={activeItem.title}
                />
              ) : lectureDownloadUrl ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-[16px] border border-neutral-200/80 bg-white px-4 py-3">
                  <span className="font-manrope text-sm font-semibold text-neutral-900">
                    {tp("lectureSheet")}
                  </span>
                  <a
                    href={lectureDownloadUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#121212] px-3 py-1.5 font-manrope text-xs font-semibold text-white hover:bg-[#FD640F]"
                  >
                    <Download className="size-3.5" />
                    {tp("downloadLecture")}
                  </a>
                </div>
              ) : (
                <div className="flex aspect-[5/4] w-full items-center justify-center rounded-[16px] border border-neutral-200/80 bg-[#FAF8F5] px-6 text-center sm:aspect-[16/10] lg:aspect-video">
                  <p className="font-plus-jakarta-sans text-sm text-neutral-500">
                    {tp("noClassMedia")}
                  </p>
                </div>
              )}

              {/* Class title is the heading; module name stays smaller beside the badges. */}
              <div className="flex w-full min-w-0 flex-col gap-2 border-b border-neutral-200/80 pb-4">
                <h1 className="w-full font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl">
                  {activeItem.title}
                </h1>

                {/* Active Lesson Subtitle & Automatic Completion Status Badge (No Manual Button) */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[4px] bg-[#FD640F]/15 px-2.5 py-0.5 font-manrope text-xs font-semibold text-[#FD640F]">
                      {t(`badges.${activeItem.badgeLabelKey}`)}
                    </span>
                    <span className="rounded-[4px] bg-[#292522] px-2.5 py-0.5 font-manrope text-xs font-medium text-white">
                      {activeItem.dateText}
                    </span>
                    <span className="font-manrope text-xs font-medium text-neutral-500 sm:text-sm">
                      {activeItem.moduleTitle || data.courseTitle}
                    </span>
                  </div>

                  {/* Auto-Completed Status Display (User cannot click to mark completed) */}
                  {isCurrentCompleted && (
                    <div className="inline-flex items-center gap-1.5 rounded-[8px] bg-[#009E1D]/15 px-3 py-1.5 font-manrope text-xs font-semibold text-[#009E1D] sm:text-sm">
                      <CheckCircle2 className="size-4" />
                      <span>{tp("completed")}</span>
                    </div>
                  )}
                </div>
              </div>
            </>
          )}

          {/* C. Lesson Navigation (Previous / Next controls) */}
          <div className="flex items-center justify-between gap-3">
            {/* Previous Lesson Button (Strictly ZERO hover effect per user request #5) */}
            {prevLesson ? (
              <button
                type="button"
                onClick={() => handleSelectLesson(prevLesson.item, prevLesson.module)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-neutral-200 bg-white px-4 py-2 font-manrope text-xs font-medium text-neutral-700 sm:text-sm"
              >
                <ChevronLeft className="size-4" />
                <span>{tp("prevLesson")}</span>
              </button>
            ) : (
              <div />
            )}

            {/* Next Lesson Button (Requires watching video to 80% to unlock per user request #3) */}
            {nextLesson ? (
              isNextLessonUnlocked ? (
                <button
                  type="button"
                  onClick={() => handleSelectLesson(nextLesson.item, nextLesson.module)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#121212] px-4 py-2 font-manrope text-xs font-medium text-white transition-colors hover:bg-[#FD640F] sm:text-sm"
                >
                  <span>{tp("nextLesson")}</span>
                  <ChevronRight className="size-4" />
                </button>
              ) : (
                <div
                  title={tp("watchToUnlock")}
                  className="inline-flex cursor-not-allowed items-center gap-1.5 rounded-[8px] border border-neutral-200 bg-neutral-100 px-4 py-2 font-manrope text-xs font-medium text-neutral-400 sm:text-sm"
                >
                  <Lock className="size-3.5" />
                  <span>{tp("nextLesson")}</span>
                  <ChevronRight className="size-4 opacity-50" />
                </div>
              )
            ) : (
              <div />
            )}
          </div>

          {/* ============================================================== */}
          {/* D. BOTTOM TABS: Notes, Bookmarks, Copyright Warning            */}
          {/* ============================================================== */}
          <div className="flex flex-col gap-4 rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-6">
            {/* Tabs Bar: Horizontally scrollable on mobile (left-to-right & right-to-left) with zero visible scrollbar */}
            <div className="no-scrollbar flex items-center gap-1.5 overflow-x-auto border-b border-neutral-200 pb-1 flex-nowrap scroll-smooth sm:gap-2">
              <button
                type="button"
                onClick={() => setActiveTab("notes")}
                className={cn(
                  "inline-flex shrink-0 whitespace-nowrap items-center gap-2 border-b-2 px-3 py-2 font-manrope text-xs font-semibold transition-colors sm:px-3.5 sm:py-2.5 sm:text-sm",
                  activeTab === "notes"
                    ? "border-[#FD640F] text-[#FD640F]"
                    : "border-transparent text-neutral-500 hover:text-neutral-800",
                )}
              >
                <span className="text-base">📝</span>
                <span>{tnotes("notes")}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("bookmarks")}
                className={cn(
                  "inline-flex shrink-0 whitespace-nowrap items-center gap-2 border-b-2 px-3 py-2 font-manrope text-xs font-semibold transition-colors sm:px-3.5 sm:py-2.5 sm:text-sm",
                  activeTab === "bookmarks"
                    ? "border-[#FD640F] text-[#FD640F]"
                    : "border-transparent text-neutral-500 hover:text-neutral-800",
                )}
              >
                <Bookmark className="size-4" />
                <span>{tnotes("bookmarks")}</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("copyright")}
                className={cn(
                  "inline-flex shrink-0 whitespace-nowrap items-center gap-2 border-b-2 px-3 py-2 font-manrope text-xs font-semibold transition-colors sm:px-3.5 sm:py-2.5 sm:text-sm",
                  activeTab === "copyright"
                    ? "border-[#FD640F] text-[#FD640F]"
                    : "border-transparent text-neutral-500 hover:text-neutral-800",
                )}
              >
                <ShieldAlert className="size-4" />
                <span>{tnotes("copyrightWarning")}</span>
              </button>

              {!isTextOrAssignment && (
                <>
                  <button
                    type="button"
                    onClick={() => setActiveTab("overview")}
                    className={cn(
                      "inline-flex shrink-0 whitespace-nowrap items-center gap-2 border-b-2 px-3 py-2 font-manrope text-xs font-semibold transition-colors sm:px-3.5 sm:py-2.5 sm:text-sm",
                      activeTab === "overview"
                        ? "border-[#FD640F] text-[#FD640F]"
                        : "border-transparent text-neutral-500 hover:text-neutral-800",
                    )}
                  >
                    <span>{tp("tabs.overview")}</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveTab("resources")}
                    className={cn(
                      "inline-flex shrink-0 whitespace-nowrap items-center gap-2 border-b-2 px-3 py-2 font-manrope text-xs font-semibold transition-colors sm:px-3.5 sm:py-2.5 sm:text-sm",
                      activeTab === "resources"
                        ? "border-[#FD640F] text-[#FD640F]"
                        : "border-transparent text-neutral-500 hover:text-neutral-800",
                    )}
                  >
                    <span>{tp("tabs.resources")}</span>
                  </button>
                </>
              )}
            </div>

            {/* TAB 1: Clean Notes Area (No rich text toolbar or write/preview per user request #4) */}
            {activeTab === "notes" && (
              <div className="flex flex-col gap-3 rounded-[14px] border border-neutral-200/70 bg-[#FAF8F5] p-4 sm:p-5">
                <textarea
                  rows={5}
                  value={studentNotes}
                  onChange={(e) => setStudentNotes(e.target.value)}
                  placeholder={tp("notesPlaceholder")}
                  className="font-plus-jakarta-sans w-full rounded-[10px] border border-neutral-300 bg-white p-3.5 text-xs leading-relaxed text-neutral-800 placeholder:text-neutral-400 focus:border-[#FD640F] focus:outline-none sm:text-sm"
                />

                {/* Save Footer Bar */}
                <div className="flex items-center justify-between pt-1">
                  {notesSaved ? (
                    <span className="font-plus-jakarta-sans flex items-center gap-1.5 text-xs font-semibold text-[#009E1D]">
                      <CheckCircle2 className="size-3.5" />
                      <span>{tnotes("saved")}</span>
                    </span>
                  ) : (
                    <div />
                  )}

                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#FD640F] px-4 py-2 font-manrope text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#e05508]"
                  >
                    <Save className="size-3.5" />
                    <span>{tnotes("save")}</span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 2: Bookmarks — stack on mobile so title + CTA don't crush */}
            {activeTab === "bookmarks" && (
              <div className="flex flex-col gap-3 rounded-[14px] bg-[#FAF8F5] p-4 text-xs text-neutral-600 sm:gap-3.5 sm:p-5 sm:text-sm">
                <div className="flex flex-col gap-2.5 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
                  <span className="min-w-0 font-manrope text-sm font-semibold leading-snug text-neutral-800 sm:text-[15px]">
                    {activeItem.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeItem.id)}
                    className={cn(
                      "inline-flex h-9 w-full shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-[8px] px-3 text-xs font-semibold transition-colors sm:h-8 sm:w-auto sm:justify-start",
                      bookmarkedItems.includes(activeItem.id)
                        ? "bg-[#FD640F] text-white"
                        : "border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50",
                    )}
                  >
                    <Bookmark className="size-3.5 shrink-0" />
                    <span>
                      {bookmarkedItems.includes(activeItem.id)
                        ? tnotes("bookmarked")
                        : tnotes("bookmarkThis")}
                    </span>
                  </button>
                </div>
              </div>
            )}

            {/* TAB 3: Copyright Warning */}
            {activeTab === "copyright" && (
              <div className="flex items-start gap-3 rounded-[14px] border border-amber-500/20 bg-amber-500/5 p-4 text-xs text-neutral-700 sm:text-sm">
                <ShieldAlert className="mt-0.5 size-5 shrink-0 text-amber-600" />
                <p className="font-plus-jakarta-sans leading-relaxed">
                  {tnotes("copyrightContent")}
                </p>
              </div>
            )}

            {/* TAB 4: Overview (for video lessons) */}
            {activeTab === "overview" && !isTextOrAssignment && (
              <div className="flex flex-col gap-4 pt-1">
                <div>
                  <h3 className="font-manrope text-base font-bold text-neutral-900">
                    {tp("aboutClass")}
                  </h3>
                  <p className="font-plus-jakarta-sans mt-1.5 text-sm leading-relaxed text-neutral-600">
                    {activeItem.description || tp("overviewEmpty")}
                  </p>
                </div>

                <div className="mt-2 flex items-center gap-3.5 rounded-[12px] border border-neutral-200/60 bg-[#FAF8F5] p-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#121212] text-white">
                    <User className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-manrope text-sm font-bold text-neutral-900">
                      {data.instructorName || "Atik Adnan"}
                    </span>
                    <span className="font-plus-jakarta-sans text-xs text-neutral-500">
                      {data.instructorProfession ||
                        `${tp("mentor")} • ${tp("marketingLab")}`}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: Resources (for video lessons) */}
            {activeTab === "resources" && !isTextOrAssignment && (
              <div className="flex flex-col gap-3 pt-1">
                {classResources.length === 0 ? (
                  <p className="font-plus-jakarta-sans text-sm text-neutral-500">
                    {tp("resourcesEmpty")}
                  </p>
                ) : (
                  classResources.map((resource) => {
                    const href = resource.resourceDownloadUrl || resource.resourceViewUrl;
                    const canOpen = Boolean(href && href !== "#");
                    return (
                      <div
                        key={resource.id}
                        className="flex items-center justify-between rounded-[12px] border border-neutral-200/80 bg-[#FAF8F5] p-3.5"
                      >
                        <div className="flex items-center gap-3">
                          <div className="flex size-9 items-center justify-center rounded-[8px] bg-red-500/10 text-red-600">
                            <FileText className="size-5" />
                          </div>
                          <span className="font-manrope text-sm font-semibold text-neutral-900">
                            {resource.title}
                          </span>
                        </div>
                        {canOpen ? (
                          <a
                            href={href}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={t("actions.downloadResource")}
                            className="flex size-9 items-center justify-center rounded-[8px] border border-neutral-300 bg-white text-neutral-700 transition-colors hover:bg-neutral-100"
                          >
                            <Download className="size-4" />
                          </a>
                        ) : (
                          <span className="flex size-9 items-center justify-center rounded-[8px] border border-neutral-200 bg-white text-neutral-300">
                            <Download className="size-4" />
                          </span>
                        )}
                      </div>
                    );
                  })
                )}
              </div>
            )}
          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: Course Modules Sidebar                          */}
        {/* Reusing common StudentModulesAccordion component               */}
        {/* ============================================================== */}
        <div className="flex w-full min-w-0 flex-col gap-4 xl:w-[340px] xl:shrink-0 2xl:w-[380px]">
          <div className="xl:sticky xl:top-6 flex w-full min-w-0 flex-col gap-4 overflow-hidden rounded-[20px] border border-neutral-200/80 bg-white p-4 shadow-xs sm:p-5">
            {/* Sidebar Header: Course Outline & Total Progress */}
            <div className="flex flex-col gap-1 border-b border-neutral-200/80 pb-3.5">
              <div className="flex items-center justify-between">
                <h2 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
                  {tp("courseOutline")}
                </h2>
                <span className="font-plus-jakarta-sans text-xs font-medium text-[#FD640F]">
                  {tp("modulesCountTag", { count: data.modulesCount })}
                </span>
              </div>
              <p className="font-plus-jakarta-sans text-xs text-neutral-500">
                {tp("courseOutlineDesc", {
                  modules: data.modulesCount,
                  classes: data.classesCount,
                })}
              </p>

              {/* Progress Bar */}
              <div className="mt-2 flex flex-col gap-1">
                <div className="flex justify-between text-[11px] font-medium text-neutral-500">
                  <span>
                    {tp("courseProgress", {
                      completed: completedItemIds.length,
                      total: allItems.length,
                    })}
                  </span>
                  <span className="font-bold text-neutral-800">
                    {Math.round((completedItemIds.length / allItems.length) * 100)}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    style={{
                      width: `${Math.round((completedItemIds.length / allItems.length) * 100)}%`,
                    }}
                    className="h-full rounded-full bg-[#FD640F] transition-all duration-300"
                  />
                </div>
              </div>
            </div>

            {/* Reused Common Component: StudentModulesAccordion with single expansion & lock logic */}
            <div
              style={{
                scrollbarWidth: "thin",
                scrollbarColor: "rgba(0, 0, 0, 0.08) transparent",
              }}
              className="custom-scrollbar max-h-[calc(100vh-14rem)] w-full min-w-0 overflow-y-auto overflow-x-hidden pr-1"
            >
              <StudentModulesAccordion
                modules={data.modules}
                activeItemId={activeItem.id}
                completedItemIds={completedItemIds}
                unlockedItemIds={unlockedItemIds}
                compact={true}
                onSelectItem={(item, mod) => handleSelectLesson(item, mod)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
