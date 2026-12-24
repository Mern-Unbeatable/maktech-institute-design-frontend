"use client";

import {
  BookOpen,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ClipboardCheck,
  Clock,
  Pencil,
  Radio,
  Star,
  Trash2,
  Users,
  X,
} from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { type FormEvent, useCallback, useEffect, useMemo, useRef, useState } from "react";

import { ProductCard } from "@/components/common/ProductCard";
import { Button } from "@/components/ui/Button";
import { useAuth } from "@/features/auth/context/AuthContext";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { INSTRUCTOR_CLASSES_MOCK_DATA } from "../mocks/instructorClassesMockData";
import { INSTRUCTOR_DASHBOARD_MOCK_DATA } from "../mocks/instructorDashboardMockData";
import type {
  InstructorAssignedCourseDto,
  InstructorClassColorTheme,
  InstructorCoursePerformanceDto,
  InstructorMetricDto,
  InstructorScheduleDayDto,
  InstructorScheduleEventDto,
  InstructorStudentActivityDto,
  InstructorStudentCourseType,
  InstructorUpcomingClassDto,
} from "../types";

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

const SESSION_THEME_STYLES: Record<InstructorClassColorTheme, string> = {
  peach: "bg-[#FFF3EB] text-[#A9440D] border border-orange-200/60",
  lime: "bg-[#FCFFEB] text-[#353C0A] border border-lime-200/60",
  emerald: "bg-[#EBFFF2] text-[#096529] border border-emerald-200/60",
  green: "bg-[#EDFFEB] text-[#275C22] border border-green-200/60",
  magenta: "bg-[#FFEBFF] text-[#A800A8] border border-fuchsia-200/60",
  indigo: "bg-[#ECEBFF] text-[#0800A9] border border-indigo-200/60",
  blue: "bg-[#EBF3FF] text-[#002660] border border-blue-200/60",
  teal: "bg-[#EBFFFB] text-[#133F36] border border-teal-200/60",
  sand: "bg-[#FFF5EB] text-[#4A3521] border border-amber-200/60",
  jade: "bg-[#EAF8F1] text-[#16845B] border border-emerald-200/60",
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

function normalizeScheduleTheme(
  theme: InstructorScheduleEventDto["theme"],
): InstructorClassColorTheme {
  return theme === "mint" ? "jade" : theme;
}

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

function parseTimeRange(timeRange: string): { start: string; end: string } {
  const parts = timeRange.split(/\s*-\s*/);
  const start = (parts[0] ?? "").trim();
  const end = (parts[1] ?? "").trim();
  return { start, end };
}

function resolveScheduleDayDate(day: InstructorScheduleDayDto): Date {
  const year = day.year ?? 2026;
  const monthIndex = (day.month ?? 11) - 1;
  return new Date(year, monthIndex, day.dayNumber);
}

function isPastScheduleDay(day: InstructorScheduleDayDto): boolean {
  return isPastCalendarDate(resolveScheduleDayDate(day));
}

export interface InstructorDashboardOverviewViewProps {
  initialMetrics?: InstructorMetricDto[];
  initialCourses?: InstructorAssignedCourseDto[];
  initialClasses?: InstructorUpcomingClassDto[];
  initialActivities?: InstructorStudentActivityDto[];
  initialSchedule?: InstructorScheduleDayDto[];
  initialPerformance?: InstructorCoursePerformanceDto[];
}

export function InstructorDashboardOverviewView({
  initialMetrics = INSTRUCTOR_DASHBOARD_MOCK_DATA.metrics,
  initialCourses = INSTRUCTOR_DASHBOARD_MOCK_DATA.assignedCourses,
  initialClasses = INSTRUCTOR_DASHBOARD_MOCK_DATA.upcomingClasses,
  initialActivities = INSTRUCTOR_DASHBOARD_MOCK_DATA.studentActivities,
  initialSchedule = INSTRUCTOR_DASHBOARD_MOCK_DATA.scheduleDays,
  initialPerformance = INSTRUCTOR_DASHBOARD_MOCK_DATA.performance,
}: InstructorDashboardOverviewViewProps) {
  const t = useTranslations("instructorDashboard");
  const tModal = useTranslations("instructorClasses.modal");
  const tClasses = useTranslations("instructorClasses");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const { user } = useAuth();

  const courseOptions = INSTRUCTOR_CLASSES_MOCK_DATA.courseOptions;
  const defaultCourse = courseOptions[0];
  const defaultClassPreset = defaultCourse?.classOptions?.[0]?.id ?? "custom";
  const datePickerRef = useRef<HTMLInputElement | null>(null);

  const scheduleScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);
  const [scheduleDays, setScheduleDays] =
    useState<InstructorScheduleDayDto[]>(initialSchedule);
  const [selectedDayId, setSelectedDayId] = useState<string | null>(null);
  const [editingDayId, setEditingDayId] = useState<string | null>(null);
  const [isScheduleModalOpen, setIsScheduleModalOpen] = useState(false);
  const [formCourseId, setFormCourseId] = useState(defaultCourse?.id ?? "");
  const [formDeliveryType, setFormDeliveryType] =
    useState<InstructorStudentCourseType>("live");
  const [formClassOptionId, setFormClassOptionId] = useState(defaultClassPreset);
  const [formCustomClassName, setFormCustomClassName] = useState("");
  const [formDate, setFormDate] = useState("");
  const [formStartTime, setFormStartTime] = useState("10:00 AM");
  const [formEndTime, setFormEndTime] = useState("11:00 AM");
  const [formTheme, setFormTheme] = useState<InstructorClassColorTheme>("peach");
  const [pendingDeleteDayId, setPendingDeleteDayId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const scheduleMonthLabel = useMemo(() => {
    const first = scheduleDays[0];
    if (!first) return t("schedule.month");
    const monthName = MONTH_LABELS_EN[(first.month ?? 11) - 1] ?? "November";
    return `${monthName} ${first.year ?? 2026}`;
  }, [scheduleDays, t]);

  const selectedDay = useMemo(
    () => scheduleDays.find((day) => day.id === selectedDayId) ?? null,
    [scheduleDays, selectedDayId],
  );

  const editingDay = useMemo(
    () => scheduleDays.find((day) => day.id === editingDayId) ?? null,
    [scheduleDays, editingDayId],
  );

  const pendingDeleteDay = useMemo(
    () => scheduleDays.find((day) => day.id === pendingDeleteDayId) ?? null,
    [scheduleDays, pendingDeleteDayId],
  );

  const activeCourse = useMemo(
    () => courseOptions.find((opt) => opt.id === formCourseId) ?? courseOptions[0],
    [courseOptions, formCourseId],
  );

  const classOptionsForCourse = useMemo(
    () => activeCourse?.classOptions ?? [],
    [activeCourse],
  );

  const todayIsoMin = useMemo(() => toIsoDateInputMin(getStartOfToday()), []);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  const openSessionDetails = (day: InstructorScheduleDayDto) => {
    if (!day.event) return;
    setSelectedDayId(day.id);
  };

  const closeEditSession = () => {
    setIsScheduleModalOpen(false);
    setEditingDayId(null);
    setFormCustomClassName("");
  };

  const openEditSession = (day: InstructorScheduleDayDto) => {
    if (!day.event) return;
    if (isPastScheduleDay(day)) {
      showToast(t("schedule.pastDateToast"));
      return;
    }

    const matchedCourse =
      courseOptions.find((c) =>
        c.classOptions?.some(
          (opt) => opt.label === day.event?.title || opt.labelBn === day.event?.titleBn,
        ),
      ) ?? courseOptions[0];
    const matchedClass =
      matchedCourse?.classOptions?.find(
        (opt) => opt.label === day.event?.title || opt.labelBn === day.event?.titleBn,
      ) ?? null;
    const { start, end } = parseTimeRange(day.event.time);

    setSelectedDayId(null);
    setEditingDayId(day.id);
    setFormCourseId(matchedCourse?.id ?? "");
    setFormDeliveryType("live");
    setFormClassOptionId(matchedClass?.id ?? "custom");
    setFormCustomClassName(matchedClass ? "" : day.event.title);
    setFormDate(formatFormDate(resolveScheduleDayDate(day)));
    setFormStartTime(start || "10:00 AM");
    setFormEndTime(end || "11:00 AM");
    setFormTheme(normalizeScheduleTheme(day.event.theme));
    setIsScheduleModalOpen(true);
  };

  const handleCourseChange = (nextCourseId: string) => {
    setFormCourseId(nextCourseId);
    const nextCourse = courseOptions.find((c) => c.id === nextCourseId);
    setFormClassOptionId(nextCourse?.classOptions?.[0]?.id ?? "custom");
    setFormCustomClassName("");
  };

  const handleNativeDatePick = (isoValue: string) => {
    if (!isoValue) return;
    const picked = parseFormDateToDate(isoValue);
    if (!picked) return;
    if (isPastCalendarDate(picked)) {
      showToast(t("schedule.pastDateToast"));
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

  const handleSaveEdit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!editingDayId) return;
    const sourceDay = scheduleDays.find((d) => d.id === editingDayId);
    if (!sourceDay?.event) return;
    if (isPastScheduleDay(sourceDay)) {
      showToast(t("schedule.pastDateToast"));
      closeEditSession();
      return;
    }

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

    if (!resolvedTitleEn || !startTrimmed || !endTrimmed || !dateTrimmed) {
      showToast(tClasses("missingFieldsToast"));
      return;
    }

    const parsedDate = parseFormDateToDate(dateTrimmed);
    if (!parsedDate) {
      showToast(tClasses("missingFieldsToast"));
      return;
    }

    if (isPastCalendarDate(parsedDate)) {
      showToast(t("schedule.pastDateToast"));
      return;
    }

    const targetDay =
      scheduleDays.find((d) => sameCalendarDay(resolveScheduleDayDate(d), parsedDate)) ??
      null;
    if (!targetDay) {
      showToast(tClasses("missingFieldsToast"));
      return;
    }

    const timeFormatted = `${startTrimmed.toLowerCase()} - ${endTrimmed.toLowerCase()}`;
    const nextEvent: InstructorScheduleEventDto = {
      ...sourceDay.event,
      time: timeFormatted,
      timeBn: `${startTrimmed} - ${endTrimmed}`,
      title: resolvedTitleEn,
      titleBn: resolvedTitleBn,
      theme: formTheme,
    };

    setScheduleDays((prev) =>
      prev.map((d) => {
        if (d.id === editingDayId && d.id !== targetDay.id) {
          return { ...d, event: undefined };
        }
        if (d.id === targetDay.id) {
          return { ...d, event: nextEvent };
        }
        return d;
      }),
    );
    closeEditSession();
    showToast(t("schedule.updatedToast"));
  };

  const requestDeleteSession = (day: InstructorScheduleDayDto) => {
    if (!day.event) return;
    if (isPastScheduleDay(day)) {
      showToast(t("schedule.pastDateToast"));
      return;
    }
    setSelectedDayId(null);
    setPendingDeleteDayId(day.id);
  };

  const confirmDeleteSession = () => {
    if (!pendingDeleteDayId) return;
    const day = scheduleDays.find((d) => d.id === pendingDeleteDayId);
    if (day && isPastScheduleDay(day)) {
      setPendingDeleteDayId(null);
      showToast(t("schedule.pastDateToast"));
      return;
    }
    setScheduleDays((prev) =>
      prev.map((d) => (d.id === pendingDeleteDayId ? { ...d, event: undefined } : d)),
    );
    setPendingDeleteDayId(null);
    showToast(t("schedule.deletedToast"));
  };

  const updateScrollState = useCallback(() => {
    const el = scheduleScrollRef.current;
    if (!el) return;
    const { scrollLeft, scrollWidth, clientWidth } = el;
    setCanScrollLeft(scrollLeft > 6);
    setCanScrollRight(scrollLeft + clientWidth < scrollWidth - 6);
  }, []);

  useEffect(() => {
    const el = scheduleScrollRef.current;
    if (!el) return;
    updateScrollState();
    el.addEventListener("scroll", updateScrollState, { passive: true });
    window.addEventListener("resize", updateScrollState);
    return () => {
      el.removeEventListener("scroll", updateScrollState);
      window.removeEventListener("resize", updateScrollState);
    };
  }, [updateScrollState]);

  const handleScrollSchedule = (direction: "left" | "right") => {
    const el = scheduleScrollRef.current;
    if (!el) return;
    // Scroll smoothly by ~2-3 columns on mobile (220px) or ~60% of container width on larger screens
    const scrollDistance = Math.max(220, Math.round(el.clientWidth * 0.6));
    el.scrollBy({
      left: direction === "left" ? -scrollDistance : scrollDistance,
      behavior: "smooth",
    });
    setTimeout(updateScrollState, 350);
  };

  // Greeting name priority: active session name -> mock name -> "Ismail"
  const displayName =
    user?.name?.split(" ")[0] ?? INSTRUCTOR_DASHBOARD_MOCK_DATA.instructorName;

  // Icon resolver for metric items
  const getMetricIcon = (iconName: InstructorMetricDto["iconName"]) => {
    switch (iconName) {
      case "BookOpen":
        return BookOpen;
      case "Users":
        return Users;
      case "Calendar":
        return Calendar;
      case "ClipboardCheck":
        return ClipboardCheck;
      case "Star":
        return Star;
      default:
        return BookOpen;
    }
  };

  return (
    <div className="flex w-full flex-col gap-7 sm:gap-8">
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Page Header (Styled identically to student dashboard header) */}
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl">
          {t("greeting", { name: displayName })}
        </h1>
        <p className="font-plus-jakarta-sans text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      {/* 2. Top 5-Card Metrics Strip — stacked on mobile so labels never truncate */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-3.5 lg:grid-cols-5">
        {initialMetrics.map((metric) => {
          const Icon = getMetricIcon(metric.iconName);
          return (
            <div
              key={metric.id}
              className="flex h-full flex-col items-start gap-2.5 rounded-[14px] border border-[#E9E9EC] bg-white p-3.5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm sm:flex-row sm:items-center sm:gap-3.5 sm:p-4"
            >
              <div className="flex size-9 shrink-0 items-center justify-center rounded-[10px] bg-[#FFF3EB] text-[#FD640F] sm:size-[42px] sm:rounded-[11px]">
                <Icon className="size-4 sm:size-5" aria-hidden="true" />
              </div>
              <div className="flex min-w-0 flex-col">
                <span className="font-plus-jakarta-sans text-[11px] font-normal leading-snug text-[#6D6F78] sm:text-xs">
                  {isBangla && metric.labelBn ? metric.labelBn : metric.label}
                </span>
                <span className="font-manrope mt-0.5 text-xl font-extrabold leading-tight text-[#121212] tabular-nums sm:text-2xl lg:text-[30px]">
                  {metric.value}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* 3. My Assigned Courses Section */}
      <section aria-labelledby="assigned-courses-heading" className="flex flex-col gap-4 sm:gap-5">
        <div className="flex items-center justify-between">
          <div>
            <h2
              id="assigned-courses-heading"
              className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl"
            >
              {t("assignedCourses.heading")}
            </h2>
            <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
              {t("assignedCourses.description")}
            </p>
          </div>

          <Link
            href="/instructor/dashboard/courses"
            className="group font-plus-jakarta-sans inline-flex items-center gap-1 text-xs font-bold text-[#585960] transition-colors hover:text-[#FD640F] sm:text-sm"
          >
            <span>{t("assignedCourses.viewAll")}</span>
            <ChevronRight className="size-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        {/* 3-Column Assigned Course Cards (Reusing ProductCard with variant='enrolled') */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 sm:gap-6">
          {initialCourses.map((course) => (
            <ProductCard
              key={course.id}
              id={course.id}
              title={isBangla && course.titleBn ? course.titleBn : course.title}
              description={
                isBangla && course.descriptionBn ? course.descriptionBn : course.description
              }
              thumbnail={course.thumbnail}
              variant="enrolled"
              badges={isBangla && course.badgesBn ? course.badgesBn : course.badges}
              completedLessons={course.completedLessons}
              totalLessons={course.totalLessons}
              progressPercent={course.progressPercent}
              ctaText={t("assignedCourses.viewDetails")}
              href={
                course.href && course.href !== "/instructor/dashboard/courses"
                  ? course.href
                  : `/instructor/dashboard/courses/${course.slug}`
              }
            />
          ))}
        </div>
      </section>

      {/* 4. Middle Row: Upcoming Classes (2-col span) + Recent Student Activity (1-col span) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 sm:gap-6">
        {/* Left: Upcoming Classes */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-2">
          {/* Card Header */}
          <div className="flex items-center justify-between pb-2 border-b border-[#E9E9EC]">
            <div>
              <h2 className="font-manrope text-lg font-bold text-[#121212]">
                {t("upcomingClasses.heading")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
                {t("upcomingClasses.description")}
              </p>
            </div>

            <Link
              href="/instructor/dashboard/classes"
              className="group font-plus-jakarta-sans inline-flex items-center gap-1 text-xs font-bold text-[#585960] transition-colors hover:text-[#FD640F]"
            >
              <span>{t("upcomingClasses.viewAll")}</span>
              <ChevronRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>

          {/* Classes List */}
          <div className="divide-y divide-[#E9E9EC]">
            {initialClasses.map((item) => (
              <div
                key={item.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3.5 py-4 first:pt-4 last:pb-0"
              >
                <div className="flex items-start sm:items-center gap-3.5 min-w-0">
                  {/* Date Tile */}
                  <div className="flex size-[48px] shrink-0 flex-col items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white shadow-2xs">
                    <span className="font-manrope text-[17px] font-bold text-[#121212] leading-none">
                      {item.dayNumber}
                    </span>
                    <span className="font-plus-jakarta-sans mt-0.5 text-[10px] text-[#6D6F78] leading-none uppercase">
                      {isBangla && item.dayNameBn ? item.dayNameBn : item.dayName}
                    </span>
                  </div>

                  {/* Title & Meta */}
                  <div className="flex flex-col min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-manrope text-sm font-semibold text-[#121212] truncate">
                        {isBangla && item.titleBn ? item.titleBn : item.title}
                      </span>
                      {item.isLive ? (
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#EAF8F1] px-2.5 py-0.5 font-plus-jakarta-sans text-[10px] font-bold text-[#16845B]">
                          <span className="size-1.5 rounded-full bg-[#16845B] animate-pulse" />
                          {t("upcomingClasses.liveNow")}
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-[#FFF3EB] px-2.5 py-0.5 font-plus-jakarta-sans text-[10px] font-bold text-[#DF5000]">
                          {t("upcomingClasses.upcoming")}
                        </span>
                      )}
                    </div>
                    <span className="font-plus-jakarta-sans text-xs text-[#6D6F78] truncate mt-0.5">
                      {isBangla && item.courseTitleBn ? item.courseTitleBn : item.courseTitle}
                    </span>
                    <div className="font-plus-jakarta-sans mt-1 flex items-center gap-1.5 text-xs text-[#777777]">
                      <Clock className="size-3.5 shrink-0 text-[#777777]" />
                      <span>{isBangla && item.timeStringBn ? item.timeStringBn : item.timeString}</span>
                    </div>
                  </div>
                </div>

                {/* Action CTA */}
                <div className="self-end sm:self-auto shrink-0">
                  {item.isLive ? (
                    <Link
                      href={item.actionHref ?? "/instructor/dashboard/live"}
                      className="font-plus-jakarta-sans inline-flex items-center gap-1.5 rounded-[9px] bg-[#FD640F] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#e05508]"
                    >
                      <Radio className="size-3.5 animate-pulse" />
                      <span>{t("upcomingClasses.joinClass")}</span>
                    </Link>
                  ) : (
                    <Link
                      href={item.actionHref ?? "/instructor/dashboard/classes"}
                      className="font-plus-jakarta-sans inline-flex items-center rounded-[9px] border border-[#E9E9EC] bg-white px-4 py-2 text-xs font-bold text-[#121212] transition-colors hover:bg-neutral-50 hover:border-neutral-300"
                    >
                      {t("upcomingClasses.details")}
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Recent Student Activity */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-1">
          <div className="pb-2 border-b border-[#E9E9EC]">
            <h2 className="font-manrope text-lg font-bold text-[#121212]">
              {t("recentActivity.heading")}
            </h2>
            <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
              {t("recentActivity.description")}
            </p>
          </div>

          <div className="divide-y divide-[#E9E9EC] flex-1">
            {initialActivities.map((act) => (
              <div key={act.id} className="flex items-start gap-3 py-3 sm:py-3.5 first:pt-3.5 last:pb-0">
                <div className="flex size-[34px] shrink-0 items-center justify-center rounded-full bg-[#222222] font-plus-jakarta-sans text-[11px] font-bold text-white shadow-2xs">
                  {act.initials}
                </div>
                <div className="flex flex-col min-w-0">
                  <p className="font-plus-jakarta-sans text-xs font-bold text-[#121212] leading-tight">
                    {act.studentName}{" "}
                    <span className="font-normal text-neutral-700">
                      {isBangla && act.actionTextBn ? act.actionTextBn : act.actionText}
                    </span>
                  </p>
                  <p className="font-plus-jakarta-sans text-[11px] text-[#6D6F78] mt-0.5">
                    {isBangla && act.targetBn ? act.targetBn : act.target} ·{" "}
                    {isBangla && act.timeAgoBn ? act.timeAgoBn : act.timeAgo}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 5. Bottom Row: Weekly Teaching Schedule (2-col span) + Course Performance (1-col span) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3 sm:gap-6">
        {/* Left: Weekly Teaching Schedule */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-2">
          {/* Header with Month & Controls */}
          <div className="flex items-center justify-between gap-3 pb-3 border-b border-[#E9E9EC]">
            <div className="min-w-0">
              <h2 className="font-manrope text-lg font-bold text-[#121212]">
                {t("schedule.heading")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
                {scheduleMonthLabel}
              </p>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <Link
                href="/instructor/dashboard/classes"
                className="hidden sm:inline-flex items-center rounded-[9px] border border-[#E9E9EC] bg-white px-2.5 py-1.5 font-plus-jakarta-sans text-[11px] font-bold text-[#585960] transition-colors hover:border-[#FD640F] hover:text-[#FD640F]"
              >
                {t("schedule.manageAll")}
              </Link>
              <button
                type="button"
                onClick={() => handleScrollSchedule("left")}
                disabled={!canScrollLeft}
                className={cn(
                  "flex size-8 items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900",
                  canScrollLeft
                    ? "cursor-pointer"
                    : "opacity-40 cursor-not-allowed",
                )}
                aria-label={t("schedule.previousWeek")}
              >
                <ChevronLeft className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => handleScrollSchedule("right")}
                disabled={!canScrollRight}
                className={cn(
                  "flex size-8 items-center justify-center rounded-[9px] border border-[#E9E9EC] bg-white text-neutral-700 transition-colors hover:bg-neutral-50 hover:text-neutral-900",
                  canScrollRight
                    ? "cursor-pointer"
                    : "opacity-40 cursor-not-allowed",
                )}
                aria-label={t("schedule.nextWeek")}
              >
                <ChevronRight className="size-4" />
              </button>
            </div>
          </div>

          {/* Schedule Strip (Horizontal scrollable calendar columns with clean left dividers) */}
          <div
            ref={scheduleScrollRef}
            className="mt-4 flex items-stretch overflow-x-auto divide-x divide-[#E9E9EC] pb-2 min-h-[210px] scroll-smooth no-scrollbar"
          >
            {scheduleDays.map((day) => {
              const event = day.event;
              const pastDay = isPastScheduleDay(day);

              return (
                <div
                  key={day.id}
                  className="flex w-[118px] min-w-[118px] sm:w-auto sm:min-w-[120px] sm:flex-1 shrink-0 flex-col gap-2.5 px-2.5 py-2 first:pl-0"
                >
                  {/* Day Header */}
                  <span className="font-plus-jakarta-sans text-[11px] font-bold text-[#6D6F78]">
                    {isBangla && day.dayNameBn ? day.dayNameBn : day.dayName} {day.dayNumber}
                  </span>

                  {/* Optional Schedule Event Card */}
                  {event && (
                    <div
                      className={cn(
                        "flex w-full min-w-0 flex-col gap-1.5 overflow-hidden rounded-[7px] p-2 text-[10px] shadow-2xs",
                        pastDay && "opacity-70",
                        SESSION_THEME_STYLES[normalizeScheduleTheme(event.theme)],
                      )}
                    >
                      <button
                        type="button"
                        onClick={() => openSessionDetails(day)}
                        className="flex w-full cursor-pointer flex-col gap-1 text-left transition-opacity hover:opacity-90"
                      >
                        <span className="font-plus-jakarta-sans font-bold leading-tight break-words">
                          {isBangla && event.timeBn ? event.timeBn : event.time}
                        </span>
                        <span className="font-plus-jakarta-sans font-normal leading-tight line-clamp-2">
                          {isBangla && event.titleBn ? event.titleBn : event.title}
                        </span>
                      </button>

                      {pastDay ? (
                        <span className="inline-flex h-6 w-full items-center justify-center rounded-[5px] bg-white/80 px-1 text-[10px] font-bold text-[#6D6F78]">
                          {t("schedule.past")}
                        </span>
                      ) : (
                        <div className="flex w-full min-w-0 items-center justify-center gap-1.5 pt-0.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              openEditSession(day);
                            }}
                            title={t("schedule.edit")}
                            aria-label={t("schedule.edit")}
                            className="inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] border border-black/5 bg-white/85 text-current transition-colors hover:bg-white cursor-pointer"
                          >
                            <Pencil className="size-3" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              requestDeleteSession(day);
                            }}
                            title={t("schedule.delete")}
                            aria-label={t("schedule.delete")}
                            className="inline-flex size-7 shrink-0 items-center justify-center rounded-[6px] border border-red-200/70 bg-white/85 text-red-600 transition-colors hover:bg-white cursor-pointer"
                          >
                            <Trash2 className="size-3" aria-hidden="true" />
                          </button>
                        </div>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Course Performance */}
        <div className="flex flex-col rounded-[14px] border border-[#E9E9EC] bg-white p-5 shadow-[0px_8px_24px_rgba(18,18,18,0.04),0px_1px_2px_rgba(18,18,18,0.03)] sm:p-6 lg:col-span-1">
          <div className="pb-3 border-b border-[#E9E9EC]">
            <h2 className="font-manrope text-lg font-bold text-[#121212]">
              {t("coursePerformance.heading")}
            </h2>
            <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
              {t("coursePerformance.description")}
            </p>
          </div>

          <div className="flex flex-col gap-5 pt-4">
            {initialPerformance.map((item) => (
              <div key={item.id} className="flex flex-col gap-2">
                <div className="flex items-center justify-between font-plus-jakarta-sans text-xs">
                  <span className="font-medium text-[#121212] truncate max-w-[210px]">
                    {isBangla && item.titleBn ? item.titleBn : item.title}
                  </span>
                  <span className="font-bold text-[#121212]">{item.completionPercent}%</span>
                </div>
                <div
                  className="h-1.5 w-full overflow-hidden rounded-full bg-[#EEEEEE]"
                  role="progressbar"
                  aria-valuenow={item.completionPercent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                >
                  <div
                    className="h-full rounded-full bg-[#FD640F] transition-all duration-500"
                    style={{ width: `${item.completionPercent}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Session details modal (same pattern as My Classes) */}
      {selectedDay?.event && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="overview-class-detail-title"
          onClick={() => setSelectedDayId(null)}
        >
          <div
            className="flex w-full max-w-md flex-col gap-5 rounded-[16px] border border-neutral-200 bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-neutral-200/80 pb-4">
              <div className="flex min-w-0 flex-col gap-1">
                <p className="font-plus-jakarta-sans text-[11px] font-bold uppercase tracking-wide text-[#6D6F78]">
                  {t("schedule.detailTitle")}
                </p>
                <h2
                  id="overview-class-detail-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
                >
                  {isBangla && selectedDay.event.titleBn
                    ? selectedDay.event.titleBn
                    : selectedDay.event.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setSelectedDayId(null)}
                aria-label={t("schedule.detailClose")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-neutral-600 transition-colors hover:bg-neutral-200 hover:text-neutral-900"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 text-xs sm:text-[13px]">
              <div className="flex items-center gap-2 rounded-[10px] border border-[#E9E9EC] p-3">
                <Calendar className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[11px] text-[#6D6F78]">
                    {t("schedule.detailDay")}
                  </span>
                  <span className="block truncate font-medium text-[#121212]">
                    {isBangla && selectedDay.dayNameBn
                      ? selectedDay.dayNameBn
                      : selectedDay.dayName}{" "}
                    {selectedDay.dayNumber}, {scheduleMonthLabel}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-[10px] border border-[#E9E9EC] p-3">
                <Clock className="size-4 shrink-0 text-[#FD640F]" aria-hidden="true" />
                <div className="min-w-0">
                  <span className="block text-[11px] text-[#6D6F78]">
                    {t("schedule.detailTime")}
                  </span>
                  <span className="block truncate font-medium text-[#121212]">
                    {isBangla && selectedDay.event.timeBn
                      ? selectedDay.event.timeBn
                      : selectedDay.event.time}
                  </span>
                </div>
              </div>
            </div>

            {isPastScheduleDay(selectedDay) ? (
              <div className="flex flex-col gap-3 border-t border-neutral-200/80 pt-4">
                <p className="font-plus-jakarta-sans text-xs text-[#6D6F78]">
                  {t("schedule.detailPastLocked")}
                </p>
                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setSelectedDayId(null)}
                    className="h-9 cursor-pointer rounded-[9px] bg-[#121212] px-5 text-xs font-semibold text-white transition-colors hover:bg-neutral-800 sm:text-sm"
                  >
                    {t("schedule.detailClose")}
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col-reverse gap-2 border-t border-neutral-200/80 pt-4 sm:flex-row sm:items-center sm:justify-between">
                <button
                  type="button"
                  onClick={() => requestDeleteSession(selectedDay)}
                  className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[9px] border border-red-200 bg-white px-4 text-xs font-semibold text-red-600 transition-colors hover:bg-red-50"
                >
                  <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                  <span>{t("schedule.delete")}</span>
                </button>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedDayId(null)}
                    className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
                  >
                    {t("schedule.detailClose")}
                  </button>
                  <Button
                    type="button"
                    variant="primary"
                    onClick={() => openEditSession(selectedDay)}
                    className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none gap-1.5"
                  >
                    <Pencil className="size-3.5 shrink-0" aria-hidden="true" />
                    <span>{t("schedule.edit")}</span>
                  </Button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Edit schedule session modal (same fields as My Classes) */}
      {isScheduleModalOpen && editingDay?.event && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="overview-edit-class-title"
          onClick={closeEditSession}
        >
          <div
            className="flex w-full max-w-[500px] flex-col gap-5 rounded-[16px] border border-[#E9E9EC] bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2
                  id="overview-edit-class-title"
                  className="font-manrope text-lg sm:text-xl font-bold text-[#121212]"
                >
                  {tModal("editTitle")}
                </h2>
                <p className="font-plus-jakarta-sans mt-0.5 text-xs text-[#6D6F78]">
                  {tModal("editSubtitle")}
                </p>
              </div>
              <button
                type="button"
                onClick={closeEditSession}
                aria-label={tModal("cancel")}
                className="flex size-8 cursor-pointer items-center justify-center rounded-[8px] bg-[#F7F7F5] text-[#121212] transition-colors hover:bg-neutral-200"
              >
                <X className="size-4" />
              </button>
            </div>

            <form onSubmit={handleSaveEdit} className="flex flex-col gap-3.5 sm:gap-4">
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="overview-class-course-select"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {tModal("courseLabel")}
                </label>
                <div className="relative">
                  <select
                    id="overview-class-course-select"
                    value={formCourseId}
                    onChange={(e) => handleCourseChange(e.target.value)}
                    className="h-10 sm:h-[42px] w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                  >
                    {courseOptions.map((opt) => (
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

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="overview-class-type-select"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {tModal("typeLabel")}
                </label>
                <div className="relative">
                  <select
                    id="overview-class-type-select"
                    value={formDeliveryType}
                    onChange={(e) =>
                      setFormDeliveryType(e.target.value as InstructorStudentCourseType)
                    }
                    className="h-10 sm:h-[42px] w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                  >
                    <option value="live">{tModal("liveOnlineOption")}</option>
                    <option value="offline">{tModal("offlineOption")}</option>
                  </select>
                  <ChevronDown
                    className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-[#121212]"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="overview-class-name-select"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {tModal("classNameLabel")}
                </label>
                <div className="relative">
                  <select
                    id="overview-class-name-select"
                    value={formClassOptionId}
                    onChange={(e) => setFormClassOptionId(e.target.value)}
                    className="h-10 sm:h-[42px] w-full cursor-pointer appearance-none rounded-[9px] border border-[#E9E9EC] bg-white pl-3.5 pr-9 text-xs sm:text-[13px] text-[#121212] focus:border-[#FD640F] focus:outline-none"
                  >
                    {classOptionsForCourse.map((opt) => (
                      <option key={opt.id} value={opt.id}>
                        {isBangla && opt.labelBn ? opt.labelBn : opt.label}
                      </option>
                    ))}
                    <option value="custom">{tModal("customClassOption")}</option>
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
                    placeholder={tModal("customClassPlaceholder")}
                    className="mt-1 h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                )}
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="overview-class-date-input"
                  className="text-xs font-semibold text-[#121212]"
                >
                  {tModal("dateLabel")}
                </label>
                <div className="relative">
                  <input
                    id="overview-class-date-input"
                    type="text"
                    value={formDate}
                    onChange={(e) => setFormDate(e.target.value)}
                    placeholder={tModal("datePlaceholder")}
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
                    aria-label={tModal("pickDateAria")}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 cursor-pointer rounded p-1 text-[#6D6F78] transition-colors hover:text-[#FD640F]"
                  >
                    <Calendar className="size-4" aria-hidden="true" />
                  </button>
                </div>
                <p className="font-plus-jakarta-sans text-[11px] text-[#6D6F78]">
                  {tModal("dateHint")}
                </p>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="overview-class-start-time"
                    className="text-xs font-semibold text-[#121212]"
                  >
                    {tModal("startTimeLabel")}
                  </label>
                  <input
                    id="overview-class-start-time"
                    type="text"
                    value={formStartTime}
                    onChange={(e) => setFormStartTime(e.target.value)}
                    placeholder={tModal("startTimePlaceholder")}
                    className="h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="overview-class-end-time"
                    className="text-xs font-semibold text-[#121212]"
                  >
                    {tModal("endTimeLabel")}
                  </label>
                  <input
                    id="overview-class-end-time"
                    type="text"
                    value={formEndTime}
                    onChange={(e) => setFormEndTime(e.target.value)}
                    placeholder={tModal("endTimePlaceholder")}
                    className="h-10 sm:h-[42px] w-full rounded-[9px] border border-[#E9E9EC] bg-white px-3.5 text-xs sm:text-[13px] text-[#121212] placeholder:text-[#6D6F78] focus:border-[#FD640F] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <span className="text-xs font-semibold text-[#121212]">
                  {tModal("colorLabel")}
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

              <div className="mt-1 flex items-center justify-end gap-2.5 border-t border-[#E9E9EC] pt-4">
                <button
                  type="button"
                  onClick={closeEditSession}
                  className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
                >
                  {tModal("cancel")}
                </button>
                <Button
                  type="submit"
                  variant="primary"
                  className="h-9 rounded-[9px] px-4 text-xs font-bold shadow-none"
                >
                  {tModal("update")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete confirmation */}
      {pendingDeleteDay?.event && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="overview-delete-class-title"
          onClick={() => setPendingDeleteDayId(null)}
        >
          <div
            className="flex w-full max-w-sm flex-col gap-4 rounded-[16px] border border-[#E9E9EC] bg-white p-5 shadow-2xl sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-col gap-1">
              <h2
                id="overview-delete-class-title"
                className="font-manrope text-lg font-bold text-[#121212]"
              >
                {t("schedule.deleteTitle")}
              </h2>
              <p className="font-plus-jakarta-sans text-xs text-[#6D6F78] sm:text-[13px]">
                {t("schedule.deleteMessage", {
                  title:
                    isBangla && pendingDeleteDay.event.titleBn
                      ? pendingDeleteDay.event.titleBn
                      : pendingDeleteDay.event.title,
                })}
              </p>
            </div>

            <div className="flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={() => setPendingDeleteDayId(null)}
                className="h-9 cursor-pointer rounded-[9px] border border-[#E9E9EC] bg-white px-4 text-xs font-semibold text-[#121212] transition-colors hover:bg-neutral-50"
              >
                {t("schedule.cancel")}
              </button>
              <button
                type="button"
                onClick={confirmDeleteSession}
                className="inline-flex h-9 cursor-pointer items-center justify-center gap-1.5 rounded-[9px] bg-red-600 px-4 text-xs font-bold text-white transition-colors hover:bg-red-700"
              >
                <Trash2 className="size-3.5 shrink-0" aria-hidden="true" />
                <span>{t("schedule.confirmDelete")}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default InstructorDashboardOverviewView;
