"use client";

import {
  ArrowLeft,
  Bookmark,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  Clock,
  Download,
  Eye,
  FileCheck,
  FileText,
  Paperclip,
  PenSquare,
  Plus,
  Send,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import {
  instructorCourseApiErrorMessage,
  saveInstructorAssignment,
  toApiDueDate,
} from "../api/instructorCoursesApi";
import { MOCK_INSTRUCTOR_ASSIGNMENT_DATA } from "../mocks/instructorAssignmentMockData";
import type {
  AssignmentReferenceFileDto,
  AssignmentRequirementItemDto,
  AssignmentSubmissionStepDto,
  InstructorCreateAssignmentDataDto,
} from "../types";

export interface InstructorCreateAssignmentViewProps {
  initialData?: InstructorCreateAssignmentDataDto;
  courseSlug?: string;
  lessonId?: string;
  className?: string;
}

export function InstructorCreateAssignmentView({
  initialData = MOCK_INSTRUCTOR_ASSIGNMENT_DATA,
  courseSlug,
  lessonId,
  className,
}: InstructorCreateAssignmentViewProps) {
  const t = useTranslations("instructorAssignment");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const effectiveSlug =
    courseSlug || initialData.courseSlug || "complete-digital-marketing-masterclass-b25";

  // Tab state: "edit" | "preview"
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");

  // Basic Form States
  const [assignmentTitle, setAssignmentTitle] = useState<string>(
    initialData.assignmentTitle,
  );
  const [totalMarks, setTotalMarks] = useState<string>(initialData.totalMarks);
  const [passingScore, setPassingScore] = useState<string>(initialData.passingScore);
  const [dueDate, setDueDate] = useState<string>(initialData.dueDate);

  // Student Salutation & Content
  const [greeting, setGreeting] = useState<string>(initialData.greeting);
  const [overview, setOverview] = useState<string>(initialData.overview);
  const [expectationsHighlight, setExpectationsHighlight] = useState<string>(
    initialData.expectationsHighlight,
  );

  // Dynamic Requirements Checklist
  const [requirements, setRequirements] = useState<AssignmentRequirementItemDto[]>(
    initialData.requirements,
  );

  // Dynamic Submission Steps
  const [submissionSteps, setSubmissionSteps] = useState<AssignmentSubmissionStepDto[]>(
    initialData.submissionSteps,
  );

  // Reference Files (Instructor Attachments)
  const [referenceFiles, setReferenceFiles] = useState<AssignmentReferenceFileDto[]>(
    initialData.referenceFiles,
  );

  // UI Feedback States
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [dragActive, setDragActive] = useState<boolean>(false);

  // Bengali number formatter
  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  // Requirement handlers
  const handleAddRequirement = () => {
    const newId = `req-${Date.now()}`;
    setRequirements((prev) => [...prev, { id: newId, text: "" }]);
  };

  const handleUpdateRequirement = (id: string, text: string) => {
    setRequirements((prev) =>
      prev.map((r) => (r.id === id ? { ...r, text } : r)),
    );
  };

  const handleRemoveRequirement = (id: string) => {
    if (requirements.length <= 1) {
      showToast(t("missingFieldsToast"));
      return;
    }
    setRequirements((prev) => prev.filter((r) => r.id !== id));
  };

  // Step handlers
  const handleAddStep = () => {
    const newId = `step-${Date.now()}`;
    const nextStepNumber = submissionSteps.length + 1;
    setSubmissionSteps((prev) => [
      ...prev,
      { id: newId, stepNumber: nextStepNumber, text: "" },
    ]);
  };

  const handleUpdateStep = (id: string, text: string) => {
    setSubmissionSteps((prev) =>
      prev.map((s) => (s.id === id ? { ...s, text } : s)),
    );
  };

  const handleRemoveStep = (id: string) => {
    if (submissionSteps.length <= 1) {
      showToast(t("missingFieldsToast"));
      return;
    }
    setSubmissionSteps((prev) => {
      const filtered = prev.filter((s) => s.id !== id);
      return filtered.map((s, idx) => ({ ...s, stepNumber: idx + 1 }));
    });
  };

  // File upload handlers
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      const newFiles: AssignmentReferenceFileDto[] = Array.from(e.target.files).map(
        (file) => {
          const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
          return {
            id: `file-${Date.now()}-${file.name}`,
            name: file.name,
            size: `${sizeMb} MB`,
            type: file.type,
            uploadedAt: "Just now",
          };
        },
      );
      setReferenceFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      const newFiles: AssignmentReferenceFileDto[] = Array.from(
        e.dataTransfer.files,
      ).map((file) => {
        const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
        return {
          id: `file-${Date.now()}-${file.name}`,
          name: file.name,
          size: `${sizeMb} MB`,
          type: file.type,
          uploadedAt: "Just now",
        };
      });
      setReferenceFiles((prev) => [...prev, ...newFiles]);
    }
  };

  const handleRemoveFile = (fileId: string) => {
    setReferenceFiles((prev) => prev.filter((f) => f.id !== fileId));
  };

  const persistAssignment = async (successMessage: string) => {
    if (!lessonId) {
      showToast(t("loadError"));
      return;
    }
    if (!assignmentTitle.trim() || !overview.trim() || requirements.length === 0) {
      showToast(t("missingFieldsToast"));
      return;
    }
    setIsSaving(true);
    try {
      await saveInstructorAssignment(effectiveSlug, lessonId, {
        assignmentTitle: assignmentTitle.trim(),
        overview: overview.trim(),
        dueDate: toApiDueDate(dueDate),
        totalMarks,
        passingScore,
        requirements: requirements.map((item) => item.text.trim()).filter(Boolean),
      });
      showToast(successMessage);
    } catch (error: unknown) {
      showToast(instructorCourseApiErrorMessage(error, t("saveError")));
    } finally {
      setIsSaving(false);
    }
  };

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    void persistAssignment(t("assignmentSavedToast"));
  };

  const handleSaveDraft = () => {
    void persistAssignment(t("draftSavedToast"));
  };

  return (
    <div className={cn("flex w-full flex-col gap-6", className)}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Back Link */}
      <div>
        <Link
          href={`/instructor/dashboard/courses/${effectiveSlug}`}
          className="inline-flex items-center gap-1.5 font-manrope text-sm font-medium text-neutral-700 transition-colors hover:text-[#FD640F]"
        >
          <ChevronLeft className="size-4" />
          <span>{t("back")}</span>
        </Link>
      </div>

      {/* 2. Page Header & View Toggle Tabs */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        {/* Tab Switcher: Edit vs Live Student Preview */}
        <div className="flex items-center gap-1.5 rounded-xl bg-neutral-200/70 p-1 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setActiveTab("edit")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all",
              activeTab === "edit"
                ? "bg-white text-neutral-900 shadow-xs"
                : "text-neutral-600 hover:text-neutral-900",
            )}
          >
            <PenSquare className="size-3.5" />
            <span>{t("editTab")}</span>
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("preview")}
            className={cn(
              "inline-flex cursor-pointer items-center gap-2 rounded-lg px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-all",
              activeTab === "preview"
                ? "bg-white text-neutral-900 shadow-xs"
                : "text-neutral-600 hover:text-neutral-900",
            )}
          >
            <Eye className="size-3.5" />
            <span>{t("previewTab")}</span>
          </button>
        </div>
      </div>

      {/* 3. MAIN CONTENT: EDIT MODE */}
      {activeTab === "edit" ? (
        <form
          onSubmit={handlePublish}
          className="flex w-full flex-col gap-8 rounded-[12px] bg-[#FAFAFA] p-6 sm:p-8 lg:p-10 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 outline-[#F3F4F6] -outline-offset-1"
        >
          {/* Section A: Assignment Basic Details */}
          <div className="flex flex-col gap-4">
            <h2 className="font-manrope text-base sm:text-lg font-bold text-[#111827]">
              {t("basicDetailsHeader")}
            </h2>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {/* Assignment Title */}
              <div className="flex flex-col gap-1.5 sm:col-span-2">
                <label className="font-plus-jakarta-sans text-xs font-semibold text-[#374151]">
                  {t("assignmentTitleLabel")}
                </label>
                <input
                  type="text"
                  value={assignmentTitle}
                  onChange={(e) => setAssignmentTitle(e.target.value)}
                  placeholder={t("assignmentTitlePlaceholder")}
                  className="w-full rounded-[8px] bg-white px-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-900 outline outline-1 outline-[#D1D5DB] placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                  required
                />
              </div>

              {/* Total Marks */}
              <div className="flex flex-col gap-1.5">
                <label className="font-plus-jakarta-sans text-xs font-semibold text-[#374151]">
                  {t("totalMarksLabel")}
                </label>
                <input
                  type="text"
                  value={totalMarks}
                  onChange={(e) => setTotalMarks(e.target.value)}
                  placeholder={t("totalMarksPlaceholder")}
                  className="w-full rounded-[8px] bg-white px-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-900 outline outline-1 outline-[#D1D5DB] placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                />
              </div>

              {/* Passing Score */}
              <div className="flex flex-col gap-1.5">
                <label className="font-plus-jakarta-sans text-xs font-semibold text-[#374151]">
                  {t("passingScoreLabel")}
                </label>
                <input
                  type="text"
                  value={passingScore}
                  onChange={(e) => setPassingScore(e.target.value)}
                  placeholder={t("passingScorePlaceholder")}
                  className="w-full rounded-[8px] bg-white px-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-900 outline outline-1 outline-[#D1D5DB] placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                />
              </div>

              {/* Due Date */}
              <div className="flex flex-col gap-1.5 sm:col-span-2 lg:col-span-4">
                <label className="font-plus-jakarta-sans text-xs font-semibold text-[#374151]">
                  {t("dueDateLabel")}
                </label>
                <div className="relative max-w-sm">
                  <input
                    type="text"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    placeholder={t("dueDatePlaceholder")}
                    className="w-full rounded-[8px] bg-white pl-10 pr-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-900 outline outline-1 outline-[#D1D5DB] placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                  />
                  <Calendar className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-neutral-400" />
                </div>
              </div>
            </div>
          </div>

          <hr className="border-neutral-200" />

          {/* Section B: Salutation, Overview & Highlight Callout */}
          <div className="flex flex-col gap-5">
            <h2 className="font-manrope text-base sm:text-lg font-bold text-[#111827]">
              {t("greetingLabel")}
            </h2>

            {/* Salutation Input */}
            <div className="flex flex-col gap-1.5">
              <input
                type="text"
                value={greeting}
                onChange={(e) => setGreeting(e.target.value)}
                placeholder={t("greetingPlaceholder")}
                className="w-full rounded-[8px] bg-white px-3.5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-neutral-900 outline outline-1 outline-[#D1D5DB] placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
              />
            </div>

            {/* Overview Textarea */}
            <div className="flex flex-col gap-1.5">
              <label className="font-plus-jakarta-sans text-xs font-semibold text-[#374151]">
                {t("overviewLabel")}
              </label>
              <textarea
                rows={3}
                value={overview}
                onChange={(e) => setOverview(e.target.value)}
                placeholder={t("overviewPlaceholder")}
                className="w-full rounded-[8px] bg-white p-3.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-900 outline outline-1 outline-[#D1D5DB] placeholder:text-neutral-400 focus:outline-2 focus:outline-black"
                required
              />
            </div>

            {/* Callout Box */}
            <div className="flex flex-col gap-1.5">
              <label className="flex items-center gap-2 font-plus-jakarta-sans text-xs font-semibold text-[#374151]">
                <span>{t("calloutLabel")}</span>
                <span className="rounded bg-orange-100 px-1.5 py-0.5 text-[10px] font-bold text-[#FD640F]">
                  Highlighted
                </span>
              </label>
              <textarea
                rows={2}
                value={expectationsHighlight}
                onChange={(e) => setExpectationsHighlight(e.target.value)}
                placeholder={t("calloutPlaceholder")}
                className="w-full rounded-[8px] border border-[#FD640F]/30 bg-[#FFF9F5] p-3.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-800 placeholder:text-neutral-400 focus:outline-2 focus:outline-[#FD640F]"
              />
            </div>
          </div>

          <hr className="border-neutral-200" />

          {/* Section C: Assignment Requirements & Deliverables */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-manrope text-base sm:text-lg font-bold text-[#111827]">
                  {t("requirementsHeader")}
                </h2>
                <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                  {t("requirementsSub")}
                </p>
              </div>
              <span className="rounded-full bg-neutral-200/80 px-2.5 py-0.5 font-inter text-xs font-medium text-neutral-700">
                {formatNumber(requirements.length)}
              </span>
            </div>

            <div className="flex flex-col gap-3">
              {requirements.map((req, idx) => (
                <div
                  key={req.id}
                  className="flex items-center gap-3 rounded-[10px] bg-white p-2.5 sm:p-3 outline outline-1 outline-[#E5E7EB]"
                >
                  <div className="flex size-7 shrink-0 items-center justify-center rounded-full bg-emerald-500/10 text-emerald-600">
                    <FileCheck className="size-4" />
                  </div>
                  <input
                    type="text"
                    value={req.text}
                    onChange={(e) => handleUpdateRequirement(req.id, e.target.value)}
                    placeholder={`${t("requirementPlaceholder")} (${idx + 1})`}
                    className="flex-1 bg-transparent font-plus-jakarta-sans text-xs sm:text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                  />
                  {requirements.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveRequirement(req.id)}
                      className="cursor-pointer p-1 text-neutral-400 transition-colors hover:text-red-500"
                      title={t("remove")}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddRequirement}
              className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-dashed border-neutral-300 bg-white py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-neutral-700 transition-colors hover:border-black hover:text-black"
            >
              <Plus className="size-4" />
              <span>{t("addRequirementBtn")}</span>
            </button>
          </div>

          <hr className="border-neutral-200" />

          {/* Section D: What You Need to Upload & How to Submit */}
          <div className="flex flex-col gap-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-manrope text-base sm:text-lg font-bold text-[#111827]">
                  {t("submissionStepsHeader")}
                </h2>
                <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                  {t("submissionStepsSub")}
                </p>
              </div>
              <span className="rounded-full bg-neutral-200/80 px-2.5 py-0.5 font-inter text-xs font-medium text-neutral-700">
                {formatNumber(submissionSteps.length)}
              </span>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {submissionSteps.map((step) => (
                <div
                  key={step.id}
                  className="flex items-start gap-3 rounded-[10px] bg-white p-3 outline outline-1 outline-[#E5E7EB]"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#121212] font-mono text-xs font-bold text-white mt-0.5">
                    {formatNumber(step.stepNumber)}
                  </span>
                  <textarea
                    rows={2}
                    value={step.text}
                    onChange={(e) => handleUpdateStep(step.id, e.target.value)}
                    placeholder={`${t("stepPlaceholder")} (${step.stepNumber})`}
                    className="flex-1 resize-none bg-transparent font-plus-jakarta-sans text-xs sm:text-sm text-neutral-900 outline-none placeholder:text-neutral-400"
                  />
                  {submissionSteps.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveStep(step.id)}
                      className="cursor-pointer p-1 text-neutral-400 transition-colors hover:text-red-500 mt-0.5"
                      title={t("remove")}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={handleAddStep}
              className="mt-1 inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] border border-dashed border-neutral-300 bg-white py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-neutral-700 transition-colors hover:border-black hover:text-black"
            >
              <Plus className="size-4" />
              <span>{t("addStepBtn")}</span>
            </button>
          </div>

          <hr className="border-neutral-200" />

          {/* Section E: Upload Reference Materials & Starter Kits */}
          <div className="flex flex-col gap-4">
            <div>
              <h2 className="font-manrope text-base sm:text-lg font-bold text-[#111827]">
                {t("referenceFilesHeader")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                {t("referenceFilesSub")}
              </p>
            </div>

            {/* Drag & Drop File Zone */}
            <div
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
              className={cn(
                "relative flex flex-col items-center justify-center rounded-[14px] border-2 border-dashed p-7 text-center transition-all",
                dragActive
                  ? "border-[#FD640F] bg-orange-50/40"
                  : "border-neutral-300 bg-white hover:border-neutral-400",
              )}
            >
              <input
                type="file"
                multiple
                onChange={handleFileSelect}
                className="absolute inset-0 cursor-pointer opacity-0"
              />
              <div className="flex size-12 items-center justify-center rounded-full bg-neutral-100 text-neutral-600 mb-3">
                <UploadCloud className="size-6" />
              </div>
              <p className="font-plus-jakarta-sans text-xs sm:text-sm font-bold text-neutral-900">
                {t("dragDropTitle")}
              </p>
              <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                {t("dragDropSub")}
              </p>
              <p className="mt-2 text-[11px] font-medium text-neutral-400">
                {t("supportedFormats")}
              </p>
              <button
                type="button"
                className="mt-3.5 inline-flex pointer-events-none items-center gap-1.5 rounded-full bg-[#121212] px-4 py-1.5 text-xs font-semibold text-white shadow-xs"
              >
                {t("browseFilesBtn")}
              </button>
            </div>

            {/* List of Attached Reference Files */}
            {referenceFiles.length > 0 && (
              <div className="flex flex-col gap-2.5 mt-2">
                <span className="font-plus-jakarta-sans text-xs font-semibold text-neutral-600">
                  {t("attachedFilesList", { count: formatNumber(referenceFiles.length) })}
                </span>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {referenceFiles.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between gap-3 rounded-[10px] border border-neutral-200 bg-white p-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-neutral-100 text-neutral-700">
                          <Paperclip className="size-4" />
                        </div>
                        <div className="flex flex-col min-w-0">
                          <span className="truncate font-plus-jakarta-sans text-xs font-medium text-neutral-900">
                            {file.name}
                          </span>
                          <span className="font-plus-jakarta-sans text-[11px] text-neutral-500">
                            {file.size}
                          </span>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleRemoveFile(file.id)}
                        className="cursor-pointer p-1 text-neutral-400 transition-colors hover:text-red-500"
                        title={t("remove")}
                      >
                        <Trash2 className="size-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <hr className="border-neutral-200" />

          {/* Action Bar */}
          <div className="flex flex-col-reverse items-stretch gap-3 sm:flex-row sm:items-center sm:justify-end">
            <button
              type="button"
              onClick={handleSaveDraft}
              disabled={isSaving}
              className="inline-flex cursor-pointer items-center justify-center rounded-[8px] border border-neutral-300 bg-white px-5 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {t("saveDraftBtn")}
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-6 py-2.5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[#FD640F] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Send className="size-4" />
              <span>{t("publishAssignmentBtn")}</span>
            </button>
          </div>
        </form>
      ) : (
        /* ============================================================== */
        /* 4. PREVIEW TAB: Exact Student View Matching User's Screenshot  */
        /* ============================================================== */
        <div className="flex w-full flex-col gap-6">
          {/* Informational Banner */}
          <div className="flex items-center gap-2.5 rounded-xl border border-blue-200 bg-blue-50 px-4 py-3 text-xs sm:text-sm text-blue-900">
            <Eye className="size-4 shrink-0 text-blue-600" />
            <span>{t("previewNotice")}</span>
          </div>

          {/* Student Black Header Bar */}
          <div className="flex items-center justify-between rounded-[14px] bg-[#111111] px-4 py-3 text-white shadow-sm sm:px-5">
            <div className="flex items-center gap-3">
              <div className="flex size-7 items-center justify-center rounded-full bg-white/10 text-white">
                <ArrowLeft className="size-4" />
              </div>
              <h2 className="font-manrope text-sm font-semibold sm:text-base">
                Text Instructions: {assignmentTitle || "Capstone Project"}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex size-8 items-center justify-center rounded-[8px] bg-white/10 text-white">
                <FileText className="size-4" />
              </div>
              <div className="flex size-8 items-center justify-center rounded-[8px] bg-white/10 text-neutral-300">
                <Bookmark className="size-4" />
              </div>
            </div>
          </div>

          {/* Student White Card Container */}
          <div className="flex w-full flex-col gap-6 rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-7 lg:p-8">
            {/* Greeting & Overview */}
            <div className="flex flex-col gap-2">
              <h2 className="font-manrope text-lg font-bold text-neutral-900 sm:text-xl">
                {greeting || "Hello Developers & Marketers,"}
              </h2>
              <p className="font-plus-jakarta-sans text-sm leading-relaxed text-neutral-700 sm:text-base">
                {overview ||
                  "This capstone project evaluates your end-to-end digital marketing expertise."}
              </p>
            </div>

            {/* Expectations / Highlight Box */}
            {expectationsHighlight && (
              <div className="rounded-[14px] border border-orange-500/20 bg-orange-500/5 p-4 sm:p-5">
                <p className="font-plus-jakarta-sans text-sm leading-relaxed text-neutral-800 sm:text-base">
                  {expectationsHighlight}
                </p>
              </div>
            )}

            {/* Assignment Requirements Checklist */}
            <div className="flex flex-col gap-3">
              <h3 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
                Assignment Requirements:
              </h3>
              <ul className="flex flex-col gap-2.5">
                {requirements.map((req, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 rounded-[10px] bg-[#FAF8F5] p-3 text-xs text-neutral-800 sm:text-sm border border-neutral-200/60"
                  >
                    <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600">
                      <FileCheck className="size-3" />
                    </div>
                    <span className="font-plus-jakarta-sans leading-relaxed">
                      {req.text}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Submission Guidelines / Steps */}
            <div className="flex flex-col gap-3 border-t border-neutral-200/70 pt-5">
              <h3 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
                What You Need to Upload & How to Submit:
              </h3>
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {submissionSteps.map((step, idx) => (
                  <div
                    key={idx}
                    className="flex items-start gap-3 rounded-[12px] border border-neutral-200/70 bg-white p-3.5 shadow-2xs"
                  >
                    <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#121212] font-mono text-xs font-bold text-white">
                      {idx + 1}
                    </span>
                    <p className="font-plus-jakarta-sans text-xs leading-relaxed text-neutral-700 sm:text-sm">
                      {step.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Attached Reference Materials (if any) */}
            {referenceFiles.length > 0 && (
              <div className="flex flex-col gap-3 border-t border-neutral-200/70 pt-5">
                <h3 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
                  Instructor Reference Materials:
                </h3>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                  {referenceFiles.map((file) => (
                    <div
                      key={file.id}
                      className="flex items-center justify-between gap-3 rounded-[10px] border border-neutral-200 bg-[#FAF8F5] p-3 shadow-2xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <Paperclip className="size-4 text-neutral-500 shrink-0" />
                        <div className="flex flex-col min-w-0">
                          <span className="truncate font-plus-jakarta-sans text-xs font-medium text-neutral-900">
                            {file.name}
                          </span>
                          <span className="font-plus-jakarta-sans text-[11px] text-neutral-500">
                            {file.size}
                          </span>
                        </div>
                      </div>
                      <span className="text-[#FD640F] p-1">
                        <Download className="size-4" />
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Bottom Bar: Due Date & Action Buttons */}
            <div className="flex flex-col items-stretch gap-3 border-t border-neutral-200/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-2 text-xs text-neutral-500 font-plus-jakarta-sans">
                <Clock className="size-4 text-neutral-400" />
                <span>Due Date: {dueDate || "15 February, 2027"}</span>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center justify-center rounded-[10px] border border-neutral-300 bg-white px-4 py-2 text-xs sm:text-sm font-semibold text-neutral-600 opacity-60"
                >
                  View Evaluation & Marks
                </button>
                <button
                  type="button"
                  disabled
                  className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-[10px] bg-[#FD640F] px-5 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs opacity-80"
                >
                  <span>Submit Your Assignment</span>
                  <Send className="size-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
