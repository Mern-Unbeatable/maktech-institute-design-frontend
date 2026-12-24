"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useRef, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import {
  DayMultiSelect,
  type WeekdayId,
} from "@/components/ui/DayMultiSelect";
import { DatePicker } from "@/components/ui/DatePicker";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import { TimeRangePicker } from "@/components/ui/TimeRangePicker";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { listAdminCategories } from "../api/adminCategoriesApi";
import {
  courseApiErrorMessage,
  createAdminCourse,
  updateAdminCourse,
  updateAdminCourseCurriculum,
  uploadAdminCourseMedia,
  type AdminCourseSaveStatus,
  type CreateAdminCoursePayload,
} from "../api/adminCoursesApi";
import type { AdminCourseCategoryDto } from "../types";

import {
  AdminCourseExtrasStep,
  type AdminCourseExtrasStepHandle,
  type CourseExtrasDraft,
} from "./AdminCourseExtrasStep";
import {
  AdminCourseModulesStep,
  createEmptyModuleDraft,
  isSelfPacedCourseType,
  stripAssignments,
  type CourseModuleDraft,
  type MediaSourceMode,
} from "./AdminCourseModulesStep";
import {
  areCourseExtrasComplete,
  areCourseModulesComplete,
  isCourseDetailsComplete,
} from "./adminCourseFormValidation";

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

export type AdminCourseFormMode = "create" | "edit" | "curriculum";

const UUID_RE =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface AdminCourseFormInitialValues {
  courseType?: string;
  categoryId?: string;
  batchName?: string;
  price?: string;
  originalPrice?: string;
  totalModules?: string;
  liveClasses?: string;
  project?: string;
  totalSeats?: string;
  /** ISO date `YYYY-MM-DD`. */
  batchStartDate?: string;
  /** 24h range `HH:mm-HH:mm`. */
  classTime?: string;
  days?: WeekdayId[];
  title?: string;
  shortDescription?: string;
  aboutCourse?: string;
  whatYouGet?: string;
  slug?: string;
  status?: AdminCourseSaveStatus;
  introVideoUrl?: string;
  bannerUrl?: string;
  modules?: CourseModuleDraft[];
  extras?: {
    tools: Array<{ name: string; logoUrl: string }>;
    instructor: { name: string; profession: string; imageUrl: string };
    certificateUrl: string;
    reviews: Array<{ reviewerName: string; rating: number; text: string }>;
  };
}

const WEEKDAY_IDS: WeekdayId[] = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];

export interface AdminCourseFormViewProps {
  mode?: AdminCourseFormMode;
  initialValues?: AdminCourseFormInitialValues;
  className?: string;
}

const COURSE_TYPES = ["live", "offline", "recorded", "free"] as const;

const fieldClassName =
  "font-manrope h-10 w-full rounded-[4px] border border-black/20 bg-white px-2.5 text-sm text-[#121212] outline-none placeholder:text-[#697076] focus:border-[#FD640F]";

const labelClassName =
  "font-plus-jakarta-sans text-sm font-medium text-[#2D3036] sm:text-base";

/**
 * Admin Create / Edit Course form (multi-step).
 * LAYOUT: Shared header → step 1 details / step 2 Module Information → CTAs.
 */
