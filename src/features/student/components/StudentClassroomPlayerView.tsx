"use client";

import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  FileText,
  PenTool,
  Send,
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
  const [activeTab, setActiveTab] = useState<"overview" | "resources" | "discussion" | "notes">("overview");
  const [isCompleted, setIsCompleted] = useState<boolean>(defaultItem.completed);
  const [studentNotes, setStudentNotes] = useState<string>("");
  const [notesSaved, setNotesSaved] = useState<boolean>(false);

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
            {t("badges.liveClass")}
          </span>
          <span className="text-neutral-300">•</span>
          <span className="font-manrope text-xs font-semibold text-neutral-800">
            {data.courseTitle}
          </span>
        </div>
      </div>

      {/* 2. Main 2-Column Classroom Layout */}
      {/* Left side: Video player & details | Right side: Course modules */}
      <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-12 lg:gap-8">
        {/* ============================================================== */}
        {/* LEFT COLUMN: Video Player & Lesson Content (7 or 8 cols on lg) */}
        {/* ============================================================== */}
        <div className="flex flex-col gap-5 lg:col-span-7 xl:col-span-8">
          {activeItem.type === "assignment" ? (
            /* Assignment Workspace: Instructions, Deliverables, & Submission Form */
            <AssignmentWorkspaceView
              item={activeItem}
              onSubmitted={() => setIsCompleted(true)}
            />
          ) : (
            /* Standard Video Player & Lesson Synopsis */
            <>
              {/* A. Classroom Video Player */}
              <ClassroomVideoPlayer
                src={activeItem.videoUrl || "/institute-showcase.mp4"}
                poster={activeItem.videoPoster || "/images/student/classroom-video-poster.jpg"}
                title={activeItem.title}
              />

              {/* B. Module Title Heading (Exact text & style from User Screenshot) */}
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
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] border border-neutral-200 bg-white px-3.5 py-2 text-xs font-medium text-neutral-700 transition-colors hover:border-neutral-300 hover:text-neutral-900 sm:text-sm"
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

          {/* D. Tabbed Content (Overview, Resources, Discussion, Notes) - For Video Lessons */}
          {activeItem.type !== "assignment" && (
            <div className="flex flex-col gap-4 rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-6">
            {/* Tabs Bar */}
            <div className="flex border-b border-neutral-200">
              <button
                type="button"
                onClick={() => setActiveTab("overview")}
                className={cn(
                  "border-b-2 px-4 py-2.5 font-manrope text-sm font-semibold transition-colors",
                  activeTab === "overview"
                    ? "border-[#FD640F] text-[#FD640F]"
                    : "border-transparent text-neutral-500 hover:text-neutral-800",
                )}
              >
                {tp("tabs.overview")}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("resources")}
                className={cn(
                  "border-b-2 px-4 py-2.5 font-manrope text-sm font-semibold transition-colors",
                  activeTab === "resources"
                    ? "border-[#FD640F] text-[#FD640F]"
                    : "border-transparent text-neutral-500 hover:text-neutral-800",
                )}
              >
                {tp("tabs.resources")}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("discussion")}
                className={cn(
                  "border-b-2 px-4 py-2.5 font-manrope text-sm font-semibold transition-colors",
                  activeTab === "discussion"
                    ? "border-[#FD640F] text-[#FD640F]"
                    : "border-transparent text-neutral-500 hover:text-neutral-800",
                )}
              >
                {tp("tabs.discussion")}
              </button>
              <button
                type="button"
                onClick={() => setActiveTab("notes")}
                className={cn(
                  "border-b-2 px-4 py-2.5 font-manrope text-sm font-semibold transition-colors",
                  activeTab === "notes"
                    ? "border-[#FD640F] text-[#FD640F]"
                    : "border-transparent text-neutral-500 hover:text-neutral-800",
                )}
              >
                {tp("tabs.notes")}
              </button>
            </div>

            {/* Tab 1: Overview */}
            {activeTab === "overview" && (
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

                {/* Lead Mentor Card */}
                <div className="mt-2 flex items-center gap-3.5 rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/60">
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

            {/* Tab 2: Resources */}
            {activeTab === "resources" && (
              <div className="flex flex-col gap-3 pt-1">
                <div className="flex items-center justify-between rounded-[12px] border border-neutral-200 bg-[#FAF8F5] p-3 sm:p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-[8px] bg-amber-500/10 text-amber-700">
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
                    className="flex size-9 cursor-pointer items-center justify-center rounded-[8px] bg-white border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-100"
                  >
                    <Download className="size-4" />
                  </button>
                </div>

                <div className="flex items-center justify-between rounded-[12px] border border-neutral-200 bg-[#FAF8F5] p-3 sm:p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex size-9 items-center justify-center rounded-[8px] bg-blue-500/10 text-blue-600">
                      <FileText className="size-5" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-manrope text-sm font-semibold text-neutral-900">
                        {tp("templateResource")}
                      </span>
                      <span className="text-xs text-neutral-500">{tp("templateSize")}</span>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-label={t("actions.downloadResource")}
                    className="flex size-9 cursor-pointer items-center justify-center rounded-[8px] bg-white border border-neutral-300 text-neutral-700 transition-colors hover:bg-neutral-100"
                  >
                    <Download className="size-4" />
                  </button>
                </div>
              </div>
            )}

            {/* Tab 3: Discussion */}
            {activeTab === "discussion" && (
              <div className="flex flex-col gap-4 pt-1">
                <div className="flex flex-col gap-2">
                  <label
                    htmlFor="question-input"
                    className="font-manrope text-xs font-semibold text-neutral-700"
                  >
                    {tp("askQuestion")}
                  </label>
                  <div className="flex gap-2">
                    <input
                      id="question-input"
                      type="text"
                      placeholder={tp("askPlaceholder")}
                      className="font-plus-jakarta-sans flex-1 rounded-[8px] border border-neutral-300 px-3.5 py-2 text-sm focus:border-[#FD640F] focus:outline-none"
                    />
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#121212] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#FD640F]"
                    >
                      <Send className="size-3.5" />
                      <span>{tp("submitQuestion")}</span>
                    </button>
                  </div>
                </div>

                <div className="rounded-[12px] bg-neutral-50 p-4 text-center text-xs text-neutral-500">
                  {tp("noDiscussions")}
                </div>
              </div>
            )}

            {/* Tab 4: Notes */}
            {activeTab === "notes" && (
              <div className="flex flex-col gap-3 pt-1">
                <textarea
                  rows={4}
                  value={studentNotes}
                  onChange={(e) => setStudentNotes(e.target.value)}
                  placeholder={tp("notesPlaceholder")}
                  className="font-plus-jakarta-sans w-full rounded-[10px] border border-neutral-300 p-3 text-sm focus:border-[#FD640F] focus:outline-none"
                />
                <div className="flex items-center justify-between">
                  {notesSaved ? (
                    <span className="font-plus-jakarta-sans text-xs font-medium text-[#009E1D]">
                      {tp("notesSaved")}
                    </span>
                  ) : (
                    <div />
                  )}
                  <button
                    type="button"
                    onClick={handleSaveNotes}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-[8px] bg-[#FD640F] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#e05508]"
                  >
                    <PenTool className="size-3.5" />
                    <span>{tp("saveNotes")}</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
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
                  <span className="text-neutral-800 font-bold">42%</span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-100">
                  <div
                    style={{ width: "42%" }}
                    className="h-full rounded-full bg-[#FD640F]"
                  />
                </div>
              </div>
            </div>

            {/* Reused Common Component: StudentModulesAccordion in compact sidebar mode with zero horizontal overflow */}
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
