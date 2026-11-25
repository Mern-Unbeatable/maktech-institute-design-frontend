"use client";

import {
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  MapPin,
  Plus,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useMemo, useRef, useState } from "react";

import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils/cn";

import { INSTRUCTOR_CLASSES_MOCK_DATA } from "../mocks/instructorClassesMockData";
import type {
  InstructorClassColorTheme,
  InstructorClassDayColumnDto,
  InstructorClassesPageDataDto,
  InstructorClassesPeriodDto,
  InstructorClassSessionDto,
  InstructorStudentCourseType,
} from "../types";

export interface InstructorClassesViewProps {
  initialData?: InstructorClassesPageDataDto;
  className?: string;
}

const SESSION_THEME_STYLES: Record<InstructorClassColorTheme, string> = {
  peach: "bg-[#FFF3EB] text-[#A9440D]",
  lime: "bg-[#FCFFEB] text-[#353C0A]",
  emerald: "bg-[#EBFFF2] text-[#096529]",
  green: "bg-[#EDFFEB] text-[#275C22]",
  magenta: "bg-[#FFEBFF] text-[#A800A8]",
  indigo: "bg-[#ECEBFF] text-[#0800A9]",
  blue: "bg-[#EBF3FF] text-[#002660]",
  teal: "bg-[#EBFFFB] text-[#133F36]",
  sand: "bg-[#FFF5EB] text-[#4A3521]",
  jade: "bg-[#EAF8F1] text-[#16845B]",
};

const THEME_OPTIONS: InstructorClassColorTheme[] = [
  "peach",
  "lime",
  "emerald",
  "green",
  "magenta",
  "indigo",
  "blue",
  "teal",
  "sand",
  "jade",
];

interface SelectedSessionContext {
  dayLabel: string;
  monthLabel: string;
  session: InstructorClassSessionDto;
}

