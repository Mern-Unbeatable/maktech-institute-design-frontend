"use client";

import { Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";

import {
  createEmptyQuizBuilderValue,
  QuizQuestionsBuilder,
  type QuizBuilderValue,
} from "@/components/common/QuizQuestionsBuilder";
import { DatePicker } from "@/components/ui/DatePicker";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { TimePicker } from "@/components/ui/TimePicker";
import { cn } from "@/lib/utils/cn";

export type ModuleItemType = "class" | "resource" | "assignment" | "quiz";

export type MediaSourceMode = "upload" | "link";

/** @deprecated Use MediaSourceMode */
export type ClassVideoSource = MediaSourceMode;

export interface ModuleItemDraft {
  id: string;
  type: ModuleItemType;
  name: string;
  /** Class overview shown on the student Overview tab. */
  overview: string;
  date: string;
  /** Live / offline class schedule only. */
  startTime: string;
  endTime: string;
  /** Live / offline quiz duration in minutes. */
  timeLimitMinutes: string;
  /** Free / recorded class: upload file vs paste URL. */
  videoSource: MediaSourceMode;
  videoFileName: string | null;
  videoFile: File | null;
  videoUrl: string;
  /** Resource file: upload vs paste URL. */
  resourceSource: MediaSourceMode;
  resourceFileName: string | null;
  resourceFile: File | null;
  resourceUrl: string;
  /** Class this resource belongs to. Draft id or saved lesson id. */
  classId: string;
  /** Free / recorded quiz builder payload. */
  quiz: QuizBuilderValue;
}

export interface CourseModuleDraft {
  id: string;
  name: string;
  /** Ordered curriculum items — class can follow class, etc. */
  items: ModuleItemDraft[];
}

let draftSeq = 0;
function nextId(prefix: string) {
  draftSeq += 1;
  return `${prefix}-${Date.now()}-${draftSeq}`;
}

export function createEmptyItem(
  type: ModuleItemType,
  id?: string,
): ModuleItemDraft {
  return {
    id: id ?? nextId(type),
    type,
    name: "",
    overview: "",
    date: "",
    startTime: "",
    endTime: "",
    timeLimitMinutes: "",
    videoSource: "upload",
    videoFileName: null,
    videoFile: null,
    videoUrl: "",
    resourceSource: "upload",
    resourceFileName: null,
    resourceFile: null,
    resourceUrl: "",
    classId: "",
    quiz: createEmptyQuizBuilderValue(),
  };
}

export function createEmptyModuleDraft(id?: string): CourseModuleDraft {
  return {
    id: id ?? nextId("module"),
    name: "",
    items: [createEmptyItem("class")],
  };
}

export function isSelfPacedCourseType(courseType: string) {
  return courseType === "free" || courseType === "recorded";
}

export function stripAssignments(
  modules: CourseModuleDraft[],
): CourseModuleDraft[] {
  return modules.map((mod) => {
    const items = mod.items.filter((item) => item.type !== "assignment");
    return {
      ...mod,
      items: items.length > 0 ? items : [createEmptyItem("class")],
    };
  });
}

export interface AdminCourseModulesStepProps {
  modules: CourseModuleDraft[];
  onChange: (modules: CourseModuleDraft[]) => void;
  onBack: () => void;
  onNext: () => void;
  onDraft?: () => void;
  nextLabel?: string;
  /** From step 1 — drives schedule vs video + assignment availability. */
  courseType?: string;
  className?: string;
}

const fieldClassName =
  "font-manrope h-10 w-full rounded-[4px] border border-black/20 bg-white px-2.5 text-sm text-[#121212] outline-none placeholder:text-[#697076] focus:border-[#FD640F]";

const labelClassName =
  "font-plus-jakarta-sans text-sm font-medium text-[#2D3036] sm:text-base";

const addItemBtnClassName =
  "font-plus-jakarta-sans inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border border-[#E8E9ED] bg-white px-3 py-1.5 text-xs font-medium text-[#2D3036] transition-colors hover:border-[#FD640F]/40 hover:text-[#FD640F]";

const removeBtnClassName =
  "inline-flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E8E9ED] bg-white text-[#CD0000] transition-opacity hover:opacity-80";

const LIVE_ITEM_TYPES: ModuleItemType[] = [
  "class",
  "resource",
  "assignment",
  "quiz",
];

const SELF_PACED_ITEM_TYPES: ModuleItemType[] = ["class", "resource", "quiz"];

function itemTypeLabelKey(type: ModuleItemType) {
  switch (type) {
    case "class":
      return "className" as const;
    case "resource":
      return "resourcesName" as const;
    case "assignment":
      return "assignmentName" as const;
    case "quiz":
      return "quizName" as const;
  }
}

function itemPlaceholderKey(type: ModuleItemType) {
  switch (type) {
    case "class":
      return "className" as const;
    case "resource":
      return "resourceName" as const;
    case "assignment":
      return "assignmentName" as const;
    case "quiz":
      return "quizName" as const;
  }
}

function SourceModeSwitch({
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

/**
 * Create/Edit Course — Module Information.
 * Live/offline: class schedule times + assignments + simple quiz meta.
 * Free/recorded: class video, resource upload/link, full Quiz Questions builder; no assignments.
 */
export function AdminCourseModulesStep({
  modules,
  onChange,
  onBack,
  onNext,
  onDraft,
  nextLabel,
  courseType = "",
  className,
}: AdminCourseModulesStepProps) {
  const t = useTranslations("adminCourseForm");
  const selfPaced = isSelfPacedCourseType(courseType);
  const itemTypes = selfPaced ? SELF_PACED_ITEM_TYPES : LIVE_ITEM_TYPES;

  const updateModule = (id: string, patch: Partial<CourseModuleDraft>) => {
    onChange(modules.map((mod) => (mod.id === id ? { ...mod, ...patch } : mod)));
  };

  const updateItem = (
    moduleId: string,
    itemId: string,
    patch: Partial<ModuleItemDraft>,
  ) => {
    onChange(
      modules.map((mod) => {
        if (mod.id !== moduleId) return mod;
        return {
          ...mod,
          items: mod.items.map((item) =>
            item.id === itemId ? { ...item, ...patch } : item,
          ),
        };
      }),
    );
  };

  const addModule = () => {
    onChange([...modules, createEmptyModuleDraft()]);
  };

  const removeModule = (id: string) => {
    if (modules.length <= 1) return;
    onChange(modules.filter((mod) => mod.id !== id));
  };

  const addItem = (moduleId: string, type: ModuleItemType) => {
    onChange(
      modules.map((mod) => {
        if (mod.id !== moduleId) return mod;
        const item = createEmptyItem(type);
        if (type === "resource") {
          const previousClass = [...mod.items]
            .reverse()
            .find((entry) => entry.type === "class");
          item.classId = previousClass?.id ?? "";
        }
        return { ...mod, items: [...mod.items, item] };
      }),
    );
  };

  const removeItem = (moduleId: string, itemId: string) => {
    onChange(
      modules.map((mod) => {
        if (mod.id !== moduleId) return mod;
        if (mod.items.length <= 1) return mod;
        return {
          ...mod,
          items: mod.items.filter((item) => item.id !== itemId),
        };
      }),
    );
  };

  const countByType = (items: ModuleItemDraft[], type: ModuleItemType) =>
    items.filter((item) => item.type === type).length;

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}>
      <h2 className="font-manrope text-lg font-bold tracking-tight text-[#121212] sm:text-xl">
        {t("modules.heading")}
      </h2>

      <div className="flex flex-col gap-8">
        {modules.map((mod, index) => {
          const classCount = countByType(mod.items, "class");
          const projectCount = countByType(mod.items, "assignment");
          const resourceCount = countByType(mod.items, "resource");
          const quizCount = countByType(mod.items, "quiz");

          return (
            <div
              key={mod.id}
              className="flex flex-col gap-4 rounded-[16px] border border-[#E6E9EE] bg-[#F3F0EC] p-4 sm:gap-5 sm:rounded-[20px] sm:p-6"
            >
              {/* Module header — curriculum-style */}
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-start gap-3 sm:gap-4">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-[12px] bg-[#121417] sm:size-12">
                    <span className="font-manrope text-sm font-bold text-white sm:text-base">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <input
                      type="text"
                      value={mod.name}
                      onChange={(e) =>
                        updateModule(mod.id, { name: e.target.value })
                      }
                      placeholder={t("modules.placeholders.moduleName")}
                      className={cn(
                        fieldClassName,
                        "border-[#D0D5DD] bg-white font-semibold",
                      )}
                      aria-label={t("modules.moduleName")}
                    />
                    <p className="font-plus-jakarta-sans text-xs text-[#697386] sm:text-sm">
                      {selfPaced
                        ? t("modules.summarySelfPaced", {
                            classes: classCount,
                            resources: resourceCount,
                            quizzes: quizCount,
                          })
                        : t("modules.summary", {
                            classes: classCount,
                            projects: projectCount,
                            resources: resourceCount,
                            quizzes: quizCount,
                          })}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={addModule}
                    aria-label={t("modules.addModule")}
                    title={t("modules.addModule")}
                    className="inline-flex size-10 cursor-pointer items-center justify-center rounded-[11.67px] bg-[#F8F1E8] text-[#121212] transition-opacity hover:opacity-90"
                  >
                    <Plus className="size-6" aria-hidden="true" />
                  </button>
                  {modules.length > 1 ? (
                    <button
                      type="button"
                      onClick={() => removeModule(mod.id)}
                      aria-label={t("modules.removeModule")}
                      title={t("modules.removeModule")}
                      className={removeBtnClassName}
                    >
                      <Trash2 className="size-4" aria-hidden="true" />
                    </button>
                  ) : null}
                </div>
              </div>

              {/* Ordered items — class then class, etc. */}
              <div className="flex flex-col divide-y divide-[#DEDEDE] rounded-[12px] border border-[#E6E9EE] bg-white">
                {mod.items.map((item, itemIndex) => {
                  const typeLabel = t(`modules.${itemTypeLabelKey(item.type)}`);
                  const showQuizBuilder =
                    item.type === "quiz" && selfPaced;
                  const showSchedule =
                    item.type === "class" && !selfPaced;
                  const showClassVideo =
                    item.type === "class" && selfPaced;
                  const showResourceFile = item.type === "resource";
                  const showLimit =
                    item.type === "quiz" && !selfPaced;
                  const showMetaRow = !showQuizBuilder;
                  const sideCols = showSchedule ? 3 : showLimit ? 2 : 1;

                  return (
                    <div
                      key={item.id}
                      className="flex flex-col gap-3 p-3 sm:gap-4 sm:p-4"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-plus-jakarta-sans inline-flex items-center rounded-full bg-[#FFF2EB] px-2.5 py-0.5 text-xs font-medium text-[#FD640F]">
                          {typeLabel}
                          {` · ${itemIndex + 1}`}
                        </span>
                        {mod.items.length > 1 ? (
                          <button
                            type="button"
                            onClick={() => removeItem(mod.id, item.id)}
                            aria-label={t("modules.removeItem")}
                            title={t("modules.removeItem")}
                            className={removeBtnClassName}
                          >
                            <Trash2 className="size-4" aria-hidden="true" />
                          </button>
                        ) : null}
                      </div>

                      {showMetaRow ? (
                        <div
                          className={cn(
                            "flex flex-col gap-3 lg:flex-row lg:items-end lg:gap-4",
                          )}
                        >
                          <label className="flex min-w-0 flex-1 flex-col gap-2">
                            <span className={labelClassName}>{typeLabel}</span>
                            <input
                              type="text"
                              value={item.name}
                              onChange={(e) =>
                                updateItem(mod.id, item.id, {
                                  name: e.target.value,
                                })
                              }
                              placeholder={t(
                                `modules.placeholders.${itemPlaceholderKey(item.type)}`,
                              )}
                              className={fieldClassName}
                            />
                          </label>

                          <div
                            className={cn(
                              "grid grid-cols-1 gap-3 sm:gap-4",
                              sideCols === 3 && "sm:grid-cols-3",
                              sideCols === 2 && "sm:grid-cols-2",
                              sideCols === 1 &&
                                "sm:max-w-[200px] sm:grid-cols-1",
                            )}
                          >
                            <div className="flex w-full flex-col gap-2 sm:w-[200px]">
                              <span className={labelClassName}>
                                {t("modules.date")}
                              </span>
                              <DatePicker
                                value={item.date}
                                onChange={(value) =>
                                  updateItem(mod.id, item.id, { date: value })
                                }
                                aria-label={t("modules.date")}
                              />
                            </div>
                            {showSchedule ? (
                              <>
                                <div className="flex w-full flex-col gap-2 sm:w-[200px]">
                                  <span className={labelClassName}>
                                    {t("modules.startTime")}
                                  </span>
                                  <TimePicker
                                    value={item.startTime}
                                    onChange={(value) =>
                                      updateItem(mod.id, item.id, {
                                        startTime: value,
                                      })
                                    }
                                    aria-label={t(
                                      "modules.placeholders.startTime",
                                    )}
                                  />
                                </div>
                                <div className="flex w-full flex-col gap-2 sm:w-[200px]">
                                  <span className={labelClassName}>
                                    {t("modules.endTime")}
                                  </span>
                                  <TimePicker
                                    value={item.endTime}
                                    onChange={(value) =>
                                      updateItem(mod.id, item.id, {
                                        endTime: value,
                                      })
                                    }
                                    aria-label={t(
                                      "modules.placeholders.endTime",
                                    )}
                                  />
                                </div>
                              </>
                            ) : null}
                            {showLimit ? (
                              <label className="flex w-full flex-col gap-2 sm:w-[200px]">
                                <span className={labelClassName}>
                                  {t("modules.timeLimit")}
                                </span>
                                <input
                                  type="number"
                                  min={1}
                                  inputMode="numeric"
                                  value={item.timeLimitMinutes}
                                  onChange={(e) =>
                                    updateItem(mod.id, item.id, {
                                      timeLimitMinutes: e.target.value,
                                    })
                                  }
                                  placeholder={t(
                                    "modules.placeholders.timeLimit",
                                  )}
                                  className={fieldClassName}
                                  aria-label={t("modules.timeLimit")}
                                />
                              </label>
                            ) : null}
                          </div>
                        </div>
                      ) : null}

                      {item.type === "class" ? (
                        <label className="flex flex-col gap-2">
                          <span className={labelClassName}>
                            {t("modules.overview")}
                          </span>
                          <textarea
                            rows={3}
                            value={item.overview}
                            onChange={(e) =>
                              updateItem(mod.id, item.id, {
                                overview: e.target.value,
                              })
                            }
                            placeholder={t("modules.placeholders.overview")}
                            className={cn(
                              fieldClassName,
                              "h-auto min-h-[84px] resize-y py-2",
                            )}
                          />
                        </label>
                      ) : null}

                      {showClassVideo ? (
                        <div className="flex flex-col gap-3">
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <span className={labelClassName}>
                              {t("modules.classVideo")}
                            </span>
                            <SourceModeSwitch
                              label={t("modules.videoSourceLabel")}
                              value={item.videoSource}
                              uploadLabel={t("modules.videoSourceUpload")}
                              linkLabel={t("modules.videoSourceLink")}
                              onChange={(source) =>
                                updateItem(mod.id, item.id, {
                                  videoSource: source,
                                })
                              }
                            />
                          </div>

                          {item.videoSource === "link" ? (
                            <label className="flex flex-col gap-2">
                              <span className="sr-only">
                                {t("modules.videoLink")}
                              </span>
                              <input
                                type="url"
                                value={item.videoUrl}
                                onChange={(e) =>
                                  updateItem(mod.id, item.id, {
                                    videoUrl: e.target.value,
                                  })
                                }
                                placeholder={t(
                                  "modules.placeholders.videoLink",
                                )}
                                className={fieldClassName}
                                aria-label={t("modules.videoLink")}
                              />
                            </label>
                          ) : (
                            <FileDropzone
                              variant="video"
                              accept="video/mp4,video/quicktime"
                              label={t("dropzone.videoLabel")}
                              hint={t("dropzone.hint")}
                              formatsLabel={t("dropzone.videoFormats")}
                              sizeLabel={t("dropzone.sizeHint")}
                              changeLabel={t("dropzone.change")}
                              removeLabel={t("dropzone.remove")}
                              fileName={item.videoFileName}
                              onFileSelect={(file) =>
                                updateItem(mod.id, item.id, {
                                  videoFileName: file?.name ?? null,
                                  videoFile: file,
                                })
                              }
                            />
                          )}
                        </div>
                      ) : null}

                      {showResourceFile ? (
                        <div className="flex flex-col gap-3">
                          <label className="flex flex-col gap-2">
                            <span className={labelClassName}>
                              {t("modules.resourceClass")}
                            </span>
                            <select
                              value={item.classId}
                              onChange={(e) =>
                                updateItem(mod.id, item.id, {
                                  classId: e.target.value,
                                })
                              }
                              className={fieldClassName}
                              aria-label={t("modules.resourceClass")}
                            >
                              <option value="">
                                {t("modules.placeholders.resourceClass")}
                              </option>
                              {mod.items
                                .filter((entry) => entry.type === "class")
                                .map((entry) => (
                                  <option key={entry.id} value={entry.id}>
                                    {entry.name.trim() || t("modules.className")}
                                  </option>
                                ))}
                            </select>
                          </label>
                          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                            <span className={labelClassName}>
                              {t("modules.resourceFile")}
                            </span>
                            <SourceModeSwitch
                              label={t("modules.resourceSourceLabel")}
                              value={item.resourceSource}
                              uploadLabel={t("modules.videoSourceUpload")}
                              linkLabel={t("modules.videoSourceLink")}
                              onChange={(source) =>
                                updateItem(mod.id, item.id, {
                                  resourceSource: source,
                                })
                              }
                            />
                          </div>

                          {item.resourceSource === "link" ? (
                            <label className="flex flex-col gap-2">
                              <span className="sr-only">
                                {t("modules.resourceLink")}
                              </span>
                              <input
                                type="url"
                                value={item.resourceUrl}
                                onChange={(e) =>
                                  updateItem(mod.id, item.id, {
                                    resourceUrl: e.target.value,
                                  })
                                }
                                placeholder={t(
                                  "modules.placeholders.resourceLink",
                                )}
                                className={fieldClassName}
                                aria-label={t("modules.resourceLink")}
                              />
                            </label>
                          ) : (
                            <FileDropzone
                              variant="file"
                              accept=".pdf,.doc,.docx,.ppt,.pptx,.zip,application/pdf"
                              label={t("dropzone.fileLabel")}
                              hint={t("dropzone.hint")}
                              formatsLabel={t("dropzone.fileFormats")}
                              sizeLabel={t("dropzone.fileSizeHint")}
                              changeLabel={t("dropzone.change")}
                              removeLabel={t("dropzone.remove")}
                              fileName={item.resourceFileName}
                              onFileSelect={(file) =>
                                updateItem(mod.id, item.id, {
                                  resourceFileName: file?.name ?? null,
                                  resourceFile: file,
                                })
                              }
                            />
                          )}
                        </div>
                      ) : null}

                      {showQuizBuilder ? (
                        <QuizQuestionsBuilder
                          embedded
                          value={item.quiz}
                          onChange={(quiz) =>
                            updateItem(mod.id, item.id, {
                              quiz,
                              name: quiz.quizTitle,
                              timeLimitMinutes: quiz.timeLimit,
                            })
                          }
                          className="rounded-[12px] border border-[#E8E9ED] bg-[#FAFAFA] p-4 sm:p-5"
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              {/* Append next item — same type again or switch type */}
              <div className="flex flex-wrap items-center gap-2">
                {itemTypes.map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => addItem(mod.id, type)}
                    className={addItemBtnClassName}
                  >
                    <Plus className="size-3.5" aria-hidden="true" />
                    {t(`modules.add.${type}`)}
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <div>
        <button
          type="button"
          onClick={addModule}
          className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#FD640F] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
        >
          <Plus className="size-6" aria-hidden="true" />
          <span>{t("modules.addModule")}</span>
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        <button
          type="button"
          onClick={onBack}
          className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FFE3D3] px-5 py-2.5 text-sm font-medium text-[#110D0D] shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
        >
          {t("back")}
        </button>
        <div className="flex items-center gap-3">
          {onDraft ? (
            <button
              type="button"
              onClick={onDraft}
              className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FFE3D3] px-5 py-2.5 text-sm font-medium text-[#110D0D] shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
            >
              {t("draft")}
            </button>
          ) : null}
          <button
            type="button"
            onClick={onNext}
            className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FD640F] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
          >
            {nextLabel ?? t("next")}
          </button>
        </div>
      </div>
    </div>
  );
}
