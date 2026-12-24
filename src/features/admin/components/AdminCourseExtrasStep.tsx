"use client";

import { CloudUpload, Pencil, Plus, Trash2, X } from "lucide-react";
import { useTranslations } from "next-intl";
import { forwardRef, useImperativeHandle, useRef, useState } from "react";

import { FileDropzone } from "@/components/ui/FileDropzone";
import { StarRating } from "@/components/ui/StarRating";
import { cn } from "@/lib/utils/cn";

import type { MediaSourceMode } from "./AdminCourseModulesStep";

export interface ToolLogoDraft {
  id: string;
  source: MediaSourceMode;
  fileName: string | null;
  file: File | null;
  previewUrl: string | null;
  url: string;
}

export interface CourseExtrasDraft {
  tools: ToolLogoDraft[];
  instructorName: string;
  profession: string;
  instructorImageSource: MediaSourceMode;
  instructorImageName: string | null;
  instructorImageFile: File | null;
  instructorImageUrl: string;
  certificateSource: MediaSourceMode;
  certificateName: string | null;
  certificateFile: File | null;
  certificateUrl: string;
  reviews: CourseReviewDraft[];
}

export interface AdminCourseExtrasStepHandle {
  getValue: () => CourseExtrasDraft;
}

function MediaSourceSwitch({
  label,
  value,
  uploadLabel,
  linkLabel,
  onChange,
}: {
  label: string;
  value: MediaSourceMode;
  uploadLabel: string;
  linkLabel: string;
  onChange: (value: MediaSourceMode) => void;
}) {
  return (
    <div
      role="group"
      aria-label={label}
      className="inline-flex rounded-[8px] border border-[#E8E9ED] bg-[#F8F8F8] p-0.5"
    >
      {(
        [
          ["upload", uploadLabel],
          ["link", linkLabel],
        ] as const
      ).map(([source, text]) => {
        const active = value === source;
        return (
          <button
            key={source}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(source)}
            className={cn(
              "font-plus-jakarta-sans cursor-pointer rounded-[6px] px-3 py-1.5 text-xs font-medium transition-colors",
              active
                ? "bg-[#FD640F] text-white"
                : "bg-transparent text-[#697386] hover:text-[#2D3036]",
            )}
          >
            {text}
          </button>
        );
      })}
    </div>
  );
}

export interface CourseReviewDraft {
  id: string;
  reviewerName: string;
  rating: number;
  text: string;
}

export interface AdminCourseExtrasInitialValue {
  tools: Array<{ name: string; logoUrl: string }>;
  instructor: { name: string; profession: string; imageUrl: string };
  certificateUrl: string;
  reviews: Array<{ reviewerName: string; rating: number; text: string }>;
}

export interface AdminCourseExtrasStepProps {
  onBack: () => void;
  onDraft: () => void;
  onUpload: () => void;
  isSaving?: boolean;
  initialValue?: AdminCourseExtrasInitialValue;
  className?: string;
}

const fieldClassName =
  "font-manrope h-10 w-full rounded-[4px] border border-black/20 bg-white px-2.5 text-sm text-[#121212] outline-none placeholder:text-[#697076] focus:border-[#FD640F]";

const labelClassName =
  "font-plus-jakarta-sans text-sm font-medium text-[#2D3036] sm:text-base";

let draftSeq = 0;
function nextDraftId(prefix: string) {
  draftSeq += 1;
  return `${prefix}-${Date.now()}-${draftSeq}`;
}

function createEmptyTool(): ToolLogoDraft {
  return {
    id: nextDraftId("tool"),
    source: "upload",
    fileName: null,
    file: null,
    previewUrl: null,
    url: "",
  };
}

function toolsFromInitial(
  initialValue: AdminCourseExtrasInitialValue | undefined,
): ToolLogoDraft[] {
  if (!initialValue?.tools.length) return [createEmptyTool()];
  return initialValue.tools.map((tool, index) => ({
    id: nextDraftId(`tool-${index + 1}`),
    source: "link",
    fileName: tool.name,
    file: null,
    previewUrl: tool.logoUrl,
    url: tool.logoUrl,
  }));
}

/**
 * Create Course step 3 — tools, instructor, certificate, review.
 * LAYOUT: Tools logo tiles + Upload Other; instructor fields + image; certificate dropzone; review card; Draft/Upload.
 */
