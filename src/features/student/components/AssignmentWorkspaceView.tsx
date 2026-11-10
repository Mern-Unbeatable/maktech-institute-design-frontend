"use client";

import {
  CheckCircle2,
  Clock,
  ExternalLink,
  FileCheck,
  FileText,
  FolderGit2,
  Send,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

import type { StudentLearningItemDto } from "../types";

export interface AssignmentWorkspaceViewProps {
  item: StudentLearningItemDto;
  onSubmitted?: () => void;
  className?: string;
}

export function AssignmentWorkspaceView({
  item,
  onSubmitted,
  className,
}: AssignmentWorkspaceViewProps) {
  const t = useTranslations("studentLearning.assignment");

  const [selectedFile, setSelectedFile] = useState<{ name: string; size: string } | null>(null);
  const [externalLink, setExternalLink] = useState<string>("");
  const [notes, setNotes] = useState<string>("");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);
  const [isSubmitted, setIsSubmitted] = useState<boolean>(item.completed);
  const [dragActive, setDragActive] = useState<boolean>(false);

  const defaultDeliverables = [
    "Comprehensive Project Strategy Document (.pdf or .docx).",
    "Campaign setup spreadsheets / Keyword research file (.xlsx or Google Sheets).",
    "Ad Creative mockups or screenshots (.png, .jpg or Figma project link).",
  ];

  const deliverables = item.assignmentDeliverables && item.assignmentDeliverables.length > 0
    ? item.assignmentDeliverables
    : defaultDeliverables;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const sizeMb = (file.size / (1024 * 1024)).toFixed(1);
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
      setSelectedFile({
        name: file.name,
        size: `${sizeMb} MB`,
      });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setIsSubmitted(true);
      if (onSubmitted) {
        onSubmitted();
      }
    }, 1200);
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 rounded-[20px] border border-neutral-200/80 bg-white p-5 shadow-xs sm:p-7 lg:p-8",
        className,
      )}
    >
      {/* 1. Assignment Header */}
      <div className="flex flex-col gap-4 border-b border-neutral-200/80 pb-6 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-[14px] border border-blue-500/20 bg-blue-500/10 text-blue-600 sm:size-14">
            <FolderGit2 className="size-6 sm:size-7" />
          </div>
          <div className="flex flex-col">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-[4px] bg-[#FD640F]/15 px-2.5 py-0.5 font-manrope text-xs font-semibold text-[#FD640F]">
                Assignment
              </span>
              {item.moduleTitle && (
                <span className="font-plus-jakarta-sans text-xs text-neutral-500">
                  {item.moduleTitle}
                </span>
              )}
            </div>
            <h1 className="font-manrope mt-1 text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
              {item.title}
            </h1>
          </div>
        </div>

        {/* Due Date & Points Badges */}
        <div className="flex flex-wrap items-center gap-2.5 self-start sm:self-auto">
          <div className="flex items-center gap-1.5 rounded-[8px] bg-neutral-100 px-3 py-1.5 font-manrope text-xs font-medium text-neutral-700">
            <Clock className="size-3.5 text-neutral-500" />
            <span>
              {t("dueLabel")} {item.dateText}
            </span>
          </div>

          <div
            className={cn(
              "flex items-center gap-1.5 rounded-[8px] px-3 py-1.5 font-manrope text-xs font-semibold",
              isSubmitted
                ? "bg-[#009E1D]/15 text-[#009E1D]"
                : "bg-amber-500/15 text-amber-700",
            )}
          >
            <CheckCircle2 className="size-3.5" />
            <span>{isSubmitted ? t("submitted") : t("pending")}</span>
          </div>
        </div>
      </div>

      {/* 2. Success Banner if Submitted */}
      {isSubmitted && (
        <div className="flex items-start gap-3.5 rounded-[16px] border border-[#009E1D]/30 bg-[#009E1D]/5 p-4 sm:p-5">
          <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-[#009E1D] text-white">
            <CheckCircle2 className="size-5" />
          </div>
          <div className="flex flex-1 flex-col">
            <h3 className="font-manrope text-base font-bold text-neutral-900">
              {t("successTitle")}
            </h3>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-600 sm:text-sm">
              {t("successMessage")}
            </p>
            {selectedFile && (
              <span className="font-mono mt-2 text-xs font-medium text-neutral-700">
                {t("fileUploaded", { name: selectedFile.name, size: selectedFile.size })}
              </span>
            )}
          </div>
          <button
            type="button"
            onClick={() => setIsSubmitted(false)}
            className="text-xs font-semibold text-[#FD640F] hover:underline"
          >
            {t("resubmitButton")}
          </button>
        </div>
      )}

      {/* 3. Instructions & Deliverables Overview */}
      <div className="flex flex-col gap-5 rounded-[16px] border border-neutral-200/80 bg-[#FAF8F5] p-5 sm:p-6">
        {/* Brief */}
        <div className="flex flex-col gap-1.5">
          <h2 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
            {t("briefHeading")}
          </h2>
          <p className="font-plus-jakarta-sans text-sm leading-relaxed text-neutral-600">
            {item.assignmentBrief ||
              "Design and execute the campaign strategy according to the industry best practices discussed in this module. Ensure all audience targeting, budget allocation, and creative variations meet standard ROI criteria."}
          </p>
        </div>

        {/* Deliverables Checklist */}
        <div className="flex flex-col gap-2.5 border-t border-neutral-200/70 pt-4">
          <h3 className="font-manrope text-sm font-bold text-neutral-900">
            {t("deliverablesHeading")}
          </h3>
          <ul className="flex flex-col gap-2">
            {deliverables.map((deliv, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2.5 font-plus-jakarta-sans text-xs text-neutral-700 sm:text-sm"
              >
                <div className="mt-0.5 flex size-4 shrink-0 items-center justify-center rounded-full bg-blue-500/15 text-blue-600">
                  <FileCheck className="size-3" />
                </div>
                <span>{deliv}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* 4. Submission Upload Form */}
      {!isSubmitted && (
        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <h2 className="font-manrope text-base font-bold text-neutral-900 sm:text-lg">
            {t("uploadHeading")}
          </h2>

          {/* Drag & Drop File Zone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={handleDrop}
            className={cn(
              "relative flex flex-col items-center justify-center rounded-[16px] border-2 border-dashed p-7 text-center transition-all sm:p-9",
              dragActive
                ? "border-[#FD640F] bg-orange-500/5"
                : "border-neutral-300 bg-neutral-50/50 hover:border-neutral-400 hover:bg-neutral-50",
            )}
          >
            <input
              type="file"
              id="assignment-file"
              onChange={handleFileChange}
              className="absolute inset-0 cursor-pointer opacity-0"
              accept=".pdf,.zip,.docx,.xlsx,.png,.jpg"
            />
            <div className="flex size-12 items-center justify-center rounded-full bg-white shadow-xs text-[#FD640F] mb-3">
              <UploadCloud className="size-6" />
            </div>
            <p className="font-manrope text-sm font-semibold text-neutral-900 sm:text-base">
              {t("dragDropText")}
            </p>
            <p className="font-plus-jakarta-sans mt-1 text-xs text-neutral-500">
              {t("supportedFormats")}
            </p>
          </div>

          {/* Selected File Card */}
          {selectedFile && (
            <div className="flex items-center justify-between rounded-[12px] border border-neutral-200 bg-white p-3.5 shadow-xs">
              <div className="flex items-center gap-3">
                <div className="flex size-9 items-center justify-center rounded-[8px] bg-blue-500/10 text-blue-600">
                  <FileText className="size-5" />
                </div>
                <div className="flex flex-col">
                  <span className="font-manrope text-xs font-semibold text-neutral-900 sm:text-sm">
                    {selectedFile.name}
                  </span>
                  <span className="font-plus-jakarta-sans text-[11px] text-neutral-500">
                    {selectedFile.size}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedFile(null)}
                aria-label="Remove file"
                className="flex size-8 cursor-pointer items-center justify-center rounded-[6px] text-neutral-400 transition-colors hover:bg-neutral-100 hover:text-red-500"
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          )}

          {/* External Project URL Input */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="external-link-input"
              className="font-manrope text-xs font-semibold text-neutral-700"
            >
              {t("orLink")}
            </label>
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-neutral-400">
                <ExternalLink className="size-4" />
              </div>
              <input
                id="external-link-input"
                type="url"
                value={externalLink}
                onChange={(e) => setExternalLink(e.target.value)}
                placeholder={t("linkPlaceholder")}
                className="font-plus-jakarta-sans w-full rounded-[10px] border border-neutral-300 py-2.5 pl-9 pr-3 text-sm focus:border-[#FD640F] focus:outline-none"
              />
            </div>
          </div>

          {/* Notes for Instructor */}
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="instructor-notes-input"
              className="font-manrope text-xs font-semibold text-neutral-700"
            >
              {t("notesLabel")}
            </label>
            <textarea
              id="instructor-notes-input"
              rows={3}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder={t("notesPlaceholder")}
              className="font-plus-jakarta-sans w-full rounded-[10px] border border-neutral-300 p-3 text-sm focus:border-[#FD640F] focus:outline-none"
            />
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end pt-2">
            <button
              type="submit"
              disabled={isSubmitting || (!selectedFile && !externalLink.trim())}
              className={cn(
                "inline-flex cursor-pointer items-center gap-2 rounded-[10px] bg-[#FD640F] px-7 py-3 font-manrope text-sm font-semibold text-white shadow-xs transition-all hover:bg-[#e05508] active:scale-98",
                (isSubmitting || (!selectedFile && !externalLink.trim())) &&
                  "cursor-not-allowed opacity-60",
              )}
            >
              <Send className="size-4" />
              <span>{isSubmitting ? t("submitting") : t("submitButton")}</span>
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
