"use client";

import { Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";
import "sweetalert2/dist/sweetalert2.min.css";

import { cn } from "@/lib/utils/cn";

import {
  categoryApiErrorMessage,
  createAdminCategory,
  deleteAdminCategory,
  listAdminCategories,
} from "../api/adminCategoriesApi";
import type { AdminCourseCategoryDto } from "../types";

import { AdminAddCategoryModal } from "./AdminAddCategoryModal";

export interface AdminCategoryManagementViewProps {
  className?: string;
}

/**
 * Admin Categories settings — page heading + a "Category" card holding the course
 * category chips. Each chip has a trash action that confirms (SweetAlert2) before removal.
 * LAYOUT: Heading block → card (title row with Add Category CTA → chip list).
 */
export function AdminCategoryManagementView({
  className,
}: AdminCategoryManagementViewProps) {
  const t = useTranslations("adminCategories");
  const locale = useLocale();
  const [categories, setCategories] = useState<AdminCourseCategoryDto[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  useEffect(() => {
    let mounted = true;

    listAdminCategories(locale)
      .then((items) => {
        if (!mounted) return;
        setCategories(items);
        setLoadError(null);
      })
      .catch((error: unknown) => {
        if (!mounted) return;
        setLoadError(categoryApiErrorMessage(error, t("loadError")));
      })
      .finally(() => {
        if (mounted) setIsLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, [locale, t]);

  const handleAdd = async (name: string) => {
    try {
      const created = await createAdminCategory(name, locale);
      setCategories((prev) => [...prev, created]);
    } catch (error) {
      await Swal.fire({
        title: t("saveErrorTitle"),
        text: categoryApiErrorMessage(error, t("saveError")),
        icon: "error",
        confirmButtonColor: "#FD640F",
      });
      throw error;
    }
  };

  const handleDelete = async (id: string, name: string) => {
    const result = await Swal.fire({
      title: t("deleteConfirmTitle"),
      text: t("deleteConfirmText", { name }),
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

    try {
      await deleteAdminCategory(id);
      setCategories((prev) => prev.filter((category) => category.id !== id));
    } catch (error) {
      await Swal.fire({
        title: t("deleteErrorTitle"),
        text: categoryApiErrorMessage(error, t("deleteError")),
        icon: "error",
        confirmButtonColor: "#FD640F",
      });
      return;
    }

    await Swal.fire({
      title: t("deleteSuccessTitle"),
      text: t("deleteSuccessText", { name }),
      icon: "success",
      confirmButtonColor: "#FD640F",
      timer: 1800,
      showConfirmButton: false,
    });
  };

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}>
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans max-w-3xl text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <section className="font-plus-jakarta-sans flex flex-col gap-4 rounded-[13px] border border-[#E8E9ED] bg-white p-4 sm:p-5">
        <div className="flex items-center justify-between gap-3">
          <h2 className="font-manrope text-base font-bold text-neutral-900">
            {t("sectionTitle")}
          </h2>
          <button
            type="button"
            onClick={() => setIsAddOpen(true)}
            className="inline-flex h-9 shrink-0 cursor-pointer items-center justify-center rounded-[8px] bg-[#FD640F] px-4 text-xs font-medium text-white shadow-[inset_0px_4px_4px_rgba(0,0,0,0.25)] transition-colors hover:bg-[#ea580c] active:scale-98"
          >
            {t("addCategory")}
          </button>
        </div>

        {isLoading ? (
          <ul
            className="flex flex-wrap gap-2"
            aria-busy="true"
            aria-live="polite"
            aria-label={t("loadingText")}
          >
            {["w-16", "w-24", "w-20", "w-28", "w-[4.5rem]"].map((width) => (
              <li
                key={width}
                aria-hidden="true"
                className={cn(
                  "h-8 animate-pulse rounded-[6px] bg-[#EEF0F3]",
                  width,
                )}
              />
            ))}
          </ul>
        ) : loadError ? (
          <p className="text-xs text-[#DC2626]">{loadError}</p>
        ) : categories.length === 0 ? (
          <p className="text-xs text-neutral-500">{t("emptyText")}</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <li
                key={category.id}
                className="inline-flex items-center gap-2 rounded-[6px] bg-[#EEF0F3] px-3 py-2 text-xs font-medium text-[#121212]"
              >
                <span>{category.name}</span>
                <button
                  type="button"
                  aria-label={t("removeCategory", { name: category.name })}
                  onClick={() => handleDelete(category.id, category.name)}
                  className="inline-flex cursor-pointer items-center justify-center text-[#FD640F] transition-colors hover:text-[#ea580c]"
                >
                  <Trash2 className="size-3.5" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>

      <AdminAddCategoryModal
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSave={handleAdd}
        existingNames={categories.map((category) => category.name)}
      />
    </div>
  );
}
