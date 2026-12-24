"use client";

import { MoreVertical, Plus, Search, Users } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type MouseEvent as ReactMouseEvent,
} from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import { Pagination } from "@/components/common/Pagination";
import { Badge } from "@/components/ui/Badge";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { ADMIN_INSTRUCTORS_MOCK_DATA } from "../mocks/adminInstructorsMockData";
import type {
  AdminInstructorManagementDto,
  AdminInstructorStatus,
  AdminManagedInstructorDto,
} from "../types";
import {
  AdminAddInstructorModal,
  type AdminAddInstructorFormValues,
} from "./AdminAddInstructorModal";

export type AdminInstructorStatusFilter = "all" | AdminInstructorStatus;

const ITEMS_PER_PAGE = 6;
const TABLE_TOP_ID = "admin-instructors-table-top";

export interface AdminInstructorManagementViewProps {
  data?: AdminInstructorManagementDto;
  className?: string;
}

/**
 * Admin Instructor Management — header + Add CTA, KPI strip, search + status filters,
 * peach-header table, ⋮ action menu, common Pagination (6/page).
 * LAYOUT: Header row → stats → search/status → table → footer.
 */
export function AdminInstructorManagementView({
  data = ADMIN_INSTRUCTORS_MOCK_DATA,
  className,
}: AdminInstructorManagementViewProps) {
  const t = useTranslations("adminInstructors");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const [instructors, setInstructors] = useState(data.instructors);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] =
    useState<AdminInstructorStatusFilter>("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [openMenuId, setOpenMenuId] = useState<string | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!openMenuId) return;

    const handlePointerDown = (event: MouseEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpenMenuId(null);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpenMenuId(null);
    };

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [openMenuId]);

  const formatNumber = (num: number | string): string => {
    if (!isBangla) return String(num);
    const bnDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return String(num).replace(/\d/g, (d) => bnDigits[parseInt(d, 10)] ?? d);
  };

  const getName = (instructor: AdminManagedInstructorDto) =>
    isBangla && instructor.nameBn ? instructor.nameBn : instructor.name;

  const filteredInstructors = useMemo(() => {
    const query = search.trim().toLowerCase();
    return instructors.filter((instructor) => {
      const matchesStatus =
        statusFilter === "all" || instructor.status === statusFilter;
      if (!matchesStatus) return false;
      if (!query) return true;
      const name = getName(instructor).toLowerCase();
      return (
        name.includes(query) ||
        instructor.email.toLowerCase().includes(query) ||
        instructor.phone.toLowerCase().includes(query)
      );
    });
  }, [instructors, isBangla, search, statusFilter]);

  const resetFilters = () => {
    setSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  const totalCount = filteredInstructors.length;
  const totalPages = Math.max(1, Math.ceil(totalCount / ITEMS_PER_PAGE));
  const safePage = Math.min(currentPage, totalPages);

  const paginatedInstructors = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredInstructors.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredInstructors, safePage]);

  const startIdx = totalCount === 0 ? 0 : (safePage - 1) * ITEMS_PER_PAGE + 1;
  const endIdx = Math.min(safePage * ITEMS_PER_PAGE, totalCount);

  const toggleMenu = (
    event: ReactMouseEvent<HTMLButtonElement>,
    id: string,
  ) => {
    event.stopPropagation();
    setOpenMenuId((prev) => (prev === id ? null : id));
  };

  const handleSuspend = (id: string) => {
    setInstructors((prev) =>
      prev.map((instructor) =>
        instructor.id === id
          ? {
              ...instructor,
              status:
                instructor.status === "active" ? "suspend" : "active",
            }
          : instructor,
      ),
    );
    setOpenMenuId(null);
  };

  const handleDelete = async (id: string, name: string) => {
    setOpenMenuId(null);

    const result = await Swal.fire({
      title: t("actions.deleteConfirmTitle"),
      text: t("actions.deleteConfirmText", { name }),
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#DC2626",
      cancelButtonColor: "#6B7280",
      confirmButtonText: t("actions.deleteConfirm"),
      cancelButtonText: t("actions.deleteCancel"),
      reverseButtons: true,
      focusCancel: true,
    });

    if (!result.isConfirmed) return;

    setInstructors((prev) => prev.filter((instructor) => instructor.id !== id));
    setCurrentPage(1);

    await Swal.fire({
      title: t("actions.deleteSuccessTitle"),
      text: t("actions.deleteSuccessText", { name }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  const handleAddInstructor = (values: AdminAddInstructorFormValues) => {
    const nextInstructor: AdminManagedInstructorDto = {
      id: `instructor-new-${Date.now()}`,
      name: values.name,
      email: values.email,
      phone: values.phone,
      assignedCourseCount: 0,
      status: "active",
    };
    setInstructors((prev) => [nextInstructor, ...prev]);
    setSearch("");
    setStatusFilter("all");
    setCurrentPage(1);
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between sm:gap-6">
        <div className="flex min-w-0 flex-col gap-1">
          <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
            {t("heading")}
          </h1>
          <p className="font-plus-jakarta-sans mt-0.5 max-w-3xl text-xs text-neutral-500 sm:text-sm">
            {t("subtitle")}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsAddModalOpen(true)}
          className="font-plus-jakarta-sans inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#FD640F] px-5 text-sm font-medium text-white shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#ea580c] active:scale-98"
        >
          <Plus className="size-5 shrink-0" aria-hidden="true" />
          <span>{t("addInstructor")}</span>
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {data.stats.map((stat) => (
          <div
            key={stat.id}
            className="flex h-20 flex-col justify-between rounded-[13px] border border-[#E8E9ED] bg-white p-[15px]"
          >
            <p className="font-plus-jakarta-sans text-xs font-semibold text-[#697386] sm:text-sm">
              {t(`stats.${stat.labelKey}`)}
            </p>
            <p className="font-manrope text-lg font-extrabold text-[#121212] sm:text-[21px]">
              {formatNumber(stat.value)}
            </p>
          </div>
        ))}
      </div>

      <div
        id={TABLE_TOP_ID}
        className="scroll-mt-6 flex flex-col gap-3 border-b border-[#E8E9ED] pb-4 sm:flex-row sm:items-center sm:gap-2"
      >
        <label className="relative flex min-h-[44px] min-w-0 flex-1 items-center gap-2 rounded-[8px] border border-[#E8E9ED] bg-white px-3">
          <Search
            className="size-4 shrink-0 text-[#8C919B]"
            aria-hidden="true"
          />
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
          value={statusFilter}
          onChange={(e) => {
            setStatusFilter(e.target.value as AdminInstructorStatusFilter);
            setCurrentPage(1);
          }}
          aria-label={t("statusLabel")}
          className="font-plus-jakarta-sans h-11 w-full shrink-0 cursor-pointer rounded-[8px] border border-[#E8E9ED] bg-white px-3 text-sm text-[#5F6571] outline-none sm:w-[166px]"
        >
          <option value="all">{t("statusAll")}</option>
          <option value="active">{t("statusActive")}</option>
          <option value="suspend">{t("statusSuspend")}</option>
        </select>

        <button
          type="button"
          onClick={resetFilters}
          className="font-plus-jakarta-sans inline-flex h-11 shrink-0 cursor-pointer items-center justify-center rounded-[8px] border border-[#E8E9ED] bg-white px-4 text-xs font-bold text-[#343841] transition-colors hover:bg-neutral-50"
        >
          {t("reset")}
        </button>
      </div>

      <div className="w-full overflow-hidden rounded-[12px] bg-white shadow-2xs">
        {paginatedInstructors.length > 0 ? (
          <div className="w-full overflow-x-auto">
            <table className="w-full min-w-[900px] border-collapse text-left lg:min-w-full">
              <thead className="bg-[#FFF2EB]">
                <tr className="bg-[#FFF2EB]">
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 pr-3 pl-4 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black first:rounded-tl-[12px] sm:pl-5"
                  >
                    {t("columns.name")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                  >
                    {t("columns.email")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                  >
                    {t("columns.phone")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                  >
                    {t("columns.assignedCourse")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] px-3 py-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black sm:px-4"
                  >
                    {t("columns.status")}
                  </th>
                  <th
                    scope="col"
                    className="bg-[#FFF2EB] py-3 pr-4 pl-3 font-plus-jakarta-sans text-xs font-medium whitespace-nowrap text-black last:rounded-tr-[12px] sm:pr-5"
                  >
                    {t("columns.action")}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E4E4E4]">
                {paginatedInstructors.map((instructor) => {
                  const isMenuOpen = openMenuId === instructor.id;
                  const suspendLabel =
                    instructor.status === "active"
                      ? t("actions.suspend")
                      : t("actions.activate");

                  return (
                    <tr
                      key={instructor.id}
                      className="transition-colors hover:bg-[#FAF8F5]/60"
                    >
                      <td className="max-w-[180px] py-3 pr-3 pl-4 align-middle font-plus-jakarta-sans text-[13px] leading-snug font-medium text-[#0C0C0C] sm:py-3.5 sm:pl-5 sm:text-sm">
                        {getName(instructor)}
                      </td>
                      <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-medium text-[#0C0C0C] sm:px-4 sm:py-3.5 sm:text-[13px]">
                        {instructor.email}
                      </td>
                      <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-medium whitespace-nowrap text-[#0C0C0C] sm:px-4 sm:py-3.5 sm:text-[13px]">
                        {instructor.phone}
                      </td>
                      <td className="px-3 py-3 align-middle font-plus-jakarta-sans text-xs leading-snug font-normal text-[#121212] tabular-nums sm:px-4 sm:py-3.5 sm:text-[13px]">
                        {formatNumber(instructor.assignedCourseCount)}
                      </td>
                      <td className="px-3 py-3 align-middle sm:px-4 sm:py-3.5">
                        <Badge
                          variant={
                            instructor.status === "suspend"
                              ? "danger"
                              : "success"
                          }
                          className="text-[11px]"
                        >
                          {instructor.status === "suspend"
                            ? t("statusSuspend")
                            : t("statusActive")}
                        </Badge>
                      </td>
                      <td className="relative py-3 pr-4 pl-3 align-middle sm:py-3.5 sm:pr-5">
                        <div
                          className="relative inline-flex"
                          ref={isMenuOpen ? menuRef : undefined}
                        >
                          <button
                            type="button"
                            aria-label={t("actions.openMenu")}
                            aria-expanded={isMenuOpen}
                            aria-haspopup="menu"
                            onClick={(event) =>
                              toggleMenu(event, instructor.id)
                            }
                            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[8px] text-[#121212] transition-colors hover:bg-black/5"
                          >
                            <MoreVertical
                              className="size-4"
                              aria-hidden="true"
                            />
                          </button>

                          {isMenuOpen ? (
                            <div
                              role="menu"
                              className="absolute top-full right-0 z-20 mt-1 min-w-[148px] overflow-hidden rounded-[8px] bg-white shadow-[0px_8px_24px_rgba(0,0,0,0.12)]"
                            >
                              <Link
                                href={`/admin/dashboard/instructors/${instructor.id}`}
                                role="menuitem"
                                className="font-plus-jakarta-sans block bg-[#FD640F] px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-[#ea580c]"
                                onClick={() => setOpenMenuId(null)}
                              >
                                {t("actions.seeDetails")}
                              </Link>
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() => handleSuspend(instructor.id)}
                                className="font-plus-jakarta-sans block w-full cursor-pointer px-3 py-2 text-left text-xs font-medium text-[#121212] transition-colors hover:bg-[#FD640F] hover:text-white"
                              >
                                {suspendLabel}
                              </button>
                              <button
                                type="button"
                                role="menuitem"
                                onClick={() =>
                                  void handleDelete(
                                    instructor.id,
                                    getName(instructor),
                                  )
                                }
                                className="font-plus-jakarta-sans block w-full cursor-pointer px-3 py-2 text-left text-xs font-medium text-[#121212] transition-colors hover:bg-[#FD640F] hover:text-white"
                              >
                                {t("actions.delete")}
                              </button>
                            </div>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 text-center">
            <Users className="mb-3 size-10 text-neutral-300" />
            <p className="font-plus-jakarta-sans text-sm font-medium text-neutral-600">
              {t("emptyTitle")}
            </p>
            <p className="font-plus-jakarta-sans mt-1 text-xs text-neutral-500">
              {t("emptyDescription")}
            </p>
          </div>
        )}

        {totalCount > 0 ? (
          <div className="flex flex-col items-center justify-center gap-3 rounded-b-[12px] border-t border-[#E9E9EC] bg-[#F2F0ED] px-4 py-4 text-center sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3.5 sm:text-left">
            <p className="font-plus-jakarta-sans shrink-0 text-xs font-medium text-[#6D6F78] sm:text-[13px] sm:font-normal sm:text-[#121212]">
              {t("showingResults", {
                start: formatNumber(startIdx),
                end: formatNumber(endIdx),
                total: formatNumber(totalCount),
              })}
            </p>
            {totalPages > 1 ? (
              <Pagination
                page={safePage}
                totalPages={totalPages}
                scrollToId={TABLE_TOP_ID}
                onPageChange={setCurrentPage}
                className="w-full sm:w-auto"
              />
            ) : null}
          </div>
        ) : null}
      </div>

      <AdminAddInstructorModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onSave={handleAddInstructor}
      />
    </div>
  );
}

export default AdminInstructorManagementView;