export function InstructorClassesView({
  initialData = INSTRUCTOR_CLASSES_MOCK_DATA,
  className,
}: InstructorClassesViewProps) {
  const t = useTranslations("instructorClasses");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [periods, setPeriods] = useState<InstructorClassesPeriodDto[]>(initialData.periods);
  const [periodIndex, setPeriodIndex] = useState<number>(0);
  const [selectedSessionCtx, setSelectedSessionCtx] = useState<SelectedSessionContext | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Schedule modal form state
  const activePeriod = periods[periodIndex] ?? periods[0];
  const defaultCourse = initialData.courseOptions[0];
  const defaultClassPreset = defaultCourse?.classOptions?.[0]?.id ?? "custom";
  const datePickerRef = useRef<HTMLInputElement | null>(null);

  const [formCourseId, setFormCourseId] = useState<string>(defaultCourse?.id ?? "");
  const [formDeliveryType, setFormDeliveryType] = useState<InstructorStudentCourseType>("live");
  const [formClassOptionId, setFormClassOptionId] = useState<string>(defaultClassPreset);
  const [formCustomClassName, setFormCustomClassName] = useState<string>("");
  const [formDate, setFormDate] = useState<string>("");
  const [formStartTime, setFormStartTime] = useState<string>("10:00 AM");
  const [formEndTime, setFormEndTime] = useState<string>("11:00 AM");
  const [formTheme, setFormTheme] = useState<InstructorClassColorTheme>("peach");

  const activeCourse = useMemo(
    () =>
      initialData.courseOptions.find((opt) => opt.id === formCourseId) ??
      initialData.courseOptions[0],
    [initialData.courseOptions, formCourseId],
  );

  const classOptionsForCourse = useMemo(
    () => activeCourse?.classOptions ?? [],
    [activeCourse],
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const getMonthLabel = (period: InstructorClassesPeriodDto) =>
    isBangla && period.monthLabelBn ? period.monthLabelBn : period.monthLabel;

  const getDayLabel = (day: InstructorClassDayColumnDto) =>
    isBangla && day.dayLabelBn ? day.dayLabelBn : day.dayLabel;

  const getTimeRange = (session: InstructorClassSessionDto) =>
    isBangla && session.timeRangeBn ? session.timeRangeBn : session.timeRange;

  const getSessionTitle = (session: InstructorClassSessionDto) =>
    isBangla && session.titleBn ? session.titleBn : session.title;

  const getCourseTitle = (session: InstructorClassSessionDto) =>
    isBangla && session.courseTitleBn ? session.courseTitleBn : session.courseTitle;

  const getLocationLabel = (session: InstructorClassSessionDto) =>
    isBangla && session.roomOrBatchBn ? session.roomOrBatchBn : session.roomOrBatch;

  const handleOpenScheduleModal = () => {
    const firstCourse = initialData.courseOptions[0];
    setFormCourseId(firstCourse?.id ?? "");
    setFormDeliveryType("live");
    setFormClassOptionId(firstCourse?.classOptions?.[0]?.id ?? "custom");
    setFormCustomClassName("");
    setFormDate("");
    setFormStartTime("10:00 AM");
    setFormEndTime("11:00 AM");
    setFormTheme("peach");
    setIsScheduleModalOpen(true);
  };

  const handleCourseChange = (nextCourseId: string) => {
    setFormCourseId(nextCourseId);
    const nextCourse = initialData.courseOptions.find((c) => c.id === nextCourseId);
    setFormClassOptionId(nextCourse?.classOptions?.[0]?.id ?? "custom");
    setFormCustomClassName("");
  };

  const handleNativeDatePick = (isoValue: string) => {
    if (!isoValue) return;
    const parts = isoValue.split("-");
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];
    if (year && month && day) {
      setFormDate(`${month}/${day}/${year.slice(-2)}`);
    }
  };

  const handlePrevPeriod = () => {
    setPeriodIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextPeriod = () => {
    setPeriodIndex((prev) => Math.min(periods.length - 1, prev + 1));
  };

  const handleCreateSession = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const selectedPreset = classOptionsForCourse.find(
      (opt) => opt.id === formClassOptionId,
    );
    const resolvedTitleEn =
      formClassOptionId === "custom"
        ? formCustomClassName.trim()
        : (selectedPreset?.label ?? formCustomClassName.trim());
    const resolvedTitleBn =
      formClassOptionId === "custom"
        ? formCustomClassName.trim()
        : (selectedPreset?.labelBn ?? resolvedTitleEn);

    const startTrimmed = formStartTime.trim();
    const endTrimmed = formEndTime.trim();
    const dateTrimmed = formDate.trim();

    if (!resolvedTitleEn || !startTrimmed || !endTrimmed || !dateTrimmed || !activePeriod) {
      showToast(t("missingFieldsToast"));
      return;
    }

    // Parse MM/DD/YY or YYYY-MM-DD to locate the target day column
    let parsedDayNum: number | null = null;
    if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(dateTrimmed)) {
      const parts = dateTrimmed.split("/");
      const dayPart = parseInt(parts[1] ?? "", 10);
      if (!Number.isNaN(dayPart) && dayPart >= 1 && dayPart <= 31) {
        parsedDayNum = dayPart;
      }
    } else if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(dateTrimmed)) {
      const parts = dateTrimmed.split("-");
      const dayPart = parseInt(parts[2] ?? "", 10);
      if (!Number.isNaN(dayPart) && dayPart >= 1 && dayPart <= 31) {
        parsedDayNum = dayPart;
      }
    }

    if (parsedDayNum === null) {
      showToast(t("missingFieldsToast"));
      return;
    }

    const timeFormatted = `${startTrimmed.toLowerCase()} - ${endTrimmed.toLowerCase()}`;
    const newSession: InstructorClassSessionDto = {
      id: `cls-custom-${Date.now()}`,
      timeRange: timeFormatted,
      timeRangeBn: `${startTrimmed} - ${endTrimmed}`,
      title: resolvedTitleEn,
      titleBn: resolvedTitleBn,
      courseTitle: activeCourse?.label ?? "Digital Marketing Masterclass",
      courseTitleBn: activeCourse?.labelBn ?? activeCourse?.label,
      deliveryType: formDeliveryType,
      theme: formTheme,
      roomOrBatch:
        formDeliveryType === "live"
          ? isBangla
            ? "লাইভ অনলাইন সেশন"
            : "Live Online Session"
          : isBangla
            ? "অফলাইন ক্লাসরুম সেশন"
            : "Offline Classroom Session",
      roomOrBatchBn:
        formDeliveryType === "live" ? "লাইভ অনলাইন সেশন" : "অফলাইন ক্লাসরুম সেশন",
    };

    const candidateDayId = `nov-${parsedDayNum}`;
    const matchingPeriodIdx = periods.findIndex((p) =>
      p.days.some((d) => d.id === candidateDayId),
    );

    if (matchingPeriodIdx >= 0) {
      setPeriods((prev) =>
        prev.map((period, idx) => {
          if (idx !== matchingPeriodIdx) return period;
          return {
            ...period,
            days: period.days.map((day) => {
              if (day.id !== candidateDayId) return day;
              return {
                ...day,
                sessions: [...day.sessions, newSession],
              };
            }),
          };
        }),
      );
      setPeriodIndex(matchingPeriodIdx);
    } else {
      const fallbackDayId = activePeriod.days[0]?.id;
      setPeriods((prev) =>
        prev.map((period, idx) => {
          if (idx !== periodIndex) return period;
          return {
            ...period,
            days: period.days.map((day) => {
              if (day.id !== fallbackDayId) return day;
              return {
                ...day,
                sessions: [...day.sessions, newSession],
              };
            }),
          };
        }),
      );
    }

    setIsScheduleModalOpen(false);
    showToast(t("scheduledToast"));
  };

  if (!activePeriod) {
    return null;
  }

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans", className)}>
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Header Row & Primary Schedule CTA */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-[#121212] sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78] sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <Button
          type="button"
          variant="primary"
          onClick={handleOpenScheduleModal}
          className="h-9 rounded-[9px] border border-white px-3.5 font-plus-jakarta-sans text-xs font-bold shadow-none gap-1.5 self-start sm:self-auto"
        >
          <Plus className="size-3.5 shrink-0" aria-hidden="true" />
          <span>{t("scheduleClass")}</span>
        </Button>
      </div>

      {/* 2. Weekly Teaching Schedule Calendar Card */}
      <div className="flex w-full flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-4 sm:p-[22px] shadow-2xs">
        {/* Card Header: Title + Month Subtitle + Period Navigation */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-col">
            <h2 className="font-manrope text-base sm:text-lg font-medium text-[#121212] leading-snug">
              {t("scheduleHeading")}
            </h2>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs font-normal text-[#6D6F78]">
              {getMonthLabel(activePeriod)}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrevPeriod}
              disabled={periodIndex <= 0}
              aria-label={t("previousWeek")}
              className="inline-flex h-9 w-10 cursor-pointer items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white text-[#121212] transition-colors hover:border-[#FD640F] hover:text-[#FD640F] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextPeriod}
              disabled={periodIndex >= periods.length - 1}
              aria-label={t("nextWeek")}
              className="inline-flex h-9 w-10 cursor-pointer items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white text-[#121212] transition-colors hover:border-[#FD640F] hover:text-[#FD640F] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Desktop & Tablet Calendar Grid (Exact Figma 13-Column Vertical Lanes) */}
        <div className="hidden sm:block w-full overflow-x-auto pt-[18px]">
          <div className="flex w-full min-w-[1140px] xl:min-w-full items-stretch divide-x divide-[#E9E9EC] border-l border-[#E9E9EC] min-h-[520px] lg:min-h-[600px]">
            {activePeriod.days.map((day) => (
              <div
                key={day.id}
                className="flex min-w-0 flex-1 flex-col gap-3 px-2 pt-3 pb-4"
              >
                <span className="font-plus-jakarta-sans px-0.5 text-[11px] font-bold text-[#6D6F78]">
                  {getDayLabel(day)}
                </span>

                {day.sessions.length > 0 && (
                  <div className="flex flex-col gap-2">
                    {day.sessions.map((session) => (
                      <button
                        key={session.id}
                        type="button"
                        onClick={() =>
                          setSelectedSessionCtx({
                            dayLabel: getDayLabel(day),
                            monthLabel: getMonthLabel(activePeriod),
                            session,
                          })
                        }
                        className={cn(
                          "flex w-full cursor-pointer flex-col gap-1 rounded-[7px] px-2 py-2 text-left transition-transform duration-150 hover:scale-[1.02]",
                          SESSION_THEME_STYLES[session.theme],
                        )}
                      >
                        <span className="font-plus-jakarta-sans text-[11px] font-bold leading-snug">
                          {getTimeRange(session)}
                        </span>
                        <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug">
                          {getSessionTitle(session)}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Agenda View (Derived below sm breakpoint for clean single-column scanning) */}
        <div className="mt-4 flex flex-col divide-y divide-[#E9E9EC] border-t border-[#E9E9EC] sm:hidden">
          {activePeriod.days.map((day) => (
            <div key={day.id} className="flex items-start gap-3 py-3">
              <span className="w-16 shrink-0 pt-0.5 font-plus-jakarta-sans text-xs font-bold text-[#6D6F78]">
                {getDayLabel(day)}
              </span>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                {day.sessions.length > 0 ? (
                  day.sessions.map((session) => (
                    <button
                      key={session.id}
                      type="button"
                      onClick={() =>
                        setSelectedSessionCtx({
                          dayLabel: getDayLabel(day),
                          monthLabel: getMonthLabel(activePeriod),
                          session,
                        })
                      }
                      className={cn(
                        "flex w-full cursor-pointer flex-col gap-1 rounded-[9px] px-3 py-2.5 text-left transition-opacity hover:opacity-90",
                        SESSION_THEME_STYLES[session.theme],
                      )}
                    >
                      <span className="font-plus-jakarta-sans text-xs font-bold leading-snug">
                        {getTimeRange(session)}
                      </span>
                      <span className="font-plus-jakarta-sans text-xs font-medium leading-snug">
                        {getSessionTitle(session)}
                      </span>
                    </button>
                  ))
                ) : (
                  <span className="font-plus-jakarta-sans text-xs text-[#6D6F78]/70">
                    {t("noClassesScheduled")}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* 3. Schedule New Class Modal */}
      {isScheduleModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="schedule-class-modal-title"
          onClick={() => setIsScheduleModalOpen(false)}
        >
          <div
            className="flex w-full max-w-[500px] flex-col gap-5 rounded-[16px] border border-[#E9E9EC] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="schedule-class-modal-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
                >
                  {t("modal.createTitle")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
                  {t("modal.createSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsScheduleModalOpen(false)}
                aria-label={t("modal.cancel")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] bg-[#F7F7F5] text-[#121212] transition-colors hover:bg-neutral-200"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleCreateSession} className="flex flex-col gap-3.5 sm:gap-4">
              {/* Assigned course */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="class-course-select"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {t("modal.courseLabel")}
                </label>
                <div className="relative">
                  <select
                    id="class-course-select"
                    value={formCourseId}
                    onChange={(e) => handleCourseChange(e.target.value)}
                    className="h-10 sm:h-[42px] w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                  >
                    {initialData.courseOptions.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isBangla && opt.labelBn ? opt.labelBn : opt.label}
                      </option>
                    ))}
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#121212]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Class type */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="class-type-select"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {t("modal.typeLabel")}
                </label>
                <div className="relative">
                  <select
                    id="class-type-select"
                    value={formDeliveryType}
                    onChange={(e) =>
                      setFormDeliveryType(e.target.value as InstructorStudentCourseType)
                    }
                    className="h-10 sm:h-[42px] w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                  >
                    <option value="live">{t("modal.liveOnlineOption")}</option>
                    <option value="offline">{t("modal.offlineOption")}</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#121212]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              {/* Class Name */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="class-name-select"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {t("modal.classNameLabel")}
                </label>
                <div className="relative">
                  <select
                    id="class-name-select"
                    value={formClassOptionId}
                    onChange={(e) => setFormClassOptionId(e.target.value)}
                    className="h-10 sm:h-[42px] w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                  >
                    {classOptionsForCourse.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isBangla && opt.labelBn ? opt.labelBn : opt.label}
                      </option>
                    ))}
                    <option value="custom">{t("modal.customClassOption")}</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#121212]"
                    aria-hidden="true"
                  />
                </div>
                {formClassOptionId === "custom" && (
                  <input
                    type="text"
                    value={formCustomClassName}
                    onChange={(e) => setFormCustomClassName(e.target.value)}
                    placeholder={t("modal.customClassPlaceholder")}
                    className="mt-1 h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                )}
              </div>

              {/* Date (MM/DD/YY) */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="class-date-input"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {t("modal.dateLabel")}
                </label>
                <div className="relative">
                  <input
                    id="class-date-input"
                    type="text"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    placeholder={t("modal.datePlaceholder")}
                    maxLength={10}
                    className="h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-10 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                  <input
                    ref={datePickerRef}
                    type="date"
                    tabIndex={-1}
                    aria-hidden="true"
                    onChange={(e) => handleNativeDatePick(e.target.value)}
                    className="sr-only"
                  />
                  <button
                    type="button"
                    onClick={() => datePickerRef.current?.showPicker?.()}
                    aria-label={t("modal.pickDateAria")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-[#6D6F78] transition-colors hover:text-[#FD640F]"
                  >
                    <Calendar className="size-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Start time & End time */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="class-start-time"
                    className="text-xs font-semibold text-[#121212]"
                  >
                    {t("modal.startTimeLabel")}
                  </label>
                  <input
                    id="class-start-time"
                    type="text"
                    value={formStartTime}
                    onChange={(e) => setFormStartTime(e.target.value)}
                    placeholder={t("modal.startTimePlaceholder")}
                    className="h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="class-end-time"
                    className="text-xs font-semibold text-[#121212]"
                  >
                    {t("modal.endTimeLabel")}
                  </label>
                  <input
                    id="class-end-time"
                    type="text"
                    value={formEndTime}
                    onChange={(e) => setFormEndTime(e.target.value)}
                    placeholder={t("modal.endTimePlaceholder")}
                    className="h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                </div>
              </div>

              {/* Card Color Theme */}
              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#121212]">
                  {t("modal.colorLabel")}
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  {THEME_OPTIONS.map((theme) => {
                    const isSelected = formTheme === theme;
                    return (
                      <button
                        key={theme}
                        type="button"
                        onClick={() => setFormTheme(theme)}
                        aria-label={theme}
                        aria-pressed={isSelected}
                        className={cn(
                          "inline-flex size-7 cursor-pointer items-center justify-center rounded-[7px] border transition-all",
                          SESSION_THEME_STYLES[theme],
                          isSelected
                            ? "border-[#121212] ring-2 ring-[#FD640F]/30 scale-105"
                            : "border-[#E9E9EC] hover:scale-105",
                        )}
                      >
                        {isSelected && <Check className="size-3.5" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Divider & Action Row */}
              <div className="mt-1 flex items-center justify-end gap-2.5 border-t border-[#E9E9EC] pt-4">
                <button
                  type="button"
                  onClick={() => setIsScheduleModalOpen(false)}
                  className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
                >
                  {t("modal.cancel")}
                </button>
                <Button
                  type="submit"
                  variant="primary"
                  className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none"
                >
                  {t("modal.submit")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 4. Class Session Details Modal */}
      {selectedSessionCtx && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="class-detail-modal-title"
          onClick={() => setSelectedSessionCtx(null)}
        >
          <div
            className="flex w-full max-w-md flex-col gap-5 rounded-[16px] border border-neutral-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200/80 pb-4">
              <div className="flex flex-col gap-1.5">
                <Badge
                  variant={selectedSessionCtx.session.deliveryType === "live" ? "live" : "offline"}
                  className="w-fit text-[11px]"
                >
                  {selectedSessionCtx.session.deliveryType === "live"
                    ? t("badges.live")
                    : t("badges.offline")}
                </Badge>
                <h2
                  id="class-detail-modal-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
                >
                  {getSessionTitle(selectedSessionCtx.session)}
                </h2>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSessionCtx(null)}
                aria-label={t("detailModal.close")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="flex flex-col gap-3 text-xs sm:text-[13px]">
              <div className="rounded-[10px] border border-neutral-200/60 bg-brand-hero-end p-3">
                <span className="text-[11px] text-[#6D6F78] block">
                  {t("detailModal.course")}
                </span>
                <span className="mt-0.5 block font-semibold text-[#121212]">
                  {getCourseTitle(selectedSessionCtx.session)}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 rounded-[10px] border border-[#E9E9EC] p-3">
                  <Calendar className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="text-[11px] text-[#6D6F78] block">
                      {t("detailModal.day")}
                    </span>
                    <span className="font-medium text-[#121212] block truncate">
                      {selectedSessionCtx.dayLabel}, {selectedSessionCtx.monthLabel}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2 rounded-[10px] border border-[#E9E9EC] p-3">
                  <Clock className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="text-[11px] text-[#6D6F78] block">
                      {t("detailModal.time")}
                    </span>
                    <span className="font-medium text-[#121212] block truncate">
                      {getTimeRange(selectedSessionCtx.session)}
                    </span>
                  </div>
                </div>
              </div>

              {getLocationLabel(selectedSessionCtx.session) && (
                <div className="flex items-center gap-2 rounded-[10px] border border-[#E9E9EC] p-3">
                  <MapPin className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                  <div className="min-w-0">
                    <span className="text-[11px] text-[#6D6F78] block">
                      {t("detailModal.location")}
                    </span>
                    <span className="font-medium text-[#121212] block truncate">
                      {getLocationLabel(selectedSessionCtx.session)}
                    </span>
                  </div>
                </div>
              )}

              {selectedSessionCtx.session.meetingLink && (
                <a
                  href={selectedSessionCtx.session.meetingLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center justify-center gap-2 rounded-[9px] bg-[#FFF2EB] px-4 text-xs font-bold text-[#FD640F] transition-colors hover:bg-[#FD640F] hover:text-white"
                >
                  <span>{t("detailModal.meetingLink")}</span>
                  <ExternalLink className="size-3.5" aria-hidden="true" />
                </a>
              )}
            </div>

            <div className="flex justify-end pt-1">
              <button
                type="button"
                onClick={() => setSelectedSessionCtx(null)}
                className="cursor-pointer rounded-[8px] bg-[#121212] px-5 py-2 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-neutral-800"
              >
                {t("detailModal.close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorClassesView;
