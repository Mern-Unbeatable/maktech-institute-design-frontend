"use client";

import {
  AlertCircle,
  ArrowLeft,
  Bookmark,
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  FileText,
  RefreshCw,
  Send,
  Trash2,
  UploadCloud,
  X,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

import type { StudentLearningItemDto } from "../types";

export interface AssignmentWorkspaceViewProps {
  item: StudentLearningItemDto;
  onSubmitted?: () => void;
  onSubmitWork?: (payload: {
    file: File | null;
    link: string;
    notes: string;
  }) => Promise<void>;
  onRecheck?: () => Promise<void>;
  onNavigateBack?: () => void;
  className?: string;
}

export function AssignmentWorkspaceView({
  item,
  onSubmitted,
  onSubmitWork,
  onRecheck,
  onNavigateBack,
  className,
}: AssignmentWorkspaceViewProps) {
  const t = useTranslations("studentLearning");
  const ti = useTranslations("studentLearning.instructions");
  const te = useTranslations("studentLearning.evaluation");
  const ta = useTranslations("studentLearning.assignment");

  // Determine active view mode: "instructions" | "evaluation"
  const [viewMode, setViewMode] = useState<"instructions" | "evaluation">(() => {
    if (item.type === "text_instruction") return "instructions";
    return item.evaluationStatus === "evaluated" ? "evaluation" : "instructions";
  });

  const [isBookmarked, setIsBookmarked] = useState<boolean>(false);
  const [showSubmissionModal, setShowSubmissionModal] = useState<boolean>(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState<boolean>(false);
  const [recheckRequested, setRecheckRequested] = useState<boolean>(false);

  // Submission Form States
  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [selectedUpload, setSelectedUpload] = useState<File | null>(null);
  const [externalLink, setExternalLink] = useState<string>("");
  const [instructorNotes, setInstructorNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [_isSubmitted, setIsSubmitted] = useState<boolean>(item.completed);
  const [dragActive, setDragActive] = useState<boolean>(false);

  // Requirements & Steps
  const defaultRequirements = [
    "Comprehensive Campaign Setup & Structure with proper match types, negative keywords, and budget distribution.",
    "Clean documentation and strategy presentation (.pdf, .docx, or Google Docs).",
    "Live working ad campaign preview, portfolio deployment, or creative screenshot deliverables.",
    "High-converting copy variations (minimum 5 headlines and 3 descriptions).",
  ];

  const defaultSteps = [
    "Review and verify all requirements listed above before uploading your work.",
    "Prepare your project files or external project URL (Google Drive, GitHub, Figma).",
    "Ensure any cloud link has public viewing permissions enabled ('Anyone with the link can view').",
    "Click the 'Submit Your Assignment' button, attach your deliverables, and confirm submission.",
  ];

  const requirements = item.instructionsRequirements ?? defaultRequirements;

  const steps =
    item.instructionsSubmissionSteps && item.instructionsSubmissionSteps.length > 0
      ? item.instructionsSubmissionSteps
      : defaultSteps;

  const score = item.evaluationScore ?? 0;
  const maxScore = item.evaluationMaxScore ?? (item.assignmentPoints || 30);
  const isZeroScore = score === 0;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setSelectedUpload(file);
      setSelectedFile({
        name: file.name,
        size: `${sizeMb} MB`,
      });
    }
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
      setSelectedUpload(file);
      setSelectedFile({
        name: file.name,
        size: `${sizeMb} MB`,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    const finish = () => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      setShowSubmissionModal(false);
      setViewMode("evaluation");
      if (onSubmitted) {
        onSubmitted();
      }
    };

    if (!onSubmitWork) {
      setTimeout(finish, 1000);
      return;
    }

    void onSubmitWork({
      file: selectedUpload,
      link: externalLink.trim(),
      notes: instructorNotes.trim(),
    })
      .then(finish)
      .catch(() => setIsSubmitting(false));
  };

  const handleRecheck = () => {
    if (onRecheck) {
      void onRecheck().then(() => {
        setRecheckRequested(true);
        setTimeout(() => setRecheckRequested(false), 4000);
      });
      return;
    }
    setRecheckRequested(true);
    setTimeout(() => setRecheckRequested(false), 4000);
  };

  return (
    <div className={cn("flex w-full flex-col gap-4", className)}>
      {/* ============================================================== */}
      {/* 1. TOP HEADER BAR (Exact match to Reference Images 2 & 3)        */}
      {/* ============================================================== */}
      <div className="flex items-center justify-between rounded-[14px] bg-[#111111] px-4 py-3 text-white shadow-sm sm:px-5">
        {/* Left: Back button + Title */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={() => {
              if (onNavigateBack) onNavigateBack();
            }}
            className="flex size-7 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-[#FD640F] hover:text-white"
            aria-label="Back"
          >
            <ArrowLeft className="size-4" />
          </button>

          <h2 className="font-manrope text-sm font-semibold sm:text-base">
            {viewMode === "instructions"
              ? ti("headerTitle", { title: item.title })
              : te("headerTitle", { title: item.title })}
          </h2>
        </div>

        {/* Right: Quick Action Icons (Document toggle & Bookmark toggle) */}
        <div className="flex items-center gap-2">
          {/* Switch View Toggle */}
          <button
            type="button"
            onClick={() =>
              setViewMode((prev) =>
                prev === "instructions" ? "evaluation" : "instructions",
              )
            }
            title={
              viewMode === "instructions"
                ? te("mySubmissionBtn")
                : ti("submitAssignmentBtn")
            }
            className={cn(
              "flex size-8 items-center justify-center rounded-[8px] transition-colors",
              viewMode === "instructions"
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-[#FD640F] text-white",
            )}
          >
            <FileText className="size-4" />
          </button>

          {/* Bookmark Button */}
          <button
            type="button"
            onClick={() => setIsBookmarked((prev) => !prev)}
            aria-label={t("notesTab.bookmarkThis")}
            className={cn(
              "flex size-8 items-center justify-center rounded-[8px] transition-colors",
              isBookmarked
                ? "bg-[#FD640F] text-white"
                : "bg-white/10 text-neutral-300 hover:bg-white/20 hover:text-white",
            )}
          >
            <Bookmark
              className={cn("size-4", isBookmarked && "fill-white")}
            />
          </button>
        </div>
      </div>

      {/* ============================================================== */}
      {/* 2. MAIN CONTAINER: Text Instructions View (Image 2)             */}
      {/* ============================================================== */}
      {viewMode === "instructions" && (
        <div className="flex w-full flex-col gap-6 rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-7 lg:p-8">
          {/* Bengali / English Greeting */}
          <div className="flex flex-col gap-2">
            <h1 className="font-manrope text-lg font-bold text-neutral-900 sm:text-xl">
              {item.instructionsGreeting || ti("greeting")}
            </h1>
            <p className="font-plus-jakarta-sans text-sm leading-relaxed text-neutral-700 sm:text-base">
              {item.instructionsOverview || ti("intro")}
            </p>
          </div>

          {/* Expectations / Uniqueness Paragraph */}
          <div className="rounded-[14px] border border-orange-500/20 bg-orange-500/5 p-4 sm:p-5">
            <p className="font-plus-jakarta-sans text-sm leading-relaxed text-neutral-800 sm:text-base">
              {item.instructionsExpectations || ti("expectations")}
            </p>
          </div>

          {/* Section: Requirements Checklist */}
          <div className="flex flex-col gap-3">
            <h2 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
              {ti("requirementsHeading")}
            </h2>
            <ul className="flex flex-col gap-2.5">
              {requirements.map((req, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-3 rounded-[10px] bg-[#FAF8F5] p-3 text-xs text-neutral-800 sm:text-sm border border-neutral-200/60"
                >
                  <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-600">
                    <FileCheck className="size-3" />
                  </div>
                  <span className="font-plus-jakarta-sans leading-relaxed">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Section: How to Submit & What to Upload */}
          <div className="flex flex-col gap-3 border-t border-neutral-200/70 pt-5">
            <h2 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
              {ti("submissionGuideHeading")}
            </h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {steps.map((step, idx) => (
                <div
                  key={idx}
                  className="flex items-start gap-3 rounded-[12px] border border-neutral-200/70 bg-white p-3.5 shadow-2xs"
                >
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-[#121212] font-mono text-xs font-bold text-white">
                    {idx + 1}
                  </span>
                  <p className="font-plus-jakarta-sans text-xs leading-relaxed text-neutral-700 sm:text-sm">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CTA Footer Bar */}
          <div className="flex flex-col items-stretch gap-3 border-t border-neutral-200/70 pt-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-neutral-500">
              <Clock className="size-4 text-neutral-400" />
              <span>
                {ta("dueLabel")} {item.dateText}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setViewMode("evaluation")}
                className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-[10px] border border-neutral-300 bg-white px-4 py-2.5 font-manrope text-xs font-semibold text-neutral-700 transition-colors hover:bg-neutral-50 sm:text-sm"
              >
                <span>{ti("viewEvaluationBtn")}</span>
              </button>

              <button
                type="button"
                onClick={() => setShowSubmissionModal(true)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[10px] bg-[#FD640F] px-5 py-2.5 font-manrope text-xs font-semibold text-white shadow-xs transition-all hover:bg-[#e05508] active:scale-98 sm:text-sm"
              >
                <span>{ti("submitAssignmentBtn")}</span>
                <Send className="size-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 3. MAIN CONTAINER: Assignment Evaluation & Marks Card (Image 3) */}
      {/* ============================================================== */}
      {viewMode === "evaluation" && (
        <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-[20px] border border-neutral-800 bg-[#141211] p-8 text-center text-white shadow-lg sm:p-12 lg:p-16">
          {/* Recheck Toast Notification */}
          {recheckRequested && (
            <div className="absolute top-4 z-20 flex items-center gap-2 rounded-[10px] border border-emerald-500/30 bg-emerald-950/80 px-4 py-2 text-xs font-medium text-emerald-300 shadow-lg backdrop-blur-md">
              <CheckCircle2 className="size-4" />
              <span>{te("recheckSuccess")}</span>
            </div>
          )}

          {/* Glowing Radial Score Ring (Exact match to Image 3) */}
          <div className="relative my-4 flex size-36 items-center justify-center sm:size-44">
            {/* Outer Radial Glow */}
            <div
              className={cn(
                "absolute inset-0 rounded-full blur-xl opacity-60 animate-pulse",
                isZeroScore
                  ? "bg-red-600/50"
                  : score >= maxScore * 0.8
                  ? "bg-emerald-600/50"
                  : "bg-amber-600/50",
              )}
            />

            {/* Glowing Ring Border */}
            <div
              className={cn(
                "relative flex size-32 items-center justify-center rounded-full border-4 shadow-2xl sm:size-36",
                isZeroScore
                  ? "border-[#E11D48] bg-[#2A1115]"
                  : score >= maxScore * 0.8
                  ? "border-emerald-500 bg-[#0C2417]"
                  : "border-amber-500 bg-[#291A07]",
              )}
            >
              {/* Center White Score Badge */}
              <div className="flex size-24 items-center justify-center rounded-full bg-white shadow-inner sm:size-28">
                <span className="font-manrope text-xl font-extrabold tracking-tight text-neutral-900 sm:text-2xl">
                  {score}/{maxScore}
                </span>
              </div>
            </div>
          </div>

          {/* Status Headline */}
          <h1
            className={cn(
              "font-manrope text-xl font-extrabold tracking-tight sm:text-2xl lg:text-3xl",
              isZeroScore
                ? "text-[#E11D48]"
                : score >= maxScore * 0.8
                ? "text-emerald-400"
                : "text-amber-400",
            )}
          >
            {isZeroScore
              ? te("statusDisappointed")
              : score >= maxScore * 0.8
              ? te("statusExcellent")
              : te("statusPending")}
          </h1>

          {/* Descriptive text */}
          <p className="font-plus-jakarta-sans mt-2 max-w-md text-xs text-neutral-400 sm:text-sm">
            {isZeroScore
              ? te("descDisappointed", { title: item.title, score })
              : score >= maxScore * 0.8
              ? te("descExcellent", { title: item.title, score, max: maxScore })
              : te("descPending")}
          </p>

          {/* Action Buttons: [Recheck] & [My Submission >] */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={handleRecheck}
              className="inline-flex cursor-pointer items-center justify-center rounded-full border border-neutral-600 bg-transparent px-6 py-2.5 font-manrope text-xs font-semibold text-neutral-200 transition-colors hover:border-neutral-400 hover:bg-white/10 active:scale-98 sm:text-sm"
            >
              <RefreshCw className="mr-1.5 size-3.5" />
              <span>{te("recheckBtn")}</span>
            </button>

            <button
              type="button"
              onClick={() => setShowSubmissionModal(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#FD640F] to-[#E11D48] px-6 py-2.5 font-manrope text-xs font-semibold text-white shadow-md transition-all hover:opacity-90 active:scale-98 sm:text-sm"
            >
              <span>{te("mySubmissionBtn")}</span>
              <span>&gt;</span>
            </button>
          </div>

          {/* Link: View Examiner's Feedback */}
          <button
            type="button"
            onClick={() => setShowFeedbackModal(true)}
            className="mt-5 cursor-pointer font-manrope text-xs font-medium text-[#FD640F] underline-offset-4 hover:underline sm:text-sm"
          >
            {te("viewFeedbackBtn")}
          </button>
        </div>
      )}

      {/* ============================================================== */}
      {/* 4. MODAL: Examiner's Feedback Dialog                           */}
      {/* ============================================================== */}
      {showFeedbackModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="flex w-full max-w-lg flex-col gap-5 rounded-[20px] border border-neutral-200 bg-white p-6 shadow-2xl sm:p-7">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
                {te("feedbackModalTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowFeedbackModal(false)}
                className="flex size-7 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Criteria Breakdown */}
            <div className="flex flex-col gap-2.5">
              <h4 className="font-manrope text-xs font-bold uppercase tracking-wider text-neutral-500">
                {te("criteriaBreakdown")}
              </h4>
              <div className="flex flex-col gap-2">
                {(
                  item.evaluationCriteriaBreakdown || [
                    { name: "Campaign Architecture & Match Types", score: 0, max: 10 },
                    { name: "Keyword Strategy & Negative List", score: 0, max: 10 },
                    { name: "Responsive Search Ads Copy", score: 0, max: 10 },
                  ]
                ).map((crit, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between rounded-[8px] bg-neutral-50 p-2.5 text-xs sm:text-sm"
                  >
                    <span className="font-plus-jakarta-sans text-neutral-700">{crit.name}</span>
                    <span className="font-mono font-bold text-neutral-900">
                      {crit.score} / {crit.max}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Mentor Remarks */}
            <div className="flex flex-col gap-1.5 rounded-[12px] border border-amber-500/30 bg-amber-500/10 p-3.5">
              <div className="flex items-center gap-1.5 font-manrope text-xs font-bold text-amber-900">
                <AlertCircle className="size-3.5 text-amber-700" />
                <span>{te("mentorRemarks")}</span>
              </div>
              <p className="font-plus-jakarta-sans text-xs leading-relaxed text-amber-950 sm:text-sm">
                {item.evaluationFeedback ||
                  "The submitted Google Drive link was set to private and could not be accessed by our grading mentor. Please update permissions to 'Anyone with the link can view' and resubmit."}
              </p>
            </div>

            {/* Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowFeedbackModal(false)}
                className="rounded-[8px] border border-neutral-300 bg-white px-4 py-2 font-manrope text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
              >
                {te("closeModal")}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowFeedbackModal(false);
                  setShowSubmissionModal(true);
                }}
                className="rounded-[8px] bg-[#FD640F] px-4 py-2 font-manrope text-xs font-semibold text-white hover:bg-[#e05508]"
              >
                {ta("resubmitButton")}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ============================================================== */}
      {/* 5. MODAL: Submit / Resubmit Assignment Dialog                   */}
      {/* ============================================================== */}
      {showSubmissionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs">
          <div className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-y-auto rounded-[20px] border border-neutral-200 bg-white p-6 shadow-2xl sm:p-7">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <h3 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
                {te("submissionModalTitle")}
              </h3>
              <button
                type="button"
                onClick={() => setShowSubmissionModal(false)}
                className="flex size-7 items-center justify-center rounded-full text-neutral-400 hover:bg-neutral-100 hover:text-neutral-800"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-4">
              {/* Drag & Drop Zone */}
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={handleDrop}
                className={cn(
                  "relative flex flex-col items-center justify-center rounded-[14px] border-2 border-dashed p-6 text-center transition-all",
                  dragActive
                    ? "border-[#FD640F] bg-orange-500/5"
                    : "border-neutral-300 bg-neutral-50/50 hover:border-neutral-400 hover:bg-neutral-50",
                )}
              >
                <input
                  type="file"
                  id="modal-assignment-file"
                  onChange={handleFileChange}
                  className="absolute inset-0 cursor-pointer opacity-0"
                  accept=".pdf,.zip,.docx,.xlsx,.png,.jpg"
                />
                <div className="mb-2 flex size-10 items-center justify-center rounded-full bg-white shadow-xs text-[#FD640F]">
                  <UploadCloud className="size-5" />
                </div>
                <p className="font-manrope text-xs font-semibold text-neutral-900 sm:text-sm">
                  {ta("dragDropText")}
                </p>
                <p className="font-plus-jakarta-sans mt-0.5 text-[11px] text-neutral-500">
                  {ta("supportedFormats")}
                </p>
              </div>

              {/* Selected File Card */}
              {selectedFile && (
                <div className="flex items-center justify-between rounded-[10px] border border-neutral-200 bg-white p-3 shadow-2xs">
                  <div className="flex items-center gap-2.5">
                    <div className="flex size-8 items-center justify-center rounded-[6px] bg-blue-500/10 text-blue-600">
                      <FileText className="size-4" />
                    </div>
                    <div className="flex flex-col">
                      <span className="font-manrope text-xs font-semibold text-neutral-900">
                        {selectedFile.name}
                      </span>
                      <span className="font-plus-jakarta-sans text-[10px] text-neutral-500">
                        {selectedFile.size}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedFile(null)}
                    aria-label="Remove"
                    className="flex size-7 items-center justify-center rounded-[4px] text-neutral-400 hover:bg-neutral-100 hover:text-red-500"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              )}

              {/* External Link Input */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="modal-link-input"
                  className="font-manrope text-xs font-semibold text-neutral-700"
                >
                  {ta("orLink")}
                </label>
                <div className="relative">
                  <ExternalLink className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
                  <input
                    id="modal-link-input"
                    type="url"
                    value={externalLink}
                    onChange={(e) => setExternalLink(e.target.value)}
                    placeholder={ta("linkPlaceholder")}
                    className="font-plus-jakarta-sans w-full rounded-[8px] border border-neutral-300 py-2 pl-9 pr-3 text-xs focus:border-[#FD640F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Notes for Instructor */}
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="modal-notes-input"
                  className="font-manrope text-xs font-semibold text-neutral-700"
                >
                  {ta("notesLabel")}
                </label>
                <textarea
                  id="modal-notes-input"
                  rows={2}
                  value={instructorNotes}
                  onChange={(e) => setInstructorNotes(e.target.value)}
                  placeholder={ta("notesPlaceholder")}
                  className="font-plus-jakarta-sans w-full rounded-[8px] border border-neutral-300 p-2.5 text-xs focus:border-[#FD640F] focus:outline-none"
                />
              </div>

              {/* Submit Buttons */}
              <div className="flex items-center justify-end gap-2.5 pt-3">
                <button
                  type="button"
                  onClick={() => setShowSubmissionModal(false)}
                  className="rounded-[8px] border border-neutral-300 bg-white px-4 py-2 font-manrope text-xs font-semibold text-neutral-700 hover:bg-neutral-50"
                >
                  {te("closeModal")}
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting || (!selectedFile && !externalLink.trim())}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-[8px] bg-[#FD640F] px-5 py-2 font-manrope text-xs font-semibold text-white shadow-xs hover:bg-[#e05508]",
                    (isSubmitting || (!selectedFile && !externalLink.trim())) &&
                      "cursor-not-allowed opacity-60",
                  )}
                >
                  <Send className="size-3.5" />
                  <span>{isSubmitting ? ta("submitting") : ta("submitButton")}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
