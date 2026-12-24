"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useState, type FormEvent } from "react";

import { cn } from "@/lib/utils/cn";

export interface AdminAddCategoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (name: string) => void | Promise<void>;
  /** Existing category names, used to block duplicates (case-insensitive). */
  existingNames?: string[];
  className?: string;
}

/**
 * Add Category modal — single category-name field with Cancel / Add actions.
 * LAYOUT: Blur overlay → white card (header with close / name field / footer actions).
 * The form state lives in an inner component so it resets every time the modal reopens.
 */
export function AdminAddCategoryModal({
  isOpen,
  ...props
}: AdminAddCategoryModalProps) {
  if (!isOpen) return null;

  return <AdminAddCategoryModalContent {...props} />;
}

function AdminAddCategoryModalContent({
  onClose,
  onSave,
  existingNames = [],
  className,
}: Omit<AdminAddCategoryModalProps, "isOpen">) {
  const t = useTranslations("adminCategories.addModal");
  const titleId = useId();
  const inputId = useId();
  const errorId = useId();

  const [name, setName] = useState("");

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const trimmedName = name.trim();
  const isDuplicate = existingNames.some(
    (existing) => existing.trim().toLowerCase() === trimmedName.toLowerCase(),
  );
  const showDuplicateError = trimmedName.length > 0 && isDuplicate;
  const canSave = trimmedName.length > 0 && !isDuplicate;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!canSave) return;
    try {
      await onSave(trimmedName);
      onClose();
    } catch {
      // The parent shows the API error and keeps the modal open.
    }
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-50 flex items-center justify-center bg-[rgba(17,24,39,0.64)] p-4 backdrop-blur-[3px]",
        className,
      )}
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="flex w-full max-w-md flex-col overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] px-5 pt-5 pb-4 sm:px-6">
          <h2
            id={titleId}
            className="font-manrope text-lg font-bold tracking-tight text-[#030712] sm:text-xl"
          >
            {t("title")}
          </h2>
          <button
            type="button"
            aria-label={t("close")}
            onClick={onClose}
            className="inline-flex size-8 cursor-pointer items-center justify-center rounded-[6px] text-[#9CA3AF] transition-colors hover:bg-neutral-50 hover:text-[#6B7280]"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col gap-3.5 px-5 py-5 sm:gap-4 sm:px-6"
        >
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor={inputId}
              className="font-plus-jakarta-sans text-sm text-[#1F2937]"
            >
              {t("nameLabel")} <span className="text-[#374151]">*</span>
            </label>
            <input
              id={inputId}
              type="text"
              autoFocus
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder={t("namePlaceholder")}
              aria-invalid={showDuplicateError}
              aria-describedby={showDuplicateError ? errorId : undefined}
              className={cn(
                "font-plus-jakarta-sans h-10 w-full rounded-[8px] border bg-white px-3 text-sm text-[#374151] outline-none placeholder:text-[#9CA3AF] focus:border-[#FD640F]",
                showDuplicateError ? "border-[#DC2626]" : "border-[#C0C0C0]",
              )}
            />
            {showDuplicateError ? (
              <p
                id={errorId}
                role="alert"
                className="font-plus-jakarta-sans text-xs text-[#DC2626]"
              >
                {t("duplicateError")}
              </p>
            ) : null}
          </div>

          <div className="flex items-center justify-end gap-3 pt-3">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex h-8 cursor-pointer items-center justify-center rounded-[4px] border border-[#D1D5DB] bg-white px-5 text-xs font-medium text-[#374151] transition-colors hover:bg-neutral-50"
            >
              {t("cancel")}
            </button>
            <button
              type="submit"
              disabled={!canSave}
              className="font-manrope inline-flex h-8 cursor-pointer items-center justify-center rounded-[4px] bg-[#FD640F] px-5 text-sm font-medium text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t("save")}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