export function AdminCourseFormView({
  mode = "create",
  initialValues,
  className,
}: AdminCourseFormViewProps) {
  const t = useTranslations("adminCourseForm");
  const locale = useLocale();
  const router = useRouter();
  const extrasRef = useRef<AdminCourseExtrasStepHandle>(null);

  const [step, setStep] = useState<1 | 2 | 3>(mode === "curriculum" ? 2 : 1);
  const [courseType, setCourseType] = useState(initialValues?.courseType ?? "");
  const [categoryId, setCategoryId] = useState(initialValues?.categoryId ?? "");
  const [batchName, setBatchName] = useState(initialValues?.batchName ?? "");
  const [price, setPrice] = useState(initialValues?.price ?? "");
  const [originalPrice, setOriginalPrice] = useState(
    initialValues?.originalPrice ?? "",
  );
  const [totalModules, setTotalModules] = useState(initialValues?.totalModules ?? "");
  const [liveClasses, setLiveClasses] = useState(initialValues?.liveClasses ?? "");
  const [project, setProject] = useState(initialValues?.project ?? "");
  const [totalSeats, setTotalSeats] = useState(initialValues?.totalSeats ?? "");
  const [batchStartDate, setBatchStartDate] = useState(
    initialValues?.batchStartDate ?? "",
  );
  const [classTime, setClassTime] = useState(initialValues?.classTime ?? "");
  const [days, setDays] = useState<WeekdayId[]>(initialValues?.days ?? []);
  const [title, setTitle] = useState(initialValues?.title ?? "");
  const [shortDescription, setShortDescription] = useState(
    initialValues?.shortDescription ?? "",
  );
  const [aboutCourse, setAboutCourse] = useState(initialValues?.aboutCourse ?? "");
  const [whatYouGet, setWhatYouGet] = useState(initialValues?.whatYouGet ?? "");
  const [videoSource, setVideoSource] = useState<MediaSourceMode>(
    initialValues?.introVideoUrl ? "link" : "upload",
  );
  const [videoName, setVideoName] = useState<string | null>(null);
  const [videoFile, setVideoFile] = useState<File | null>(null);
  const [videoUrl, setVideoUrl] = useState(initialValues?.introVideoUrl ?? "");
  const [bannerSource, setBannerSource] = useState<MediaSourceMode>(
    initialValues?.bannerUrl ? "link" : "upload",
  );
  const [bannerName, setBannerName] = useState<string | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [bannerUrl, setBannerUrl] = useState(initialValues?.bannerUrl ?? "");
  const [modules, setModules] = useState<CourseModuleDraft[]>(
    initialValues?.modules?.length
      ? initialValues.modules
      : [createEmptyModuleDraft("module-1")],
  );
  const [categories, setCategories] = useState<AdminCourseCategoryDto[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    let mounted = true;
    listAdminCategories(locale)
      .then((items) => {
        if (mounted) setCategories(items);
      })
      .catch(() => {
        if (mounted) setCategories([]);
      });
    return () => {
      mounted = false;
    };
  }, [locale]);

  const dayOptions = useMemo(
    () =>
      WEEKDAY_IDS.map((id) => ({
        id,
        label: t(`days.${id}`),
        shortLabel: t(`daysShort.${id}`),
      })),
    [t],
  );

  const handleCourseTypeChange = (value: string) => {
    setCourseType(value);
    if (isSelfPacedCourseType(value)) {
      setModules((prev) => stripAssignments(prev));
    }
  };

  const showStepRequired = () =>
    Swal.fire({
      title: t("stepRequiredTitle"),
      text: t("stepRequired"),
      icon: "error",
      confirmButtonColor: "#FD640F",
    });

  const detailsComplete = () =>
    isCourseDetailsComplete({
      courseType,
      categoryId,
      batchName,
      price,
      originalPrice,
      totalModules,
      liveClasses,
      project,
      totalSeats,
      batchStartDate,
      classTime,
      days,
      title,
      shortDescription,
      aboutCourse,
      whatYouGet,
      videoSource,
      videoFile,
      videoUrl,
      bannerSource,
      bannerFile,
      bannerUrl,
    });

  const handleDetailsNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (!detailsComplete()) {
      void showStepRequired();
      return;
    }
    if (isSelfPacedCourseType(courseType)) {
      setModules((prev) => stripAssignments(prev));
    }
    setStep(2);
  };

  const handleModulesNext = () => {
    if (!areCourseModulesComplete(modules, courseType)) {
      void showStepRequired();
      return;
    }
    if (mode === "curriculum") {
      void saveCourse("active");
      return;
    }
    setStep(3);
  };

  const handleUpload = () => {
    if (
      !detailsComplete() ||
      !areCourseModulesComplete(modules, courseType) ||
      !areCourseExtrasComplete(extrasRef.current?.getValue())
    ) {
      void showStepRequired();
      return;
    }
    void saveCourse("active");
  };

  const finishWizard = () => {
    if (mode === "curriculum" && initialValues?.slug) {
      router.push(
        `/admin/dashboard/courses/${initialValues.slug}?tab=classes`,
      );
      return;
    }
    router.push("/admin/dashboard/courses");
  };

  const resolveMediaUrl = async (
    source: MediaSourceMode,
    file: File | null,
    url: string,
  ) => {
    if (source === "link") return url.trim();
    if (file) return uploadAdminCourseMedia(file);
    return url.trim();
  };

  const saveCourse = async (status: "draft" | "active") => {
    if (!courseType || !categoryId || !title.trim()) {
      await Swal.fire({
        title: t("saveErrorTitle"),
        text: t("requiredError"),
        icon: "error",
        confirmButtonColor: "#FD640F",
      });
      return;
    }

    setIsSaving(true);
    try {
      const payloadModules: CreateAdminCoursePayload["modules"] = [];
      for (const mod of modules) {
        const items: CreateAdminCoursePayload["modules"][number]["items"] = [];
        for (const item of mod.items) {
          const videoItemUrl = await resolveMediaUrl(
            item.videoSource,
            item.videoFile,
            item.videoUrl,
          );
          const resourceItemUrl = await resolveMediaUrl(
            item.resourceSource,
            item.resourceFile,
            item.resourceUrl,
          );
          items.push({
            ...(UUID_RE.test(item.id) ? { id: item.id } : {}),
            clientId: item.id,
            type: item.type,
            name: item.name,
            description: item.type === "class" ? item.overview.trim() : undefined,
            classId: item.type === "resource" ? item.classId : undefined,
            date: item.date,
            startTime: item.startTime,
            endTime: item.endTime,
            timeLimitMinutes: item.timeLimitMinutes,
            videoSource: item.videoSource,
            videoUrl: videoItemUrl,
            resourceSource: item.resourceSource,
            resourceUrl: resourceItemUrl,
            quiz: {
              quizTitle: item.quiz.quizTitle,
              totalMark: item.quiz.totalMark,
              passingScore: item.quiz.passingScore,
              timeLimit: item.quiz.timeLimit,
              questions: item.quiz.questions.map((question) => ({
                questionText: question.questionText,
                mark: question.mark,
                correctLetter:
                  question.options.find(
                    (option) => option.id === question.correctOptionId,
                  )?.letter ?? "A",
                options: question.options.map((option) => ({
                  letter: option.letter,
                  text: option.text,
                })),
              })),
            },
          });
        }
        payloadModules.push({
          ...(UUID_RE.test(mod.id) ? { id: mod.id } : {}),
          name: mod.name,
          items,
        });
      }

      if (mode === "curriculum") {
        if (!initialValues?.slug) throw new Error("CURRICULUM_SAVE");
        await updateAdminCourseCurriculum(initialValues.slug, payloadModules);
        await Swal.fire({
          title: t("saveSuccessTitle"),
          text: t("curriculumSaved"),
          icon: "success",
          confirmButtonColor: "#FD640F",
          timer: 1600,
          showConfirmButton: false,
        });
        finishWizard();
        return;
      }

      const extras: CourseExtrasDraft | undefined = extrasRef.current?.getValue();
      const resolvedBanner = await resolveMediaUrl(
        bannerSource,
        bannerFile,
        bannerUrl,
      );
      if (!resolvedBanner) {
        throw new Error("BANNER_REQUIRED");
      }
      const resolvedVideo = await resolveMediaUrl(
        videoSource,
        videoFile,
        videoUrl,
      );

      const tools: CreateAdminCoursePayload["tools"] = [];
      for (const [index, tool] of (extras?.tools ?? []).entries()) {
        const logoUrl = await resolveMediaUrl(tool.source, tool.file, tool.url);
        if (!logoUrl) continue;
        tools.push({ name: `Tool ${index + 1}`, logoUrl });
      }

      const instructorImageUrl = extras
        ? await resolveMediaUrl(
            extras.instructorImageSource,
            extras.instructorImageFile,
            extras.instructorImageUrl,
          )
        : "";
      const certificateUrl = extras
        ? await resolveMediaUrl(
            extras.certificateSource,
            extras.certificateFile,
            extras.certificateUrl,
          )
        : "";

      const currentStatus = initialValues?.status ?? "draft";
      const nextStatus: AdminCourseSaveStatus =
        mode === "edit"
          ? status === "active" && currentStatus === "draft"
            ? "active"
            : currentStatus
          : status;
      const payload: CreateAdminCoursePayload = {
        status: nextStatus,
        courseType,
        categoryId,
        batchName,
        price,
        originalPrice,
        liveClasses,
        project,
        totalSeats,
        batchStartDate,
        classTime,
        days,
        title: title.trim(),
        shortDescription,
        aboutCourse,
        whatYouGet,
        introVideoUrl: resolvedVideo || undefined,
        bannerUrl: resolvedBanner,
        modules: payloadModules,
        tools,
        instructor: extras
          ? {
              name: extras.instructorName,
              profession: extras.profession,
              imageUrl: instructorImageUrl || undefined,
            }
          : undefined,
        certificateUrl: certificateUrl || undefined,
        reviews: extras?.reviews.map((review) => ({
          reviewerName: review.reviewerName,
          rating: review.rating,
          text: review.text,
        })),
      };
      if (mode === "edit" && initialValues?.slug) {
        await updateAdminCourse(initialValues.slug, payload);
      } else {
        await createAdminCourse(payload);
      }

      await Swal.fire({
        title: t("saveSuccessTitle"),
        text: status === "draft" ? t("draftSuccess") : t("uploadSuccess"),
        icon: "success",
        confirmButtonColor: "#FD640F",
        timer: 1600,
        showConfirmButton: false,
      });
      finishWizard();
    } catch (error) {
      const message =
        error instanceof Error && error.message === "BANNER_REQUIRED"
          ? t("bannerRequired")
          : error instanceof Error && error.message === "CURRICULUM_SAVE"
            ? t("saveError")
            : courseApiErrorMessage(error, t("saveError"));
      await Swal.fire({
        title: t("saveErrorTitle"),
        text: message,
        icon: "error",
        confirmButtonColor: "#FD640F",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {mode === "curriculum"
            ? t("curriculumHeading")
            : mode === "edit"
              ? t("editHeading")
              : t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {mode === "curriculum" ? t("curriculumSubtitle") : t("subtitle")}
        </p>
      </div>

      {mode === "curriculum" ? null : (
        <div className={step === 3 ? undefined : "hidden"}>
          <AdminCourseExtrasStep
            ref={extrasRef}
            onBack={() => setStep(2)}
            onDraft={() => void saveCourse("draft")}
            onUpload={handleUpload}
            isSaving={isSaving}
            initialValue={initialValues?.extras}
          />
        </div>
      )}
      {step === 3 ? null : step === 2 ? (
        <AdminCourseModulesStep
          modules={modules}
          onChange={setModules}
          courseType={courseType}
          onBack={() =>
            mode === "curriculum" ? finishWizard() : setStep(1)
          }
          onNext={handleModulesNext}
          onDraft={
            mode === "curriculum"
              ? undefined
              : () => void saveCourse("draft")
          }
          nextLabel={mode === "curriculum" ? t("saveCurriculum") : undefined}
        />
      ) : (
    <form
      onSubmit={handleDetailsNext}
      className="flex w-full flex-col gap-6 sm:gap-7"
    >

      {/* Row 1: Type / Category / Batch / Price / Original Price */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5 xl:gap-5">
        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.courseType")}</span>
          <select
            value={courseType}
            onChange={(e) => handleCourseTypeChange(e.target.value)}
            className={cn(fieldClassName, "cursor-pointer text-[#697076]")}
            aria-label={t("fields.courseType")}
          >
            <option value="">{t("placeholders.courseType")}</option>
            {COURSE_TYPES.map((type) => (
              <option key={type} value={type}>
                {t(`courseTypes.${type}`)}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.courseCategory")}</span>
          <select
            value={categoryId}
            onChange={(e) => setCategoryId(e.target.value)}
            className={cn(fieldClassName, "cursor-pointer text-[#697076]")}
            aria-label={t("fields.courseCategory")}
          >
            <option value="">{t("placeholders.courseCategory")}</option>
            {categories.map((cat) => ({ id: cat.id, label: cat.name })).map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.label}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.batchName")}</span>
          <input
            type="text"
            value={batchName}
            onChange={(e) => setBatchName(e.target.value)}
            placeholder={t("placeholders.batchName")}
            className={fieldClassName}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.price")}</span>
          <input
            type="text"
            inputMode="decimal"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder={t("placeholders.price")}
            className={fieldClassName}
          />
        </label>

        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.originalPrice")}</span>
          <input
            type="text"
            inputMode="decimal"
            value={originalPrice}
            onChange={(e) => setOriginalPrice(e.target.value)}
            placeholder={t("placeholders.originalPrice")}
            className={fieldClassName}
          />
        </label>
      </div>

      {/* Row 2: Modules / Classes / Project / Date / Time / Days */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 xl:gap-5">
        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.totalModules")}</span>
          <input
            type="text"
            value={totalModules}
            onChange={(e) => setTotalModules(e.target.value)}
            placeholder={t("placeholders.totalModules")}
            className={fieldClassName}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.liveClasses")}</span>
          <input
            type="text"
            value={liveClasses}
            onChange={(e) => setLiveClasses(e.target.value)}
            placeholder={t("placeholders.liveClasses")}
            className={fieldClassName}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.project")}</span>
          <input
            type="text"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            placeholder={t("placeholders.project")}
            className={fieldClassName}
          />
        </label>
        <label className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.totalSeats")}</span>
          <input
            type="text"
            inputMode="numeric"
            value={totalSeats}
            onChange={(e) => setTotalSeats(e.target.value)}
            placeholder={t("placeholders.totalSeats")}
            className={fieldClassName}
          />
        </label>
        <div className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.batchStartDate")}</span>
          <DatePicker
            value={batchStartDate}
            onChange={setBatchStartDate}
            placeholder={t("placeholders.batchStartDate")}
            aria-label={t("fields.batchStartDate")}
          />
        </div>
        <div className="flex flex-col gap-2">
          <span className={labelClassName}>{t("fields.classTime")}</span>
          <TimeRangePicker
            value={classTime}
            onChange={setClassTime}
            startLabel={t("time.start")}
            endLabel={t("time.end")}
            aria-label={t("fields.classTime")}
          />
        </div>
        <div className="flex flex-col gap-2 sm:col-span-2 lg:col-span-3 xl:col-span-1">
          <span className={labelClassName}>{t("fields.days")}</span>
          <DayMultiSelect
            value={days}
            onChange={setDays}
            options={dayOptions}
            aria-label={t("fields.days")}
          />
        </div>
      </div>

      <label className="flex flex-col gap-2">
        <span className={labelClassName}>{t("fields.courseTitle")}</span>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder={t("placeholders.courseTitle")}
          className={fieldClassName}
        />
      </label>

      <div className="flex flex-col gap-2">
        <span className={labelClassName}>{t("fields.shortDescription")}</span>
        <RichTextEditor
          value={shortDescription}
          onChange={setShortDescription}
          placeholder={t("placeholders.richText")}
          aria-label={t("fields.shortDescription")}
        />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className={labelClassName}>{t("fields.introVideo")}</span>
          <MediaSourceSwitch
            label={t("mediaSource.label")}
            value={videoSource}
            uploadLabel={t("mediaSource.upload")}
            linkLabel={t("mediaSource.link")}
            onChange={setVideoSource}
          />
        </div>
        {videoSource === "link" ? (
          <input
            type="url"
            value={videoUrl}
            onChange={(e) => setVideoUrl(e.target.value)}
            placeholder={t("placeholders.introVideoLink")}
            className={fieldClassName}
            aria-label={t("fields.introVideo")}
          />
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
            fileName={videoName}
            onFileSelect={(file) => {
              setVideoName(file?.name ?? null);
              setVideoFile(file);
            }}
          />
        )}
      </div>

      <div className="flex flex-col gap-2">
        <span className={labelClassName}>{t("fields.aboutCourse")}</span>
        <RichTextEditor
          value={aboutCourse}
          onChange={setAboutCourse}
          placeholder={t("placeholders.richText")}
          aria-label={t("fields.aboutCourse")}
        />
      </div>

      <div className="flex flex-col gap-2">
        <span className={labelClassName}>{t("fields.whatYouGet")}</span>
        <RichTextEditor
          value={whatYouGet}
          onChange={setWhatYouGet}
          placeholder={t("placeholders.richText")}
          aria-label={t("fields.whatYouGet")}
        />
      </div>

      <div className="flex flex-col gap-3">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <span className={labelClassName}>{t("fields.banner")}</span>
          <MediaSourceSwitch
            label={t("mediaSource.label")}
            value={bannerSource}
            uploadLabel={t("mediaSource.upload")}
            linkLabel={t("mediaSource.link")}
            onChange={setBannerSource}
          />
        </div>
        {bannerSource === "link" ? (
          <input
            type="url"
            value={bannerUrl}
            onChange={(e) => setBannerUrl(e.target.value)}
            placeholder={t("placeholders.bannerLink")}
            className={fieldClassName}
            aria-label={t("fields.banner")}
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
            fileName={bannerName}
            onFileSelect={(file) => {
              setBannerName(file?.name ?? null);
              setBannerFile(file);
            }}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={() => void saveCourse("draft")}
          disabled={isSaving}
          className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FFE3D3] px-5 py-2.5 text-sm font-medium text-[#110D0D] shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {t("draft")}
        </button>
        <button
          type="submit"
          className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FD640F] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
        >
          {t("next")}
        </button>
      </div>
    </form>
      )}
    </div>
  );
}
