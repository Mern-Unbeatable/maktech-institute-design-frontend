"use client";

import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import {
  DayMultiSelect,
  type WeekdayId,
} from "@/components/ui/DayMultiSelect";
import { DatePicker } from "@/components/ui/DatePicker";
import { FileDropzone } from "@/components/ui/FileDropzone";
import { RichTextEditor } from "@/components/ui/RichTextEditor";
import { TimeRangePicker } from "@/components/ui/TimeRangePicker";
import { MOCK_COURSE_CATEGORIES } from "@/features/courses/mocks/coursesData";
import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { AdminCourseExtrasStep } from "./AdminCourseExtrasStep";
import {
  AdminCourseModulesStep,
  createEmptyModuleDraft,
  isSelfPacedCourseType,
  stripAssignments,
  type CourseModuleDraft,
  type MediaSourceMode,
} from "./AdminCourseModulesStep";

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

export type AdminCourseFormMode = "create" | "edit";

export interface AdminCourseFormInitialValues {
  courseType?: string;
  categoryId?: string;
  batchName?: string;
  price?: string;
  originalPrice?: string;
  totalModules?: string;
  liveClasses?: string;
  project?: string;
  /** ISO date `YYYY-MM-DD`. */
  batchStartDate?: string;
  /** 24h range `HH:mm-HH:mm`. */
  classTime?: string;
  days?: WeekdayId[];
  title?: string;
  shortDescription?: string;
  aboutCourse?: string;
  whatYouGet?: string;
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
  const router = useRouter();

  const [step, setStep] = useState<1 | 2 | 3>(1);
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
  const [videoSource, setVideoSource] = useState<MediaSourceMode>("upload");
  const [videoName, setVideoName] = useState<string | null>(null);
  const [videoUrl, setVideoUrl] = useState("");
  const [bannerSource, setBannerSource] = useState<MediaSourceMode>("upload");
  const [bannerName, setBannerName] = useState<string | null>(null);
  const [bannerUrl, setBannerUrl] = useState("");
  const [modules, setModules] = useState<CourseModuleDraft[]>([
    createEmptyModuleDraft("module-1"),
  ]);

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

  const handleDetailsNext = (e: React.FormEvent) => {
    e.preventDefault();
    if (isSelfPacedCourseType(courseType)) {
      setModules((prev) => stripAssignments(prev));
    }
    setStep(2);
  };

  const handleModulesNext = () => {
    setStep(3);
  };

  const finishWizard = () => {
    router.push("/admin/dashboard/courses");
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
          {mode === "edit" ? t("editHeading") : t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      {step === 3 ? (
        <AdminCourseExtrasStep
          onBack={() => setStep(2)}
          onDraft={finishWizard}
          onUpload={finishWizard}
        />
      ) : step === 2 ? (
        <AdminCourseModulesStep
          modules={modules}
          onChange={setModules}
          courseType={courseType}
          onBack={() => setStep(1)}
          onNext={handleModulesNext}
          onDraft={finishWizard}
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
            {MOCK_COURSE_CATEGORIES.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.fallbackName}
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
            onFileSelect={(file) => setVideoName(file?.name ?? null)}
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
            onFileSelect={(file) => setBannerName(file?.name ?? null)}
          />
        )}
      </div>

      <div className="flex flex-wrap items-center justify-end gap-3 pt-2">
        <button
          type="button"
          onClick={finishWizard}
          className="font-plus-jakarta-sans inline-flex cursor-pointer items-center justify-center rounded-[8px] bg-[#FFE3D3] px-5 py-2.5 text-sm font-medium text-[#110D0D] shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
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