export const AdminCourseExtrasStep = forwardRef<
  AdminCourseExtrasStepHandle,
  AdminCourseExtrasStepProps
>(function AdminCourseExtrasStep({
  onBack,
  onDraft,
  onUpload,
  isSaving = false,
  initialValue,
  className,
}, ref) {
  const t = useTranslations("adminCourseForm");
  const toolInputRef = useRef<HTMLInputElement>(null);

  const [tools, setTools] = useState<ToolLogoDraft[]>(() =>
    toolsFromInitial(initialValue),
  );
  const [pendingToolId, setPendingToolId] = useState<string | null>(null);
  const [instructorName, setInstructorName] = useState(
    initialValue?.instructor.name ?? "",
  );
  const [profession, setProfession] = useState(
    initialValue?.instructor.profession ?? "",
  );
  const [instructorImageSource, setInstructorImageSource] =
    useState<MediaSourceMode>(
      initialValue?.instructor.imageUrl ? "link" : "upload",
    );
  const [instructorImageName, setInstructorImageName] = useState<string | null>(
    null,
  );
  const [instructorImageFile, setInstructorImageFile] = useState<File | null>(
    null,
  );
  const [instructorImageUrl, setInstructorImageUrl] = useState(
    initialValue?.instructor.imageUrl ?? "",
  );
  const [certificateSource, setCertificateSource] =
    useState<MediaSourceMode>(initialValue?.certificateUrl ? "link" : "upload");
  const [certificateName, setCertificateName] = useState<string | null>(null);
  const [certificateFile, setCertificateFile] = useState<File | null>(null);
  const [certificateUrl, setCertificateUrl] = useState(
    initialValue?.certificateUrl ?? "",
  );

  useImperativeHandle(ref, () => ({
    getValue: () => ({
      tools,
      instructorName,
      profession,
      instructorImageSource,
      instructorImageName,
      instructorImageFile,
      instructorImageUrl,
      certificateSource,
      certificateName,
      certificateFile,
      certificateUrl,
      reviews,
    }),
  }));
  const [reviews, setReviews] = useState<CourseReviewDraft[]>(() =>
    (initialValue?.reviews ?? []).map((review, index) => ({
      id: nextDraftId(`review-${index + 1}`),
      reviewerName: review.reviewerName,
      rating: review.rating,
      text: review.text,
    })),
  );
  const [editingReviewId, setEditingReviewId] = useState<string | null>(null);
  const [reviewerName, setReviewerName] = useState("");
  const [rating, setRating] = useState(4);
  const [reviewText, setReviewText] = useState("");

  const resetReviewForm = () => {
    setEditingReviewId(null);
    setReviewerName("");
    setReviewText("");
    setRating(4);
  };

  const startEditReview = (item: CourseReviewDraft) => {
    setEditingReviewId(item.id);
    setReviewerName(item.reviewerName);
    setRating(item.rating);
    setReviewText(item.text);
  };

  const saveReview = () => {
    const name = reviewerName.trim();
    const text = reviewText.trim();
    if (!name || !text || rating < 1) return;

    if (editingReviewId) {
      setReviews((prev) =>
        prev.map((review) =>
          review.id === editingReviewId
            ? { ...review, reviewerName: name, rating, text }
            : review,
        ),
      );
    } else {
      setReviews((prev) => [
        ...prev,
        {
          id: nextDraftId("review"),
          reviewerName: name,
          rating,
          text,
        },
      ]);
    }
    resetReviewForm();
  };

  const openToolPicker = (toolId: string) => {
    setPendingToolId(toolId);
    toolInputRef.current?.click();
  };

  const handleToolFile = (files: FileList | null) => {
    const file = files?.[0];
    const targetId = pendingToolId;
    setPendingToolId(null);
    if (!file || !targetId) return;

    const url = URL.createObjectURL(file);
    setTools((prev) =>
      prev.map((tool) => {
        if (tool.id !== targetId) return tool;
        if (tool.previewUrl) URL.revokeObjectURL(tool.previewUrl);
        return { ...tool, fileName: file.name, file, previewUrl: url };
      }),
    );
    if (toolInputRef.current) toolInputRef.current.value = "";
  };

  const addToolSlot = () => {
    setTools((prev) => [...prev, createEmptyTool()]);
  };

  const removeTool = (id: string) => {
    setTools((prev) => {
      if (prev.length <= 1) return prev;
      const target = prev.find((tool) => tool.id === id);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((tool) => tool.id !== id);
    });
  };

  return (
    <div className={cn("flex w-full flex-col gap-8 sm:gap-10", className)}>
      <input
        ref={toolInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/svg+xml"
        className="sr-only"
        onChange={(e) => handleToolFile(e.target.files)}
      />

      {/* Tools */}
      <section className="flex flex-col gap-5 sm:gap-6">
        <h2 className="font-manrope text-lg font-bold tracking-tight text-[#121212] sm:text-xl">
          {t("extras.toolsHeading")}
        </h2>
        <div className="flex flex-col gap-5">
          <div className="flex flex-wrap items-end gap-4 sm:gap-5">
            {tools.map((tool, index) => (
              <div
                key={tool.id}
                className="flex w-full max-w-[280px] flex-col gap-2 sm:w-[220px]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={labelClassName}>
                    {t("extras.logoLabel", { index: index + 1 })}
                  </span>
                  {tools.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeTool(tool.id)}
                      aria-label={t("extras.removeLogo")}
                      title={t("extras.removeLogo")}
                      className="inline-flex size-7 cursor-pointer items-center justify-center rounded-md text-[#CD0000] hover:bg-white"
                    >
                      <Trash2 className="size-3.5" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
                <MediaSourceSwitch
                  label={t("mediaSource.label")}
                  value={tool.source}
                  uploadLabel={t("mediaSource.upload")}
                  linkLabel={t("mediaSource.link")}
                  onChange={(source) =>
                    setTools((prev) =>
                      prev.map((entry) =>
                        entry.id === tool.id ? { ...entry, source } : entry,
                      ),
                    )
                  }
                />
                {tool.source === "link" ? (
                  <input
                    type="url"
                    value={tool.url}
                    onChange={(e) =>
                      setTools((prev) =>
                        prev.map((entry) =>
                          entry.id === tool.id
                            ? { ...entry, url: e.target.value }
                            : entry,
                        ),
                      )
                    }
                    placeholder={t("extras.placeholders.logoLink")}
                    className={fieldClassName}
                    aria-label={t("extras.logoLabel", { index: index + 1 })}
                  />
                ) : (
                  <button
                    type="button"
                    onClick={() => openToolPicker(tool.id)}
                    className="relative flex h-[160px] w-full cursor-pointer flex-col items-center justify-center overflow-hidden rounded-[12px] bg-[#F3EFED] outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)] transition-colors hover:bg-[#EEE8E4] sm:h-[184px]"
                  >
                    {tool.previewUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element -- local blob preview
                      <img
                        src={tool.previewUrl}
                        alt={
                          tool.fileName ??
                          t("extras.logoLabel", { index: index + 1 })
                        }
                        className="h-full w-full object-contain p-4"
                      />
                    ) : (
                      <div className="flex size-14 items-center justify-center rounded-full bg-[rgba(0,31,61,0.05)] text-[#001F3D] sm:size-16">
                        <CloudUpload className="size-6" aria-hidden="true" />
                      </div>
                    )}
                  </button>
                )}
              </div>
            ))}

            <button
              type="button"
              onClick={addToolSlot}
              className="flex h-[160px] w-[140px] cursor-pointer flex-col items-center justify-center gap-3 rounded-[12px] bg-[rgba(253,100,15,0.10)] outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)] transition-opacity hover:opacity-90 sm:h-[184px] sm:w-[180px]"
            >
              <div className="flex size-14 items-center justify-center rounded-full bg-[rgba(0,31,61,0.05)] text-[#001F3D] sm:size-16">
                <Plus className="size-6" aria-hidden="true" />
              </div>
              <span className="font-manrope text-sm font-medium text-[#2D3036] sm:text-base">
                {t("extras.uploadOther")}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Instructor */}
      <section className="flex flex-col gap-5 sm:gap-6">
        <h2 className="font-manrope text-lg font-bold tracking-tight text-[#121212] sm:text-xl">
          {t("extras.instructorHeading")}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
          <label className="flex flex-col gap-2">
            <span className={labelClassName}>{t("extras.instructorName")}</span>
            <input
              type="text"
              value={instructorName}
              onChange={(e) => setInstructorName(e.target.value)}
              placeholder={t("extras.placeholders.instructorName")}
              className={fieldClassName}
            />
          </label>
          <label className="flex flex-col gap-2">
            <span className={labelClassName}>{t("extras.profession")}</span>
            <textarea
              value={profession}
              onChange={(e) => setProfession(e.target.value)}
              placeholder={t("extras.placeholders.profession")}
              rows={4}
              className="font-manrope min-h-[96px] w-full resize-y rounded-[4px] border border-black/20 bg-white p-2.5 text-sm text-[#121212] outline-none placeholder:text-[#697076] focus:border-[#FD640F]"
            />
          </label>
        </div>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className={labelClassName}>{t("extras.instructorImage")}</span>
            <MediaSourceSwitch
              label={t("mediaSource.label")}
              value={instructorImageSource}
              uploadLabel={t("mediaSource.upload")}
              linkLabel={t("mediaSource.link")}
              onChange={setInstructorImageSource}
            />
          </div>
          {instructorImageSource === "link" ? (
            <input
              type="url"
              value={instructorImageUrl}
              onChange={(e) => setInstructorImageUrl(e.target.value)}
              placeholder={t("extras.placeholders.instructorImageLink")}
              className={fieldClassName}
              aria-label={t("extras.instructorImage")}
            />
          ) : (
            <FileDropzone
              variant="image"
              accept="image/jpeg,image/png,image/webp"
              label={t("dropzone.imageLabel")}
              hint={t("dropzone.hint")}
              formatsLabel={t("dropzone.imageFormats")}
              sizeLabel={t("dropzone.sizeHint")}
              changeLabel={t("dropzone.change")}
              removeLabel={t("dropzone.remove")}
              fileName={instructorImageName}
              onFileSelect={(file) => {
                setInstructorImageName(file?.name ?? null);
                setInstructorImageFile(file);
              }}
            />
          )}
        </div>
      </section>

      {/* Certificate */}
      <section className="flex flex-col gap-5 sm:gap-6">
        <h2 className="font-manrope text-lg font-bold tracking-tight text-[#121212] sm:text-xl">
          {t("extras.certificateHeading")}
        </h2>
        <div className="flex flex-col gap-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <span className={labelClassName}>
              {t("extras.certificateImage")}
            </span>
            <MediaSourceSwitch
              label={t("mediaSource.label")}
              value={certificateSource}
              uploadLabel={t("mediaSource.upload")}
              linkLabel={t("mediaSource.link")}
              onChange={setCertificateSource}
            />
          </div>
          {certificateSource === "link" ? (
            <input
              type="url"
              value={certificateUrl}
              onChange={(e) => setCertificateUrl(e.target.value)}
              placeholder={t("extras.placeholders.certificateLink")}
              className={fieldClassName}
              aria-label={t("extras.certificateImage")}
            />
          ) : (
            <FileDropzone
              variant="image"
              accept="image/jpeg,image/png,image/webp"
              label={t("dropzone.imageLabel")}
              hint={t("dropzone.hint")}
              formatsLabel={t("dropzone.imageFormats")}
              sizeLabel={t("dropzone.sizeHint")}
              changeLabel={t("dropzone.change")}
              removeLabel={t("dropzone.remove")}
              fileName={certificateName}
              onFileSelect={(file) => {
                setCertificateName(file?.name ?? null);
                setCertificateFile(file);
              }}
            />
          )}
        </div>
      </section>

      {/* Reviews — multiple entries for the course page */}
      <section className="flex flex-col gap-6 rounded-[8px] bg-[#F8FAFC] p-5 sm:gap-8 sm:p-6 lg:p-8">
        <div className="flex flex-col gap-1">
          <h2 className="font-manrope text-lg font-semibold text-black sm:text-xl">
            {t("extras.reviewHeading")}
          </h2>
          <p className="font-plus-jakarta-sans text-sm text-[#555555]">
            {t("extras.reviewSubtitle")}
          </p>
        </div>

        {reviews.length > 0 ? (
          <ul className="flex flex-col gap-3">
            {reviews.map((item) => (
              <li
                key={item.id}
                className="flex flex-col gap-2 rounded-[8px] border border-[#E8E9ED] bg-white p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 flex-1">
                    <p className="font-manrope text-sm font-semibold text-[#121212]">
                      {item.reviewerName}
                      {editingReviewId === item.id ? (
                        <span className="ml-2 font-plus-jakarta-sans text-xs font-medium text-[#FD640F]">
                          {t("extras.editing")}
                        </span>
                      ) : null}
                    </p>
                    <StarRating value={item.rating} max={5} />
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <button
                      type="button"
                      onClick={() => startEditReview(item)}
                      aria-label={t("extras.editReview")}
                      className="font-plus-jakarta-sans inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#E8E9ED] bg-white px-2.5 text-xs font-medium text-[#374151] hover:bg-[#F3F4F6]"
                    >
                      <Pencil className="size-3.5" aria-hidden="true" />
                      {t("extras.editReview")}
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setReviews((prev) =>
                          prev.filter((review) => review.id !== item.id),
                        );
                        if (editingReviewId === item.id) resetReviewForm();
                      }}
                      aria-label={t("extras.removeReview")}
                      className="inline-flex size-8 cursor-pointer items-center justify-center rounded-md text-[#CD0000] hover:bg-[#FFF0F1]"
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>
                <p className="font-plus-jakarta-sans text-sm leading-relaxed text-[#555555]">
                  {item.text}
                </p>
              </li>
            ))}
          </ul>
        ) : null}

        <label className="flex flex-col gap-2">
          <span className="font-manrope text-base font-medium text-black sm:text-lg">
            {t("extras.reviewerName")}
          </span>
          <input
            type="text"
            value={reviewerName}
            onChange={(e) => setReviewerName(e.target.value)}
            placeholder={t("extras.placeholders.reviewerName")}
            className={fieldClassName}
          />
        </label>

        <div className="flex flex-col gap-2">
          <span className="font-manrope text-base font-medium text-black sm:text-lg">
            {t("extras.rateProduct")}
          </span>
          <StarRating
            value={rating}
            onChange={setRating}
            aria-label={t("extras.rateProduct")}
          />
        </div>

        <label className="flex flex-col gap-2">
          <span className="font-manrope text-base font-medium text-black sm:text-lg">
            {t("extras.reviewLabel")}
          </span>
          <textarea
            value={reviewText}
            onChange={(e) => setReviewText(e.target.value)}
            placeholder={t("extras.placeholders.review")}
            rows={5}
            className="font-plus-jakarta-sans min-h-[140px] w-full resize-y rounded-[8px] border border-black/10 bg-white p-2.5 text-sm text-[#121212] outline-none placeholder:text-[#697076] focus:border-[#FD640F]"
          />
        </label>

        <div className="flex flex-col gap-2 sm:flex-row">
          <button
            type="button"
            onClick={saveReview}
            className="font-plus-jakarta-sans inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] bg-[#FC6F32] px-3 py-3 text-sm font-medium text-white transition-opacity hover:opacity-95"
          >
            {editingReviewId ? (
              <>{t("extras.updateReview")}</>
            ) : (
              <>
                <Plus className="size-4" aria-hidden="true" />
                {reviews.length > 0
                  ? t("extras.addAnotherReview")
                  : t("extras.submitReview")}
              </>
            )}
          </button>
          {editingReviewId ? (
            <button
              type="button"
              onClick={resetReviewForm}
              className="font-plus-jakarta-sans inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[4px] border border-[#E8E9ED] bg-white px-3 py-3 text-sm font-medium text-[#374151] transition-colors hover:bg-[#F3F4F6] sm:w-auto sm:min-w-[120px]"
            >
              <X className="size-4" aria-hidden="true" />
              {t("extras.cancelEdit")}
            </button>
          ) : null}
        </div>
      </section>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        <button
          type="button"
          onClick={onBack}
          className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FFE3D3] px-5 py-2.5 text-sm font-medium text-[#110D0D] shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
        >
          {t("back")}
        </button>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onDraft}
            disabled={isSaving}
            className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FFE3D3] px-5 py-2.5 text-sm font-medium text-[#110D0D] shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {t("extras.draft")}
          </button>
          <button
            type="button"
            onClick={onUpload}
            disabled={isSaving}
            className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FD640F] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {t("extras.upload")}
          </button>
        </div>
      </div>
    </div>
  );
});
