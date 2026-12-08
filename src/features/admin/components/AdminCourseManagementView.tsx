"use client";

import { Plus, Search } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import { Pagination } from "@/components/common/Pagination";
import { ProductCard } from "@/components/common/ProductCard";
import { Link, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { ADMIN_COURSES_MOCK_DATA } from "../mocks/adminCoursesMockData";
import type {
  AdminCourseManagementDto,
  AdminCourseStatus,
  AdminManagedCourseDto,
} from "../types";

export type AdminCoursePeriodFilter = "30d" | "90d" | "all";
export type AdminCourseStatusFilter = "all" | AdminCourseStatus;

const ITEMS_PER_PAGE = 6;
const CATALOG_TOP_ID = "admin-courses-catalog-top";

export interface AdminCourseManagementViewProps {
  data?: AdminCourseManagementDto;
  className?: string;
}

function statusTone(status: AdminCourseStatus) {
  return status;
}

export function AdminCourseManagementView({
  data = ADMIN_COURSES_MOCK_DATA,
  className,
}: AdminCourseManagementViewProps) {
  const t = useTranslations("adminCourses");
  const locale = useLocale();
  const isBangla = locale === "bn";
  const router = useRouter();

  const [courses, setCourses] = useState(data.courses);
  const [search, setSearch] = useState("");
  const [period, setPeriod] = useState<AdminCoursePeriodFilter>("30d");
  const [statusFilter, setStatusFilter] =
    useState<AdminCourseStatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);

  const filteredCourses = useMemo(() => {
    const query = search.trim().toLowerCase();

    return courses.filter((course) => {
      const title = (
        isBangla && course.titleBn ? course.titleBn : course.title
      ).toLowerCase();
      const matchesSearch = query.length === 0 || title.includes(query);
      const matchesStatus =
        statusFilter === "all" || course.status === statusFilter;
      // Period filter is visual/UI-parity for now; mock dataset is static.
      void period;
      return matchesSearch && matchesStatus;
    });
  }, [courses, isBangla, period, search, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredCourses.length / ITEMS_PER_PAGE));
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedCourses = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredCourses.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredCourses, safeCurrentPage]);

  const resetFilters = () => {
    setSearch("");
    setPeriod("30d");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const seatLabelFor = (course: AdminManagedCourseDto) => {
    if (course.availableSeats <= 0) return t("fullSeatBooking");
    return t("availableSeat", { count: course.availableSeats });
  };

  const discountTextFor = (course: AdminManagedCourseDto) => {
    if (!course.discountPercent) return undefined;
    return t("discountBadge", { percent: course.discountPercent });
  };

  const handleDelete = async (id: string, title: string) => {
    const result = await Swal.fire({
      title: t("deleteConfirmTitle"),
      text: t("deleteConfirmText", { title }),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#DC2626",
      cancelButtonColor: "#6B7280",
      confirmButtonText: t("deleteConfirm"),
      cancelButtonText: t("deleteCancel"),
      reverseButtons: true,
      focusCancel: true,
    });

    if (!result.isConfirmed) return;

    setCourses((prev) => prev.filter((course) => course.id !== id));
    setCurrentPage(1);

    await Swal.fire({
      title: t("deleteSuccessTitle"),
      text: t("deleteSuccessText", { title }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  return (
    <div
      id={CATALOG_TOP_ID}
      className={cn(
        "flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans",
        className,
      )}
    >
      {/* Header — typography matches instructor/student course management */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <Link
          href="/admin/dashboard/courses/new"
          className="font-plus-jakarta-sans inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#FD640F] px-5 py-2.5 text-sm font-medium text-white shadow-[inset_0_4px_4px_rgba(0,0,0,0.25)] transition-opacity hover:opacity-95"
        >
          <Plus className="size-5" aria-hidden="true" />
          <span>{t("createCourse")}</span>
        </Link>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-6 sm:gap-4">
        {data.stats.map((stat) => (
          <div
            key={stat.id}
            className="flex h-20 flex-col justify-between rounded-[13px] border border-[#E8E9ED] bg-white p-[15px]"
          >
            <p className="font-plus-jakarta-sans text-xs font-semibold text-[#697386] sm:text-sm">
              {t(`stats.${stat.labelKey}`)}
            </p>
            <p className="font-manrope text-lg font-extrabold text-[#121212] sm:text-[21px]">
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 border-b border-[#E8E9ED] pb-4 sm:flex-row sm:items-center sm:gap-2">
        <label className="relative flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-[8px] border border-[#E8E9ED] bg-white px-3">
          <Search className="size-4 shrink-0 text-[#8C919B]" aria-hidden="true" />
          <span className="sr-only">{t("searchLabel")}</span>
          <input
            type="search"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            className="font-plus-jakarta-sans w-full min-w-0 bg-transparent py-2.5 text-sm text-[#121212] outline-none placeholder:text-[#121212]/50"
          />
        </label>

        <select
          value={period}
          onChange={(e) => {
            setPeriod(e.target.value as AdminCoursePeriodFilter);
            setCurrentPage(1);
          }}
          aria-label={t("periodLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="30d">{t("period30")}</option>
          <option value="90d">{t("period90")}</option>
          <option value="all">{t("periodAll")}</option>
        </select>

        <select
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as AdminCourseStatusFilter);
            setCurrentPage(1);
          }}
          aria-label={t("statusLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("statusAll")}</option>
          <option value="active">{t("statusActive")}</option>
          <option value="completed">{t("statusCompleted")}</option>
          <option value="upcoming">{t("statusUpcoming")}</option>
          <option value="draft">{t("statusDraft")}</option>
        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="font-plus-jakarta-sans inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E8E9ED] bg-white px-4 text-xs font-bold text-[#343841] transition-colors hover:bg-neutral-50"
        >
          {t("reset")}
        </button>
      </div>

      {/* Course grid + common pagination (6 per page / 2 rows of 3) */}
      {filteredCourses.length > 0 ? (
        <>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 sm:gap-6">
            {paginatedCourses.map((course) => {
              const title = isBangla && course.titleBn ? course.titleBn : course.title;
              const description =
                isBangla && course.descriptionBn
                  ? course.descriptionBn
                  : course.description;
              const badges =
                isBangla && course.badgesBn ? course.badgesBn : course.badges;
              const startDate =
                isBangla && course.startDateBn ? course.startDateBn : course.startDate;

              return (
                <ProductCard
                  key={course.id}
                  id={course.id}
                  title={title}
                  description={description}
                  thumbnail={course.thumbnail}
                  badges={badges}
                  variant="live"
                  availableSeats={course.availableSeats}
                  totalSeats={course.totalSeats}
                  progressPercent={
                    course.availableSeats <= 0
                      ? 100
                      : Math.round(
                          ((course.totalSeats - course.availableSeats) /
                            course.totalSeats) *
                            100,
                        )
                  }
                  seatLabel={seatLabelFor(course)}
                  price={course.price}
                  originalPrice={course.originalPrice}
                  discountText={discountTextFor(course)}
                  startDate={startDate}
                  href={course.href}
                  statusLabel={t(`status.${course.status}`)}
                  statusTone={statusTone(course.status)}
                  onEdit={() => {
                    const editSlug =
                      course.href.split("/").filter(Boolean).pop() ?? course.id;
                    router.push(`/admin/dashboard/courses/${editSlug}/edit`);
                  }}
                  onDelete={() => {
                    void handleDelete(course.id, title);
                  }}
                  editAriaLabel={t("editCourse", { title })}
                  deleteAriaLabel={t("deleteCourse", { title })}
                />
              );
            })}
          </div>

          {filteredCourses.length > ITEMS_PER_PAGE ? (
            <Pagination
              page={safeCurrentPage}
              totalPages={totalPages}
              scrollToId={CATALOG_TOP_ID}
              onPageChange={setCurrentPage}
            />
          ) : null}
        </>
      ) : (
        <div className="rounded-[16px] border border-dashed border-neutral-300 bg-white/70 px-6 py-14 text-center">
          <p className="font-manrope text-base font-semibold text-neutral-900">
            {t("emptyTitle")}
          </p>
          <p className="font-plus-jakarta-sans mt-1 text-sm text-neutral-500">
            {t("emptyDescription")}
          </p>
        </div>
      )}
    </div>
  );
}
