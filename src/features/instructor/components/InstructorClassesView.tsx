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
  Pencil,
  Plus,
  Trash2,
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
  dayKey: string;
  dayId: string;
  dayLabel: string;
  monthLabel: string;
  /** English month label used for reliable date parsing (e.g. "November 2026"). */
  monthLabelEn: string;
  session: InstructorClassSessionDto;
}

function parseTimeRange(timeRange: string): { start: string; end: string } {
  const parts = timeRange.split(/\s*-\s*/);
  const start = (parts[0] ?? "").trim();
  const end = (parts[1] ?? "").trim();
  return { start, end };
}

const WEEKDAY_LABELS_EN = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"] as const;
const WEEKDAY_LABELS_BN = ["রবি", "সোম", "মঙ্গল", "বুধ", "বৃহ", "শুক্র", "শনি"] as const;
const MONTH_LABELS_EN = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
] as const;
const MONTH_ABBR_INDEX: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function getStartOfToday(): Date {
  const now = new Date();
  return new Date(now.getFullYear(), now.getMonth(), now.getDate());
}

function isPastCalendarDate(date: Date): boolean {
  return date.getTime() < getStartOfToday().getTime();
}

function sameCalendarDay(a: Date, b: Date): boolean {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function toIsoDateInputMin(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatFormDate(date: Date): string {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  const year = String(date.getFullYear()).slice(-2);
  return `${month}/${day}/${year}`;
}

function resolveDateFromDayId(dayId: string, monthLabelEn: string): Date | null {
  if (/^\d{4}-\d{2}-\d{2}$/.test(dayId)) {
    return parseFormDateToDate(dayId);
  }

  const yearMatch = monthLabelEn.match(/(\d{4})/);
  const yearFromLabel = yearMatch ? parseInt(yearMatch[1] ?? "", 10) : NaN;

  const prefixed = dayId.match(/^([a-z]+)-(\d{1,2})$/i);
  if (prefixed) {
    const monthIndex = MONTH_ABBR_INDEX[(prefixed[1] ?? "").toLowerCase()];
    const dayNum = parseInt(prefixed[2] ?? "", 10);
    if (monthIndex === undefined || Number.isNaN(dayNum)) return null;

    const year = Number.isNaN(yearFromLabel) ? new Date().getFullYear() : yearFromLabel;
    return new Date(year, monthIndex, dayNum);
  }

  const dayPart = dayId.split("-").at(-1);
  const dayNum = dayPart ? parseInt(dayPart, 10) : NaN;
  if (Number.isNaN(dayNum)) return null;

  const monthMatch = monthLabelEn.match(/([A-Za-z]+)\s+(\d{4})/);
  if (!monthMatch) return null;

  const monthName = monthMatch[1] ?? "";
  const year = parseInt(monthMatch[2] ?? "", 10);
  if (!monthName || Number.isNaN(year)) return null;

  const monthIndex = new Date(`${monthName} 1, ${year}`).getMonth();
  if (Number.isNaN(monthIndex)) return null;

  return new Date(year, monthIndex, dayNum);
}

function dayIdToFormDate(dayId: string, monthLabelEn: string): string {
  const resolved = resolveDateFromDayId(dayId, monthLabelEn);
  return resolved ? formatFormDate(resolved) : "";
}

interface TimelineDay {
  key: string;
  date: Date;
  dayId: string;
  dayLabel: string;
  dayLabelBn?: string;
  monthLabel: string;
  monthLabelBn?: string;
  sessions: InstructorClassSessionDto[];
}

const PAGE_SIZE = 7;

function buildDayLabels(date: Date): { dayLabel: string; dayLabelBn: string; monthLabel: string } {
  const weekday = date.getDay();
  const monthName = MONTH_LABELS_EN[date.getMonth()] ?? "November";
  return {
    dayLabel: `${WEEKDAY_LABELS_EN[weekday]} ${date.getDate()}`,
    dayLabelBn: `${WEEKDAY_LABELS_BN[weekday]} ${date.getDate()}`,
    monthLabel: `${monthName} ${date.getFullYear()}`,
  };
}

function createTimelineDay(date: Date, sessions: InstructorClassSessionDto[] = []): TimelineDay {
  const labels = buildDayLabels(date);
  const key = toIsoDateInputMin(date);
  return {
    key,
    date,
    dayId: key,
    dayLabel: labels.dayLabel,
    dayLabelBn: labels.dayLabelBn,
    monthLabel: labels.monthLabel,
    monthLabelBn: labels.monthLabel,
    sessions,
  };
}

/** Collapse overlapping period columns into one chronological day list. */
function flattenPeriodsToTimeline(sourcePeriods: InstructorClassesPeriodDto[]): TimelineDay[] {
  const byKey = new Map<string, TimelineDay>();

  for (const period of sourcePeriods) {
    for (const day of period.days) {
      const resolved = resolveDateFromDayId(day.id, period.monthLabel);
      if (!resolved) continue;

      const key = toIsoDateInputMin(resolved);
      const existing = byKey.get(key);
      if (!existing) {
        byKey.set(key, {
          key,
          date: resolved,
          dayId: day.id,
          dayLabel: day.dayLabel,
          dayLabelBn: day.dayLabelBn,
          monthLabel: period.monthLabel,
          monthLabelBn: period.monthLabelBn,
          sessions: [...day.sessions],
        });
        continue;
      }

      const seen = new Set(existing.sessions.map((session) => session.id));
      for (const session of day.sessions) {
        if (!seen.has(session.id)) {
          existing.sessions.push(session);
          seen.add(session.id);
        }
      }
    }
  }

  return Array.from(byKey.values()).sort((a, b) => a.date.getTime() - b.date.getTime());
}

function getPageCount(dayCount: number): number {
  return Math.max(1, Math.ceil(dayCount / PAGE_SIZE));
}

function findPageIndexForDate(days: TimelineDay[], targetDate: Date): number {
  const idx = days.findIndex((day) => sameCalendarDay(day.date, targetDate));
  if (idx < 0) return 0;
  return Math.floor(idx / PAGE_SIZE);
}

function insertSessionIntoTimeline(
  sourceDays: TimelineDay[],
  targetDate: Date,
  session: InstructorClassSessionDto,
): { nextDays: TimelineDay[]; pageIndex: number } {
  const existingIndex = sourceDays.findIndex((day) => sameCalendarDay(day.date, targetDate));

  if (existingIndex >= 0) {
    const nextDays = sourceDays.map((day, idx) =>
      idx === existingIndex
        ? { ...day, sessions: [...day.sessions, session] }
        : day,
    );
    return {
      nextDays,
      pageIndex: Math.floor(existingIndex / PAGE_SIZE),
    };
  }

  const nextDays = [...sourceDays];
  const lastDay = nextDays.at(-1);
  const firstDay = nextDays[0];

  if (lastDay && targetDate.getTime() > lastDay.date.getTime()) {
    const cursor = new Date(
      lastDay.date.getFullYear(),
      lastDay.date.getMonth(),
      lastDay.date.getDate() + 1,
    );
    while (cursor.getTime() <= targetDate.getTime()) {
      const isTarget = sameCalendarDay(cursor, targetDate);
      nextDays.push(createTimelineDay(new Date(cursor), isTarget ? [session] : []));
      cursor.setDate(cursor.getDate() + 1);
    }
  } else if (firstDay && targetDate.getTime() < firstDay.date.getTime()) {
    const prefix: TimelineDay[] = [];
    const cursor = new Date(targetDate);
    while (cursor.getTime() < firstDay.date.getTime()) {
      const isTarget = sameCalendarDay(cursor, targetDate);
      prefix.push(createTimelineDay(new Date(cursor), isTarget ? [session] : []));
      cursor.setDate(cursor.getDate() + 1);
    }
    nextDays.unshift(...prefix);
  } else {
    nextDays.push(createTimelineDay(targetDate, [session]));
    nextDays.sort((a, b) => a.date.getTime() - b.date.getTime());
  }

  return {
    nextDays,
    pageIndex: findPageIndexForDate(nextDays, targetDate),
  };
}

function parseFormDateToDate(dateTrimmed: string): Date | null {
  if (/^\d{1,2}\/\d{1,2}\/\d{2,4}$/.test(dateTrimmed)) {
    const parts = dateTrimmed.split("/");
    const month = parseInt(parts[0] ?? "", 10);
    const day = parseInt(parts[1] ?? "", 10);
    let year = parseInt(parts[2] ?? "", 10);
    if (Number.isNaN(month) || Number.isNaN(day) || Number.isNaN(year)) return null;
    if (year < 100) year += 2000;
    return new Date(year, month - 1, day);
  }

  if (/^\d{4}-\d{1,2}-\d{1,2}$/.test(dateTrimmed)) {
    const parts = dateTrimmed.split("-");
    const year = parseInt(parts[0] ?? "", 10);
    const month = parseInt(parts[1] ?? "", 10);
    const day = parseInt(parts[2] ?? "", 10);
    if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) return null;
    return new Date(year, month - 1, day);
  }

  return null;
}

function parseDayNumberFromDate(dateTrimmed: string): number | null {
  const resolved = parseFormDateToDate(dateTrimmed);
  return resolved ? resolved.getDate() : null;
}

export function InstructorClassesView({
  initialData = INSTRUCTOR_CLASSES_MOCK_DATA,
  className,
}: InstructorClassesViewProps) {
  const t = useTranslations("instructorClasses");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [timelineDays, setTimelineDays] = useState<TimelineDay[]>(() =>
    flattenPeriodsToTimeline(initialData.periods),
  );
  const [pageIndex, setPageIndex] = useState<number>(() => {
    const days = flattenPeriodsToTimeline(initialData.periods);
    return findPageIndexForDate(days, getStartOfToday());
  });
  const [selectedSessionCtx, setSelectedSessionCtx] = useState<SelectedSessionContext | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState<boolean>(false);
  const [editingSession, setEditingSession] = useState<SelectedSessionContext | null>(null);
  const [sessionPendingDelete, setSessionPendingDelete] =
    useState<SelectedSessionContext | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const pageCount = getPageCount(timelineDays.length);
  const activeDays = useMemo(
    () => timelineDays.slice(pageIndex * PAGE_SIZE, pageIndex * PAGE_SIZE + PAGE_SIZE),
    [timelineDays, pageIndex],
  );
  const activeMonthLabel = activeDays[0]?.monthLabel ?? "November 2026";
  const activeMonthLabelBn = activeDays[0]?.monthLabelBn ?? activeMonthLabel;

  // Schedule modal form state
  const defaultCourse = initialData.courseOptions[0];
  const defaultClassPreset = defaultCourse?.classOptions?.[0]?.id ?? "custom";
  const datePickerRef = useRef<HTMLInputElement | null>(null);
  const isEditMode = editingSession !== null;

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

  const todayIsoMin = useMemo(() => toIsoDateInputMin(getStartOfToday()), []);

  const isSessionPast = (ctx: Pick<SelectedSessionContext, "dayId" | "monthLabelEn">) => {
    const resolved = resolveDateFromDayId(ctx.dayId, ctx.monthLabelEn);
    return resolved ? isPastCalendarDate(resolved) : false;
  };

  const isTimelineDayPast = (day: TimelineDay) => isPastCalendarDate(day.date);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const getMonthLabel = () =>
    isBangla && activeMonthLabelBn ? activeMonthLabelBn : activeMonthLabel;

  const getDayLabel = (day: TimelineDay) =>
    isBangla && day.dayLabelBn ? day.dayLabelBn : day.dayLabel;

  const buildSessionContext = (
    day: TimelineDay,
    session: InstructorClassSessionDto,
  ): SelectedSessionContext => ({
    dayKey: day.key,
    dayId: day.dayId,
    dayLabel: getDayLabel(day),
    monthLabel: getMonthLabel(),
    monthLabelEn: day.monthLabel,
    session,
  });

  const getTimeRange = (session: InstructorClassSessionDto) =>
    isBangla && session.timeRangeBn ? session.timeRangeBn : session.timeRange;

  const getSessionTitle = (session: InstructorClassSessionDto) =>
    isBangla && session.titleBn ? session.titleBn : session.title;

  const getCourseTitle = (session: InstructorClassSessionDto) =>
    isBangla && session.courseTitleBn ? session.courseTitleBn : session.courseTitle;

  const getLocationLabel = (session: InstructorClassSessionDto) =>
    isBangla && session.roomOrBatchBn ? session.roomOrBatchBn : session.roomOrBatch;

  const closeScheduleModal = () => {
    setIsScheduleModalOpen(false);
    setEditingSession(null);
  };

  const handleOpenScheduleModal = () => {
    const firstCourse = initialData.courseOptions[0];
    setEditingSession(null);
    setFormCourseId(firstCourse?.id ?? "");
    setFormDeliveryType("live");
    setFormClassOptionId(firstCourse?.classOptions?.[0]?.id ?? "custom");
    setFormCustomClassName("");
    setFormDate(formatFormDate(getStartOfToday()));
    setFormStartTime("10:00 AM");
    setFormEndTime("11:00 AM");
    setFormTheme("peach");
    setIsScheduleModalOpen(true);
  };

  const handleOpenEditSession = (ctx: SelectedSessionContext) => {
    if (isSessionPast(ctx)) {
      showToast(t("pastDateToast"));
      return;
    }

    const { session } = ctx;
    const matchedCourse =
      initialData.courseOptions.find(
        (c) => c.label === session.courseTitle || c.labelBn === session.courseTitleBn,
      ) ?? initialData.courseOptions[0];
    const matchedClass =
      matchedCourse?.classOptions?.find(
        (opt) => opt.label === session.title || opt.labelBn === session.titleBn,
      ) ?? null;
    const { start, end } = parseTimeRange(session.timeRange);

    setEditingSession(ctx);
    setSelectedSessionCtx(null);
    setFormCourseId(matchedCourse?.id ?? "");
    setFormDeliveryType(session.deliveryType);
    setFormClassOptionId(matchedClass?.id ?? "custom");
    setFormCustomClassName(matchedClass ? "" : session.title);
    setFormDate(dayIdToFormDate(ctx.dayId, ctx.monthLabelEn));
    setFormStartTime(start || "10:00 AM");
    setFormEndTime(end || "11:00 AM");
    setFormTheme(session.theme);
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
    const picked = parseFormDateToDate(isoValue);
    if (!picked) return;
    if (isPastCalendarDate(picked)) {
      showToast(t("pastDateToast"));
      return;
    }
    const parts = isoValue.split("-");
    const year = parts[0];
    const month = parts[1];
    const day = parts[2];
    if (year && month && day) {
      setFormDate(`${month}/${day}/${year.slice(-2)}`);
    }
  };

  const handlePrevPeriod = () => {
    setPageIndex((prev) => Math.max(0, prev - 1));
  };

  const handleNextPeriod = () => {
    setPageIndex((prev) => Math.min(pageCount - 1, prev + 1));
  };

  const removeSessionFromTimeline = (ctx: SelectedSessionContext) => {
    setTimelineDays((prev) =>
      prev.map((day) => {
        if (day.key !== ctx.dayKey && day.dayId !== ctx.dayId) return day;
        return {
          ...day,
          sessions: day.sessions.filter((s) => s.id !== ctx.session.id),
        };
      }),
    );
  };

  const handleRequestDeleteSession = (ctx: SelectedSessionContext) => {
    if (isSessionPast(ctx)) {
      showToast(t("pastDateToast"));
      return;
    }
    setSelectedSessionCtx(null);
    setSessionPendingDelete(ctx);
  };

  const handleConfirmDeleteSession = () => {
    if (!sessionPendingDelete) return;
    if (isSessionPast(sessionPendingDelete)) {
      setSessionPendingDelete(null);
      showToast(t("pastDateToast"));
      return;
    }
    removeSessionFromTimeline(sessionPendingDelete);
    setSessionPendingDelete(null);
    showToast(t("deletedToast"));
  };

  const handleSaveSession = (e: FormEvent<HTMLFormElement>) => {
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

    if (!resolvedTitleEn || !startTrimmed || !endTrimmed || !dateTrimmed || activeDays.length === 0) {
      showToast(t("missingFieldsToast"));
      return;
    }

    const parsedDate = parseFormDateToDate(dateTrimmed);
    if (!parsedDate || parseDayNumberFromDate(dateTrimmed) === null) {
      showToast(t("missingFieldsToast"));
      return;
    }

    if (isPastCalendarDate(parsedDate)) {
      showToast(t("pastDateToast"));
      return;
    }

    const timeFormatted = `${startTrimmed.toLowerCase()} - ${endTrimmed.toLowerCase()}`;
    const sessionPayload: InstructorClassSessionDto = {
      id: editingSession?.session.id ?? `cls-custom-${Date.now()}`,
      timeRange: timeFormatted,
      timeRangeBn: `${startTrimmed} - ${endTrimmed}`,
      title: resolvedTitleEn,
      titleBn: resolvedTitleBn,
      courseTitle: activeCourse?.label ?? "Digital Marketing Masterclass",
      courseTitleBn: activeCourse?.labelBn ?? activeCourse?.label,
      deliveryType: formDeliveryType,
      theme: formTheme,
      meetingLink: editingSession?.session.meetingLink,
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

    if (isEditMode && editingSession) {
      const cleared = timelineDays.map((day) => ({
        ...day,
        sessions: day.sessions.filter((s) => s.id !== editingSession.session.id),
      }));
      const { nextDays, pageIndex: nextPage } = insertSessionIntoTimeline(
        cleared,
        parsedDate,
        sessionPayload,
      );
      setTimelineDays(nextDays);
      setPageIndex(nextPage);
      closeScheduleModal();
      showToast(t("updatedToast"));
      return;
    }

    const { nextDays, pageIndex: nextPage } = insertSessionIntoTimeline(
      timelineDays,
      parsedDate,
      sessionPayload,
    );
    setTimelineDays(nextDays);
    setPageIndex(nextPage);
    closeScheduleModal();
    showToast(t("scheduledToast"));
  };

  if (activeDays.length === 0) {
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
          className="h-9 rounded-[9px] border border-white px-3.5 font-plus-jakarta-sans text-xs font-bold shadow-none gap-1.5 self-end sm:self-auto"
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
              {getMonthLabel()}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrevPeriod}
              disabled={pageIndex <= 0}
              aria-label={t("previousWeek")}
              className="inline-flex h-9 w-10 cursor-pointer items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white text-[#121212] transition-colors hover:border-[#FD640F] hover:text-[#FD640F] disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={handleNextPeriod}
              disabled={pageIndex >= pageCount - 1}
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
            {activeDays.map((day) => (
              <div
                key={day.key}
                className="flex min-w-0 flex-1 flex-col gap-3 px-2 pt-3 pb-4"
              >
                <span className="font-plus-jakarta-sans px-0.5 text-[11px] font-bold text-[#6D6F78]">
                  {getDayLabel(day)}
                </span>

                {day.sessions.length > 0 && (
                  <div className="flex flex-col gap-2">
                    {day.sessions.map((session) => {
                      const sessionCtx = buildSessionContext(day, session);
                      const pastDay = isTimelineDayPast(day);

                      return (
                        <div
                          key={session.id}
                          className={cn(
                            "flex w-full flex-col gap-1.5 rounded-[7px] px-2 py-2",
                            SESSION_THEME_STYLES[session.theme],
                            pastDay && "opacity-70",
                          )}
                        >
                          <button
                            type="button"
                            onClick={() => setSelectedSessionCtx(sessionCtx)}
                            className="flex w-full cursor-pointer flex-col gap-1 text-left"
                          >
                            <span className="font-plus-jakarta-sans text-[11px] font-bold leading-snug">
                              {getTimeRange(session)}
                            </span>
                            <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug">
                              {getSessionTitle(session)}
                            </span>
                          </button>

                          {pastDay ? (
                            <span className="inline-flex h-6 w-full items-center justify-center rounded-[5px] bg-white/80 px-1 text-[10px] font-bold text-[#6D6F78]">
                              {t("pastSessionLocked")}
                            </span>
                          ) : (
                            <div className="flex w-full min-w-0 items-center justify-center gap-1.5 pt-0.5">
                              <button
                                type="button"
                                onClick={() => handleOpenEditSession(sessionCtx)}
                                title={t("detailModal.edit")}
                                aria-label={t("detailModal.edit")}
                                className="inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] border border-black/5 bg-white/85 text-current transition-colors hover:bg-white cursor-pointer"
                              >
                                <Pencil className="size-3" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                onClick={() => handleRequestDeleteSession(sessionCtx)}
                                title={t("detailModal.delete")}
                                aria-label={t("detailModal.delete")}
                                className="inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] border border-red-200/70 bg-white/85 text-red-600 transition-colors hover:bg-white cursor-pointer"
                              >
                                <Trash2 className="size-3" aria-hidden="true" />
                              </button>
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Mobile Agenda View (Derived below sm breakpoint for clean single-column scanning) */}
        <div className="mt-4 flex flex-col divide-y divide-[#E9E9EC] border-t border-[#E9E9EC] sm:hidden">
          {activeDays.map((day) => (
            <div key={day.key} className="flex items-start gap-3 py-3">
              <span className="w-16 shrink-0 pt-0.5 font-plus-jakarta-sans text-xs font-bold text-[#6D6F78]">
                {getDayLabel(day)}
              </span>

              <div className="flex min-w-0 flex-1 flex-col gap-2">
                {day.sessions.length > 0 ? (
                  day.sessions.map((session) => {
                    const sessionCtx = buildSessionContext(day, session);
                    const pastDay = isTimelineDayPast(day);

                    return (
                      <div
                        key={session.id}
                        className={cn(
                          "flex w-full flex-col gap-2 rounded-[9px] px-3 py-2.5",
                          SESSION_THEME_STYLES[session.theme],
                          pastDay && "opacity-70",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedSessionCtx(sessionCtx)}
                          className="flex w-full cursor-pointer flex-col gap-1 text-left"
                        >
                          <span className="font-plus-jakarta-sans text-xs font-bold leading-snug">
                            {getTimeRange(session)}
                          </span>
                          <span className="font-plus-jakarta-sans text-xs font-medium leading-snug">
                            {getSessionTitle(session)}
                          </span>
                        </button>

                        {pastDay ? (
                          <span className="inline-flex h-8 items-center justify-center rounded-[7px] bg-white/80 px-2 text-xs font-bold text-[#6D6F78]">
                            {t("pastSessionLocked")}
                          </span>
                        ) : (
                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleOpenEditSession(sessionCtx)}
                              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-[7px] bg-white/80 px-2 text-xs font-bold text-current transition-colors hover:bg-white cursor-pointer"
                            >
                              <Pencil className="size-3.5 shrink-0" aria-hidden="true" />
                              <span>{t("detailModal.edit")}</span>
                            </button>
                            <button
                              type="button"
                              onClick={() => handleRequestDeleteSession(sessionCtx)}
                              className="inline-flex h-8 flex-1 items-center justify-center gap-1.5 rounded-[7px] bg-white/80 px-2 text-xs font-bold text-red-600 transition-colors hover:bg-white cursor-pointer"
                            >
                              <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                              <span>{t("detailModal.delete")}</span>
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })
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

      {/* 3. Schedule / Edit Class Modal */}
      {isScheduleModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="schedule-class-modal-title"
          onClick={closeScheduleModal}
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
                  {isEditMode ? t("modal.editTitle") : t("modal.createTitle")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
                  {isEditMode ? t("modal.editSubtitle") : t("modal.createSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={closeScheduleModal}
                aria-label={t("modal.cancel")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] bg-[#F7F7F5] text-[#121212] transition-colors hover:bg-neutral-200"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveSession} className="flex flex-col gap-3.5 sm:gap-4">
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
                    min={todayIsoMin}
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
                <p className="font-plus-jakarta-sans text-[11px] text-[#6D6F78]">
                  {t("modal.dateHint")}
                </p>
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
                  onClick={closeScheduleModal}
                  className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
                >
                  {t("modal.cancel")}
                </button>
                <Button
                  type="submit"
                  variant="primary"
                  className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none"
                >
                  {isEditMode ? t("modal.update") : t("modal.submit")}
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

            {isSessionPast(selectedSessionCtx) ? (
              <div className="flex flex-col gap-3 border-t border-neutral-200/80 pt-4">
                <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
                  {t("detailModal.pastLocked")}
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedSessionCtx(null)}
                    className="h-9 cursor-pointer rounded-[9px] bg-[#121212] px-5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 sm:text-sm"
                  >
                    {t("detailModal.close")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col-reverse gap-2 border-t border-neutral-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => handleRequestDeleteSession(selectedSessionCtx)}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[9px] border border-red-200 bg-white px-4 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                >
                  <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{t("detailModal.delete")}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedSessionCtx(null)}
                    className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
                  >
                    {t("detailModal.close")}
                  </button>
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => handleOpenEditSession(selectedSessionCtx)}
                    className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none gap-1.5"
                  >
                    <Pencil className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{t("detailModal.edit")}</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* 5. Delete confirmation */}
      {sessionPendingDelete && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-class-modal-title"
          onClick={() => setSessionPendingDelete(null)}
        >
          <div
            className="flex w-full max-w-sm flex-col gap-4 rounded-[16px] border border-[#E9E9EC] bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <h2
                id="delete-class-modal-title"
                className="font-manrope text-lg font-bold text-[#121212]"
              >
                {t("deleteModal.title")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78] sm:text-[13px]">
                {t("deleteModal.message", {
                  title: getSessionTitle(sessionPendingDelete.session),
                })}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setSessionPendingDelete(null)}
                className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
              >
                {t("deleteModal.cancel")}
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteSession}
                className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[9px] bg-red-600 px-4 text-xs font-bold text-white transition-colors hover:bg-red-700"
              >
                <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{t("deleteModal.confirm")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorClassesView;
