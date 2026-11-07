"use client";

import {
  AlertTriangle,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  Download,
  GraduationCap,
  Hash,
  Printer,
  Share2,
  ShieldCheck,
  User,
} from "lucide-react";
import Image from "next/image";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { cn } from "@/lib/utils/cn";

import { CertificateRecordDto } from "../types";

export interface CertificateResultCardProps {
  searchedId: string;
  found: boolean;
  certificate?: CertificateRecordDto;
  onClearSearch?: () => void;
  className?: string;
}

export function CertificateResultCard({
  searchedId,
  found,
  certificate,
  onClearSearch,
  className,
}: CertificateResultCardProps) {
  const t = useTranslations("verifyCertificatePage");

  const [copied, setCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const handleCopyId = () => {
    if (!certificate) return;
    navigator.clipboard.writeText(certificate.certificateId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleShare = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const handlePrint = () => {
    if (typeof window !== "undefined") {
      window.print();
    }
  };

  // Case 1: Certificate Not Found
  if (!found || !certificate) {
    return (
      <div
        className={cn(
          "max-w-3xl mx-auto rounded-[20px] sm:rounded-[24px] bg-white p-6 sm:p-10 border border-neutral-200/80 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] font-plus-jakarta-sans text-center animate-in fade-in zoom-in-95 duration-200",
          className,
        )}
      >
        <div className="size-16 rounded-full bg-red-50 border border-red-200 flex items-center justify-center mx-auto text-[#B42318]">
          <AlertTriangle className="size-8" aria-hidden="true" />
        </div>

        <span className="inline-block mt-4 px-3 py-1 rounded-full bg-red-100 text-[#B42318] text-[11px] font-bold uppercase tracking-wider">
          {t("notFound.badge")}
        </span>

        <h3 className="font-manrope text-2xl sm:text-3xl font-bold text-[#1B1C1A] mt-2">
          {t("notFound.title")}
        </h3>

        <p className="text-xs sm:text-sm text-neutral-600 mt-2 max-w-lg mx-auto leading-relaxed">
          {t("notFound.desc", { id: searchedId })}
        </p>

        {/* Helpful Tips Box */}
        <div className="mt-6 rounded-[14px] bg-[#FAF8F5] p-4 sm:p-5 border border-neutral-200/70 text-left text-xs sm:text-[13px] text-neutral-700 space-y-2">
          <p className="font-bold text-[#1B1C1A]">{t("notFound.tipTitle")}</p>
          <ul className="space-y-1.5 list-disc list-inside text-neutral-600">
            <li>{t("notFound.tip1")}</li>
            <li>{t("notFound.tip2")}</li>
            <li>{t("notFound.tip3")}</li>
          </ul>
        </div>

        {onClearSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-6 inline-flex items-center justify-center rounded-[10px] bg-[#FD640F] hover:bg-[#e05609] text-white px-5 py-2.5 text-xs font-semibold shadow-sm transition-all cursor-pointer"
          >
            {t("notFound.tryAgain")}
          </button>
        )}
      </div>
    );
  }

  // Case 2: Certificate Found & Authenticated
  return (
    <div
      className={cn(
        "rounded-[20px] sm:rounded-[24px] bg-white border border-neutral-200/90 shadow-[0px_4px_30px_rgba(0,0,0,0.04)] p-6 sm:p-8 lg:p-10 font-plus-jakarta-sans animate-in fade-in zoom-in-95 duration-200",
        className,
      )}
    >
      {/* Top Banner: Verification Status */}
      <div className="flex items-center justify-between pb-6 border-b border-neutral-100 gap-4 flex-wrap">
        <div className="flex items-center gap-2.5">
          <div className="size-9 rounded-full bg-[#ECFDF3] border border-[#A6F4C5] flex items-center justify-center text-[#027A48] shrink-0">
            <CheckCircle2 className="size-5" aria-hidden="true" />
          </div>
          <div>
            <span className="font-bold text-xs sm:text-sm text-[#027A48]">
              {t("results.verifiedBadge")}
            </span>
            <p className="text-[11px] text-neutral-500">
              {certificate.accreditation}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-[#FAF8F5] border border-neutral-200/80 font-mono text-xs font-semibold text-[#1B1C1A]">
            {certificate.certificateId}
          </span>
          <button
            type="button"
            onClick={handleCopyId}
            className="p-1.5 rounded-[8px] hover:bg-neutral-100 text-neutral-500 hover:text-[#1B1C1A] transition-colors cursor-pointer"
            title={copied ? t("results.copied") : t("results.copyId")}
            aria-label={t("results.copyId")}
          >
            {copied ? (
              <Check className="size-4 text-[#027A48]" />
            ) : (
              <Copy className="size-4" />
            )}
          </button>
        </div>
      </div>

      {/* 2-Column Split: Credential Details (Left 7) & Certificate Visual Preview (Right 5) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 mt-6 sm:mt-8 items-start">
        {/* Left Column (7 cols): Graduate Records & Metadata Grid */}
        <div className="lg:col-span-7 space-y-6">
          {/* Header titles */}
          <div>
            <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-[#1B1C1A] tracking-tight leading-tight">
              {certificate.courseTitle}
            </h2>
            <div className="flex items-center gap-2 mt-2">
              <User className="size-4 text-[#FD640F]" aria-hidden="true" />
              <p className="text-base sm:text-lg font-bold text-[#1B1C1A]">
                {certificate.studentName}
              </p>
            </div>
          </div>

          {/* Key-Value Credentials Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-4 text-xs sm:text-[13px]">
            {/* Issue Date */}
            <div className="rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/60">
              <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <Calendar className="size-3.5 text-[#FD640F]" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {t("results.issueDate")}
                </span>
              </div>
              <p className="font-bold text-[#1B1C1A]">{certificate.issueDate}</p>
            </div>

            {/* Academic Standing */}
            <div className="rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/60">
              <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <Award className="size-3.5 text-[#FD640F]" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {t("results.academicGrade")}
                </span>
              </div>
              <p className="font-bold text-[#1B1C1A]">{certificate.grade}</p>
            </div>

            {/* Instructor / Faculty */}
            <div className="rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/60">
              <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <GraduationCap className="size-3.5 text-[#FD640F]" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {t("results.instructor")}
                </span>
              </div>
              <p className="font-bold text-[#1B1C1A]">{certificate.instructorName}</p>
            </div>

            {/* Accrediting Body */}
            <div className="rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/60">
              <div className="flex items-center gap-2 text-neutral-500 mb-1">
                <ShieldCheck className="size-3.5 text-[#FD640F]" />
                <span className="text-[11px] font-semibold uppercase tracking-wider">
                  {t("results.accreditation")}
                </span>
              </div>
              <p className="font-bold text-[#1B1C1A] line-clamp-1" title={certificate.accreditation}>
                {certificate.accreditation}
              </p>
            </div>
          </div>

          {/* Cryptographic Hash Strip */}
          <div className="rounded-[12px] bg-neutral-900 text-white p-3.5 sm:p-4">
            <div className="flex items-center gap-2 text-neutral-400 mb-1.5 text-[11px] font-semibold uppercase tracking-wider">
              <Hash className="size-3.5 text-[#FD640F]" />
              <span>{t("results.credentialHash")}</span>
            </div>
            <p className="font-mono text-xs text-neutral-300 break-all select-all">
              {certificate.credentialHash}
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3 flex-wrap pt-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-[#FD640F] hover:bg-[#e05609] text-white text-xs sm:text-sm font-semibold shadow-[0px_4px_16px_rgba(253,100,15,0.20)] transition-all cursor-pointer"
            >
              <Download className="size-4" aria-hidden="true" />
              <span>{t("results.downloadPdf")}</span>
            </button>

            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-white hover:bg-neutral-50 text-[#1B1C1A] border border-neutral-200/90 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              <Printer className="size-4 text-neutral-500" aria-hidden="true" />
              <span>{t("results.print")}</span>
            </button>

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-[10px] bg-white hover:bg-neutral-50 text-[#1B1C1A] border border-neutral-200/90 text-xs sm:text-sm font-semibold transition-all cursor-pointer"
            >
              {shareCopied ? (
                <>
                  <Check className="size-4 text-[#027A48]" />
                  <span className="text-[#027A48]">{t("results.copied")}</span>
                </>
              ) : (
                <>
                  <Share2 className="size-4 text-neutral-500" aria-hidden="true" />
                  <span>{t("results.share")}</span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Right Column (5 cols): Framed Official Certificate Preview */}
        <div className="lg:col-span-5">
          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] bg-[#EAE6DF] p-3 sm:p-4 shadow-sm border border-neutral-300/40">
            <div className="relative h-full w-full overflow-hidden rounded-[10px] shadow-md bg-white border border-neutral-300/40">
              <Image
                src={certificate.certificateImageUrl}
                alt={certificate.courseTitle}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 420px"
                className="object-contain"
              />
            </div>
          </div>
          <p className="text-[11px] text-neutral-400 text-center mt-2.5">
            Tamper-proof verifiable replica issued by MakTech Institute
          </p>
        </div>
      </div>
    </div>
  );
}
