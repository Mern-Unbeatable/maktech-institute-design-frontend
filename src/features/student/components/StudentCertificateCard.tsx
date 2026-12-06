"use client";

import { Award, CheckCircle2, Download, Eye, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

import type { StudentCertificateDto } from "../types";

export interface StudentCertificateCardProps {
  certificate: StudentCertificateDto;
  onView?: (certificate: StudentCertificateDto) => void;
  onDownload?: (certificate: StudentCertificateDto) => void;
  className?: string;
}

export function StudentCertificateCard({
  certificate,
  onView,
  onDownload,
  className,
}: StudentCertificateCardProps) {
  const t = useTranslations("studentLearning.certificates");

  return (
    <div
      className={cn(
        "group relative flex w-full flex-col justify-between overflow-hidden rounded-[18px] bg-white shadow-2xs outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-all duration-200 hover:shadow-md",
        className,
      )}
    >
      {/* 1. Top Section: Dark Background Frame with Authentic Diploma Preview */}
      <div className="bg-[#181818] p-3.5 sm:p-[15px]">
        {/* Inner Diploma Canvas with Radial Center Glow & Gold Double Border */}
        <div
          style={{
            background:
              "radial-gradient(ellipse 70.71% 70.71% at 50% 50%, #F5DFBD 0%, rgba(245, 223, 189, 0.15) 100%), #FFFAF2",
          }}
          className="relative flex min-h-[220px] flex-col items-center justify-between p-3.5 text-center select-none outline outline-4 outline-[#D7A34B] -outline-offset-4 sm:p-4"
        >
          {/* Top Brand Ribbon Emblem */}
          <div className="flex flex-col items-center">
            <div className="flex size-6 items-center justify-center text-[#FD640F]">
              <Award className="size-5 stroke-[2]" />
            </div>
            <span className="font-plus-jakarta-sans text-[9px] font-medium tracking-[2px] text-[#888888] uppercase sm:text-[10px]">
              {t("academyName")}
            </span>
          </div>

          {/* Certificate Title */}
          <h4 className="font-serif text-[19px] font-normal leading-[1.3] text-[#121212] sm:text-[22px]">
            {t("completionTitle")}
          </h4>

          {/* Recipient Attribution */}
          <div className="flex flex-col items-center">
            <span className="font-plus-jakarta-sans text-[8.5px] font-normal text-[#888888] sm:text-[9px]">
              {t("proudlyPresented")}
            </span>
            <span className="font-serif text-[17px] font-medium leading-[1.3] text-[#121212] sm:text-[19px]">
              {certificate.studentName}
            </span>
          </div>

          {/* Completion & Course Title */}
          <div className="flex flex-col items-center">
            <span className="font-plus-jakarta-sans text-[8.5px] font-normal text-[#888888] sm:text-[9px]">
              {t("successfullyCompleting")}
            </span>
            <span className="font-manrope line-clamp-1 text-xs font-semibold text-[#9D5C20] sm:text-[13px]">
              {certificate.courseTitle}
            </span>
          </div>

          {/* Bottom Signatures & Accreditation Stamp Row */}
          <div className="mt-2 flex w-full items-end justify-between border-t border-[#D7A34B]/30 pt-2 text-[8px]">
            {/* Instructor Signature Meta */}
            <div className="text-center">
              <span className="font-plus-jakarta-sans block font-semibold text-[#121212]">
                {certificate.leadInstructor}
              </span>
              <span className="font-plus-jakarta-sans block text-[7.5px] text-[#888888]">
                {certificate.instructorRole || t("leadInstructor")}
              </span>
            </div>

            {/* Center Verified Emblem / Rosette */}
            <div className="flex size-6 items-center justify-center rounded-full bg-[#D7A34B]/15 text-[#9D5C20]">
              <ShieldCheck className="size-3.5 stroke-[2]" />
            </div>

            {/* Issue Date Meta */}
            <div className="text-center">
              <span className="font-plus-jakarta-sans block font-semibold text-[#121212]">
                {certificate.issueDate}
              </span>
              <span className="font-plus-jakarta-sans block text-[7.5px] text-[#888888]">
                {t("dateIssued")}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Bottom Details Section: Status Badge, Meta, and Action Buttons */}
      <div className="flex flex-1 flex-col justify-between p-4 sm:p-[18px]">
        <div>
          {/* Verified Status Badge */}
          <div className="inline-flex items-center gap-1.5 rounded-[7px] bg-[#E7F7F0] px-2 py-1">
            <CheckCircle2 className="size-3 text-[#0E7750]" />
            <span className="font-plus-jakarta-sans text-[9px] font-extrabold tracking-[0.4px] text-[#0E7750]">
              {t("verified")}
            </span>
          </div>

          {/* Course Name */}
          <h3
            title={certificate.courseTitle}
            className="font-manrope mt-2 line-clamp-1 text-[15px] font-semibold leading-6 text-[#121212] group-hover:text-[#FD640F] transition-colors sm:text-base"
          >
            {certificate.courseTitle}
          </h3>

          {/* Recipient Meta */}
          <p className="font-plus-jakarta-sans mt-0.5 text-[10px] font-medium leading-[15px] text-[#4B5563]">
            {t("issuedTo", {
              name: certificate.studentName,
              date: certificate.issueDateShort,
            })}
          </p>

          {/* Certificate ID */}
          <p className="font-plus-jakarta-sans text-[10px] font-medium leading-[15px] text-[#4B5563]">
            {t("certificateId", { id: certificate.certificateId })}
          </p>
        </div>

        {/* Action Buttons Row */}
        <div className="mt-4 flex items-center justify-between gap-3 pt-1">
          {/* View Certificate CTA Button */}
          <button
            type="button"
            onClick={() => onView?.(certificate)}
            className="inline-flex h-10 flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-[10px] bg-[#FD640F] px-4 font-plus-jakarta-sans text-xs font-semibold leading-[18px] text-white shadow-2xs transition-all hover:bg-[#e05508] active:scale-98"
          >
            <Eye className="size-3.5" />
            <span>{t("viewCertificate")}</span>
          </button>

          {/* Download Action Button */}
          <button
            type="button"
            onClick={() => onDownload?.(certificate)}
            title={t("download")}
            aria-label={t("download")}
            className="inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-[10px] bg-white text-[#222222] outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs transition-all hover:bg-neutral-50 active:scale-98"
          >
            <Download className="size-4 stroke-[2]" />
          </button>
        </div>
      </div>
    </div>
  );
}

export default StudentCertificateCard;

