"use client";

import {
  Archive,
  Download,
  Eye,
  FileCode,
  FileSpreadsheet,
  FileText,
  Image as ImageIcon,
} from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

import type { ResourceFormat, StudentResourceDto } from "../types";

export interface StudentResourceCardProps {
  resource: StudentResourceDto;
  onView?: (resource: StudentResourceDto) => void;
  onDownload?: (resource: StudentResourceDto) => void;
  className?: string;
}

export function StudentResourceCard({
  resource,
  onView,
  onDownload,
  className,
}: StudentResourceCardProps) {
  const t = useTranslations("studentLearning.resources");

  const getFormatStyling = (format: ResourceFormat) => {
    switch (format) {
      case "PDF":
        return {
          bg: "bg-[#FFE9E8]",
          textColor: "text-[#E4493D]",
          icon: FileText,
        };
      case "ZIP":
        return {
          bg: "bg-[#EEF2FF]",
          textColor: "text-[#4F46E5]",
          icon: Archive,
        };
      case "FIG":
        return {
          bg: "bg-[#FDF2F8]",
          textColor: "text-[#DB2777]",
          icon: ImageIcon,
        };
      case "XLS":
        return {
          bg: "bg-[#ECFDF5]",
          textColor: "text-[#059669]",
          icon: FileSpreadsheet,
        };
      case "DOC":
      default:
        return {
          bg: "bg-[#EFF6FF]",
          textColor: "text-[#2563EB]",
          icon: FileCode,
        };
    }
  };

  const style = getFormatStyling(resource.format);
  const Icon = style?.icon ?? FileText;

  return (
    <div
      className={cn(
        "group relative flex min-h-[259px] w-full flex-col justify-between overflow-hidden rounded-[18px] bg-white p-[19px] shadow-2xs outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-all duration-200 hover:shadow-sm",
        className,
      )}
    >
      {/* 1. Top Row: Format Icon Tile & Format Badge */}
      <div className="flex items-start justify-between gap-3">
        {/* Format Graphic Icon Tile */}
        <div
          className={cn(
            "flex size-11 items-center justify-center rounded-[11px]",
            style.bg,
            style.textColor,
          )}
        >
          <Icon className="size-6 stroke-[1.8]" />
        </div>

        {/* Format Badge */}
        <div className="inline-flex h-[23.5px] items-center rounded-[7px] bg-[#F1F1EF] px-2 py-1">
          <span className="font-plus-jakarta-sans text-[9px] font-extrabold tracking-[0.4px] text-[#666666]">
            {resource.format}
          </span>
        </div>
      </div>

      {/* 2. Middle Content: Title, Course, Module/Lesson */}
      <div className="mt-3.5 flex flex-col">
        <h3
          title={resource.title}
          className="font-manrope line-clamp-2 text-[14px] font-semibold leading-[21px] text-[#121212] group-hover:text-[#FD640F] transition-colors"
        >
          {resource.title}
        </h3>
        <p className="font-plus-jakarta-sans mt-1 text-[10px] font-medium leading-[15px] text-[#4B5563]">
          {resource.courseName}
        </p>
        <p className="font-plus-jakarta-sans text-[10px] font-medium leading-[15px] text-[#4B5563]">
          {resource.moduleAndLesson}
        </p>
      </div>

      {/* 3. Metadata Divider & Info Row */}
      <div className="mt-3.5 border-t border-[#E8E6E2] pt-2.5">
        <div className="flex items-center justify-between">
          <div>
            <span className="font-plus-jakarta-sans block text-[8px] font-semibold uppercase leading-[12px] tracking-[0.4px] text-[#6B7280]">
              {t("fileSize")}
            </span>
            <span className="font-plus-jakarta-sans text-[10px] font-semibold leading-[15px] text-[#121212]">
              {resource.fileSize}
            </span>
          </div>

          <div className="text-right">
            <span className="font-plus-jakarta-sans block text-[8px] font-semibold uppercase leading-[12px] tracking-[0.4px] text-[#6B7280]">
              {t("uploaded")}
            </span>
            <span className="font-plus-jakarta-sans text-[10px] font-semibold leading-[15px] text-[#121212]">
              {resource.uploadedDate}
            </span>
          </div>
        </div>
      </div>

      {/* 4. Bottom Action Buttons: View + icon-only Download */}
      <div className="mt-3.5 flex items-center gap-2.5 pt-1">
        <button
          type="button"
          onClick={() => onView?.(resource)}
          className="inline-flex h-10 min-w-0 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-white px-2.5 font-plus-jakarta-sans text-xs font-bold leading-[18px] text-[#222222] outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-all hover:bg-neutral-50 active:scale-98"
        >
          <Eye className="size-3.5 shrink-0 text-neutral-500" />
          <span className="truncate">{t("view")}</span>
        </button>

        <button
          type="button"
          onClick={() => onDownload?.(resource)}
          aria-label={t("download")}
          title={t("download")}
          className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-[#FFF4ED] text-[#FD640F] outline outline-1 outline-[#FD640F]/25 -outline-offset-1 transition-all hover:bg-[#FFE8D9] hover:text-[#e05508] active:scale-98"
        >
          <Download className="size-4 stroke-[2]" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

export default StudentResourceCard;


