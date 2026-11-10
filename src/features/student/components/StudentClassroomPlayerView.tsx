"use client";

import {
  Bookmark,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Code,
  Download,
  FileText,
  Italic,
  Link2,
  List,
  Save,
  ShieldAlert,
  User,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type {
  StudentCourseLearningDetailsDto,
  StudentCourseModuleDto,
  StudentLearningItemDto,
} from "../types";
import { AssignmentWorkspaceView } from "./AssignmentWorkspaceView";
import { ClassroomVideoPlayer } from "./ClassroomVideoPlayer";
import { StudentModulesAccordion } from "./StudentModulesAccordion";

export interface StudentClassroomPlayerViewProps {
  data: StudentCourseLearningDetailsDto;
  initialItemId?: string;
  className?: string;
}

export function StudentClassroomPlayerView({
  data,
  initialItemId,
  className,
}: StudentClassroomPlayerViewProps) {
  const t = useTranslations("studentLearning");
  const tp = useTranslations("studentLearning.player");
  const tnotes = useTranslations("studentLearning.notesTab");

  // Find initial item or default to first item in module 1
  const defaultItem =
    data.modules[0]?.items?.find((i) => i.id === initialItemId) ||
    data.modules[0]?.items?.[0] || {
      id: "item-1",
      title: "Introduction to Google Ads & Digital Advertising",
      type: "live_class" as const,
      badgeLabelKey: "liveClass" as const,
      dateText: "12 December, 2026",
      completed: true,
      actionType: "recording" as const,
      actionLabelKey: "classRecording" as const,
      videoUrl: "/institute-showcase.mp4",
      videoPoster: "/images/student/classroom-video-poster.jpg",
      duration: "12:45",
      moduleTitle: "Google Ads Foundation & AI Integration",
      moduleNumber: "01",
      description:
        "In this comprehensive session, learn the core foundations of Google Ads, account configuration, campaign structures, and how to utilize AI-driven bidding algorithms for maximum conversion performance.",
    };

  const [activeItem, setActiveItem] = useState<StudentLearningItemDto>(defaultItem);
  const [activeTab, setActiveTab] = useState<
    "notes" | "bookmarks" | "copyright" | "overview" | "resources"
  >("notes");
  const [isCompleted, setIsCompleted] = useState<boolean>(defaultItem.completed);

  // Markdown Notes State
  const [noteMode, setNoteMode] = useState<"write" | "preview">("write");
  const [studentNotes, setStudentNotes] = useState<string>("");
  const [notesSaved, setNotesSaved] = useState<boolean>(false);
  const [bookmarkedItems, setBookmarkedItems] = useState<string[]>([]);

  // Flatten all items for previous/next navigation
  const allItems: { item: StudentLearningItemDto; module: StudentCourseModuleDto }[] = [];
  data.modules.forEach((mod) => {
    mod.items?.forEach((item) => {
      allItems.push({ item, module: mod });
    });
  });

  const currentIndex = allItems.findIndex((x) => x.item.id === activeItem.id);
  const prevLesson = currentIndex > 0 ? allItems[currentIndex - 1] : null;
  const nextLesson =
    currentIndex >= 0 && currentIndex < allItems.length - 1
      ? allItems[currentIndex + 1]
      : null;

  const handleSelectLesson = (item: StudentLearningItemDto, mod: StudentCourseModuleDto) => {
    setActiveItem({
      ...item,
      moduleTitle: mod.title,
      moduleNumber: mod.number,
      videoUrl: item.videoUrl || "/institute-showcase.mp4",
      videoPoster: item.videoPoster || "/images/student/classroom-video-poster.jpg",
      description:
        item.description ||
        "In this session, learn core foundations, step-by-step best practices, and hands-on techniques with live industry demonstration.",
    });
    setIsCompleted(item.completed);
    setNotesSaved(false);
  };

  const toggleComplete = () => {
    setIsCompleted((prev) => !prev);
  };

  const handleSaveNotes = () => {
    if (!studentNotes.trim()) return;
    setNotesSaved(true);
    setTimeout(() => setNotesSaved(false), 3000);
  };

  const toggleBookmark = (id: string) => {
    setBookmarkedItems((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  const appendMarkdown = (prefix: string, suffix: string = "") => {
    setStudentNotes((prev) => `${prev}${prefix}Text${suffix}`);
  };

  const isTextOrAssignment =
    activeItem.type === "assignment" || activeItem.type === "text_instruction";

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
      {/* Left side: Video player or Assignment/Text Instructions | Right side: Course modules */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* ============================================================== */}
        {/* LEFT COLUMN: Media Container & Details (7 or 8 cols on lg)     */}
        {/* ============================================================== */}
        <div className="flex flex-col gap-5 lg:col-span-7 xl:col-span-8">
          {isTextOrAssignment ? (
            /* Assignment & Text Instructions View (Matching Reference Images 2 & 3) */
            <AssignmentWorkspaceView
              key={activeItem.id}
              item={activeItem}
              onSubmitted={() => setIsCompleted(true)}
              onNavigateBack={() => {
                if (prevLesson) handleSelectLesson(prevLesson.item, prevLesson.module);
              }}
            />
          ) : (
            /* Standard Video Player & Lesson Synopsis */
            <>
              {/* Classroom Video Player */}
              <ClassroomVideoPlayer
                src={activeItem.videoUrl || "/institute-showcase.mp4"}
                poster={activeItem.videoPoster || "/images/student/classroom-video-poster.jpg"}
                title={activeItem.title}
              />

              {/* Module Title Heading */}
              <div className="flex flex-col gap-2 border-b border-neutral-200/80 pb-4">
                <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl lg:text-3xl">
                  {activeItem.moduleTitle || "Google Ads Foundation & AI Integration"}
                </h1>

                {/* Active Lesson Subtitle & Completion Actions */}
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-[4px] bg-[#FD640F]/15 px-2.5 py-0.5 font-manrope text-xs font-semibold text-[#FD640F]">
                      {t(`badges.${activeItem.badgeLabelKey}`)}
                    </span>
                    <span className="rounded-[4px] bg-[#292522] px-2.5 py-0.5 font-manrope text-xs font-medium text-white">
                      {activeItem.dateText}
                    </span>
                    <span className="font-manrope text-sm font-semibold text-neutral-800 sm:text-base">
                      {activeItem.title}
                    </span>
                  </div>

                  {/* Mark Complete Button */}
                  <button
                    type="button"
                    onClick={toggleComplete}
                    className={cn(
                      "inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] px-3.5 py-1.5 text-xs font-semibold transition-all sm:text-sm",
                      isCompleted
                        ? "bg-[#009E1D]/15 text-[#009E1D] hover:bg-[#009E1D]/25"
                        : "border border-neutral-300 bg-white text-neutral-700 hover:border-neutral-400 hover:bg-neutral-50",
                    )}
                  >
                    <CheckCircle2 className="size-4" />
                    <span>{isCompleted ? tp("completed") : tp("markCompleted")}</span>
                  </button>
                </div>
              </div>
            </>
          )}

          {/* C. Lesson Navigation (Previous / Next controls) */}
          <div className="flex items-center justify-between gap-3">
            {prevLesson ? (
              <button
                type="button"
                onClick={() => handleSelectLesson(prevLesson.item, prevLesson.module)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-neutral-200 bg-white px-4 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:text-neutral-900 sm:text-sm"
              >
                <ChevronLeft className="size-4" />
                <span>{tp("prevLesson")}</span>
              </button>
            ) : (
              <div />
            )}

            {nextLesson ? (
              <button
                type="button"
                onClick={() => handleSelectLesson(nextLesson.item, nextLesson.module)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#121212] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#FD640F] sm:text-sm"
              >
                <span>{tp("nextLesson")}</span>
                <ChevronRight className="size-4" />
              </button>
            ) : (
              <div />
            )}
          </div>

          {/* ============================================================== */}
          {/* D. BOTTOM TABS: Notes, Bookmarks, Copyright (Matching Image 1) */}
          {/* ============================================================== */}
          <div className="flex flex-col gap-4 rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-6">
            {/* Tabs Bar */}
            <div className="flex flex-wrap items-center gap-2 border-b border-neutral-200 pb-1">
              <button
                type="button"
                onClick={() => setActiveTab("notes")}
                className={cn(
                  "inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 font-manrope text-xs font-semibold transition-colors sm:text-sm",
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
                  "inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 font-manrope text-xs font-semibold transition-colors sm:text-sm",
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
                  "inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 font-manrope text-xs font-semibold transition-colors sm:text-sm",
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
                      "inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 font-manrope text-xs font-semibold transition-colors sm:text-sm",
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
                      "inline-flex items-center gap-2 border-b-2 px-3.5 py-2.5 font-manrope text-xs font-semibold transition-colors sm:text-sm",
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

            {/* TAB 1: Markdown Notes Editor (Matching Image 1) */}
            {activeTab === "notes" && (
              <div className="flex flex-col gap-3 rounded-[14px] border border-neutral-200/70 bg-[#FAF8F5] p-4 sm:p-5">
                {/* Editor Header: Write vs Preview & Markdown Tools */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-neutral-200 pb-3">
                  {/* Write / Preview Mode Switcher */}
                  <div className="flex rounded-[8px] bg-neutral-200/70 p-0.5">
                    <button
                      type="button"
                      onClick={() => setNoteMode("write")}
                      className={cn(
                        "rounded-[6px] px-3 py-1 font-manrope text-xs font-semibold transition-all",
                        noteMode === "write"
                          ? "bg-white text-neutral-900 shadow-2xs"
                          : "text-neutral-600 hover:text-neutral-900",
                      )}
                    >
                      {tnotes("write")}
                    </button>
                    <button
                      type="button"
                      onClick={() => setNoteMode("preview")}
                      className={cn(
                        "rounded-[6px] px-3 py-1 font-manrope text-xs font-semibold transition-all",
                        noteMode === "preview"
                          ? "bg-white text-neutral-900 shadow-2xs"
                          : "text-neutral-600 hover:text-neutral-900",
                      )}
                    >
                      {tnotes("preview")}
                    </button>
                  </div>

                  {/* Markdown Quick Formatting Toolbar */}
                  {noteMode === "write" && (
                    <div className="flex items-center gap-1 text-neutral-600">
                      <button
                        type="button"
                        onClick={() => appendMarkdown("**", "**")}
                        title="Bold"
                        className="flex size-7 items-center justify-center rounded-[6px] font-serif text-xs font-bold hover:bg-neutral-200/80"
                      >
                        B
                      </button>
                      <button
                        type="button"
                        onClick={() => appendMarkdown("*", "*")}
                        title="Italic"
                        className="flex size-7 items-center justify-center rounded-[6px] hover:bg-neutral-200/80"
                      >
                        <Italic className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => appendMarkdown("[", "](url)")}
                        title="Link"
                        className="flex size-7 items-center justify-center rounded-[6px] hover:bg-neutral-200/80"
                      >
                        <Link2 className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => appendMarkdown("`", "`")}
                        title="Inline Code"
                        className="flex size-7 items-center justify-center rounded-[6px] hover:bg-neutral-200/80"
                      >
                        <Code className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => appendMarkdown("\n- ")}
                        title="Bullet List"
                        className="flex size-7 items-center justify-center rounded-[6px] hover:bg-neutral-200/80"
                      >
                        <List className="size-3.5" />
                      </button>
                    </div>
                  )}
                </div>

                {/* Editor Content Area */}
                {noteMode === "write" ? (
                  <textarea
                    rows={4}
                    value={studentNotes}
                    onChange={(e) => setStudentNotes(e.target.value)}
                    placeholder={tnotes("placeholder")}
                    className="font-plus-jakarta-sans w-full rounded-[10px] border border-neutral-300 bg-white p-3 text-xs leading-relaxed text-neutral-800 placeholder:text-neutral-400 focus:border-[#FD640F] focus:outline-none sm:text-sm"
                  />
                ) : (
                  <div className="font-plus-jakarta-sans min-h-[96px] w-full rounded-[10px] border border-neutral-200 bg-white p-3 text-xs leading-relaxed text-neutral-700 sm:text-sm">
                    {studentNotes.trim() ? (
                      <p className="whitespace-pre-wrap">{studentNotes}</p>
                    ) : (
                      <p className="italic text-neutral-400">{tnotes("noNotesYet")}</p>
                    )}
                  </div>
                )}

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

            {/* TAB 2: Bookmarks */}
            {activeTab === "bookmarks" && (
              <div className="flex flex-col gap-3 rounded-[14px] bg-[#FAF8F5] p-4 text-xs text-neutral-600 sm:text-sm">
                <div className="flex items-center justify-between">
                  <span className="font-manrope font-semibold text-neutral-800">
                    {activeItem.title}
                  </span>
                  <button
                    type="button"
                    onClick={() => toggleBookmark(activeItem.id)}
                    className={cn(
                      "inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-xs font-semibold transition-colors",
                      bookmarkedItems.includes(activeItem.id)
                        ? "bg-[#FD640F] text-white"
                        : "border border-neutral-300 bg-white text-neutral-700 hover:bg-neutral-50",
                    )}
                  >
                    <Bookmark className="size-3" />
                    <span>
                      {bookmarkedItems.includes(activeItem.id)
                        ? tnotes("bookmarked")
                        : tnotes("bookmarkThis")}
                    </span>
                  </button>
                </div>
                <p className="text-neutral-500">{tnotes("bookmarksEmpty")}</p>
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
                    {activeItem.description ||
                      "In this comprehensive session, learn the core foundations of Google Ads, account configuration, campaign structures, and how to utilize AI-driven bidding algorithms for maximum conversion performance."}
                  </p>
                </div>

                <div className="mt-2 flex items-center gap-3.5 rounded-[12px] border border-neutral-200/60 bg-[#FAF8F5] p-3.5">
                  <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#121212] text-white">
                    <User className="size-5" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-manrope text-sm font-bold text-neutral-900">
                      Atik Adnan
                    </span>
                    <span className="font-plus-jakarta-sans text-xs text-neutral-500">
                      {tp("mentor")} • {tp("marketingLab")}
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB 5: Resources (for video lessons) */}
            {activeTab === "resources" && !isTextOrAssignment && (
              <div className="flex flex-col gap-3 pt-1">
                <div className="flex items-center justify-between rounded-[12px] border border-neutral-200/80 bg-[#FAF8F5] p-3.5">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-[8px] bg-red-500/10 text-red-600">
                      <FileText className="size-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-manrope text-sm font-semibold text-neutral-900">
                        {tp("slidesResource")}
                      </span>
                      <span className="text-xs text-neutral-500">{tp("slidesSize")}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={t("actions.downloadResource")}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-[8px] border border-neutral-300 bg-white text-neutral-700 transition-colors hover:bg-neutral-100"
                  >
                    <Download className="size-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* ============================================================== */}
        {/* RIGHT COLUMN: Course Modules Sidebar (4 or 5 cols on lg)       */}
        {/* Reusing common StudentModulesAccordion component               */}
        {/* ============================================================== */}
        <div className="flex w-full min-w-0 flex-col gap-4 lg:col-span-5 xl:col-span-4">
          <div className="sticky top-6 flex w-full min-w-0 flex-col gap-4 overflow-hidden rounded-[20px] border border-neutral-200/80 bg-white p-4 shadow-xs sm:p-5">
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
                  <span>{tp("courseProgress", { completed: 12, total: 28 })}</span>
                  <span className="font-bold text-neutral-800">42%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    style={{ width: "42%" }}
                    className="h-full rounded-full bg-[#FD640F]"
                  />
                </div>
              </div>
            </div>

            {/* Reused Common Component: StudentModulesAccordion in compact sidebar mode */}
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
