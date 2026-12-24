"use client";

import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useId, useRef, useState } from "react";

import { cn } from "@/lib/utils/cn";

export interface AdminAddInstructorFormValues {
  name: string;
  phone: string;
  email: string;
  speciality: string;
  imageName: string | null;
}

export interface AdminAddInstructorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (values: AdminAddInstructorFormValues) => void;
  className?: string;
}

const EMPTY_FORM: AdminAddInstructorFormValues = {
  name: "",
  phone: "",
  email: "",
  speciality: "",
  imageName: null,
};

/**
 * Add New Instructor modal — name, image, phone/email, speciality, Cancel/Save.
 * LAYOUT: Blur overlay → white card (header / form fields / footer actions).
 */
export function AdminAddInstructorModal({
  isOpen,
  onClose,
  onSave,
  className,
}: AdminAddInstructorModalProps) {
  const t = useTranslations("adminInstructors.addModal");
  const titleId = useId();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [form, setForm] = useState<AdminAddInstructorFormValues>(EMPTY_FORM);

  useEffect(() => {
    if (!isOpen) return;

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
  }, [isOpen, onClose]);

  useEffect(() => {
    if (!isOpen) {
      setForm(EMPTY_FORM);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const canSave =
    form.name.trim().length > 0 &&
    form.phone.trim().length > 0 &&
    form.email.trim().length > 0 &&
    form.speciality.trim().length > 0 &&
    Boolean(form.imageName);

  const updateField = <K extends keyof AdminAddInstructorFormValues>(
    key: K,
    value: AdminAddInstructorFormValues[K],
  ) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    if (!canSave) return;
    onSave({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim(),
      speciality: form.speciality.trim(),
      imageName: form.imageName,
    });
    onClose();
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
        className="flex w-full max-w-[800px] flex-col overflow-hidden rounded-[8px] border border-[#E5E7EB] bg-white shadow-[0px_25px_50px_-12px_rgba(0,0,0,0.25)]"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#E5E7EB] px-5 pt-5 pb-4 sm:px-6">
          <h2
            id={titleId}
            className="font-manrope text-lg font-bold tracking-tight text-[#030712] uppercase sm:text-xl"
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

        <div className="flex flex-col gap-3.5 px-5 py-5 sm:gap-4 sm:px-6">
          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="add-instructor-name"
              className="font-plus-jakarta-sans text-sm text-[#1F2937]"
            >
              {t("nameLabel")} <span className="text-[#374151]">*</span>
            </label>
            <input
              id="add-instructor-name"
              type="text"
              value={form.name}
              onChange={(event) => updateField("name", event.target.value)}
              placeholder={t("namePlaceholder")}
              className="font-plus-jakarta-sans h-10 w-full rounded-[8px] border border-[#C0C0C0] bg-white px-3 text-sm text-[#374151] outline-none placeholder:text-[#9CA3AF] focus:border-[#FD640F]"
            />
          </div>

          <div className="flex flex-col gap-1.5">
            <p className="font-plus-jakarta-sans text-sm text-[#1F2937]">
              {t("imageLabel")} <span className="text-[#374151]">*</span>
            </p>
            <div className="flex items-center gap-3 rounded-[6px] border border-[#E2E8F0] bg-white px-2.5 py-1.5">
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(event) => {
                  const file = event.target.files?.[0] ?? null;
                  updateField("imageName", file?.name ?? null);
                }}
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-[26px] cursor-pointer items-center justify-center rounded-[2px] border border-[#767676] bg-[#EFEFEF] px-2 text-xs text-[#1F2937] transition-colors hover:bg-[#E5E5E5]"
              >
                {t("chooseFile")}
              </button>
              <span className="font-plus-jakarta-sans truncate text-xs text-[#4B5563]">
                {form.imageName ?? t("noFileChosen")}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-3.5">
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="add-instructor-phone"
                className="font-plus-jakarta-sans text-sm text-[#1F2937]"
              >
                {t("phoneLabel")} <span className="text-[#374151]">*</span>
              </label>
              <input
                id="add-instructor-phone"
                type="tel"
                value={form.phone}
                onChange={(event) => updateField("phone", event.target.value)}
                placeholder={t("phonePlaceholder")}
                className="font-plus-jakarta-sans h-10 w-full rounded-[8px] border border-[#C0C0C0] bg-white px-3 text-sm text-[#374151] outline-none placeholder:text-[#9CA3AF] focus:border-[#FD640F]"
              />
            </div>
            <div className="flex flex-col gap-1.5">
              <label
                htmlFor="add-instructor-email"
                className="font-plus-jakarta-sans text-sm text-[#1F2937]"
              >
                {t("emailLabel")} <span className="text-[#374151]">*</span>
              </label>
              <input
                id="add-instructor-email"
                type="email"
                value={form.email}
                onChange={(event) => updateField("email", event.target.value)}
                placeholder={t("emailPlaceholder")}
                className="font-plus-jakarta-sans h-10 w-full rounded-[8px] border border-[#C0C0C0] bg-white px-3 text-sm text-[#374151] outline-none placeholder:text-[#9CA3AF] focus:border-[#FD640F]"
              />
            </div>
          </div>

          <div className="flex flex-col gap-1.5">
            <label
              htmlFor="add-instructor-speciality"
              className="font-plus-jakarta-sans text-sm text-[#1F2937]"
            >
              {t("specialityLabel")} <span className="text-[#374151]">*</span>
            </label>
            <input
              id="add-instructor-speciality"
              type="text"
              value={form.speciality}
              onChange={(event) =>
                updateField("speciality", event.target.value)
              }
              placeholder={t("specialityPlaceholder")}
              className="font-plus-jakarta-sans h-10 w-full rounded-[8px] border border-[#C0C0C0] bg-white px-3 text-sm text-[#374151] outline-none placeholder:text-[#9CA3AF] focus:border-[#FD640F]"
            />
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
              type="button"
              onClick={handleSave}
              disabled={!canSave}
              className="font-manrope inline-flex h-8 cursor-pointer items-center justify-center rounded-[4px] bg-[#FD640F] px-5 text-sm font-medium text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] transition-colors hover:bg-[#ea580c] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {t("save")}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
