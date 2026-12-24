"use client";

import {
  AlertTriangle,
  Award,
  Calendar,
  Check,
  CheckCircle2,
  Copy,
  GraduationCap,
  Hash,
  Search,
  Share2,
  ShieldCheck,
  User,
} from "lucide-react";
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
  const [hashCopied, setHashCopied] = useState(false);
  const [shareCopied, setShareCopied] = useState(false);

  const handleCopyId = () => {
    if (!certificate) return;
    navigator.clipboard.writeText(certificate.certificateId);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCopyHash = () => {
    if (!certificate) return;
    navigator.clipboard.writeText(certificate.credentialHash);
    setHashCopied(true);
    setTimeout(() => setHashCopied(false), 2000);
  };

  const handleShare = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  // Case 1: Certificate Not Found
  if (!found || !certificate) {
    return (
      <div
        className={cn(
          "max-w-3xl mx-auto rounded-[24px] sm:rounded-[28px] bg-white p-6 sm:p-10 border border-neutral-200/80 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] font-plus-jakarta-sans text-center animate-in fade-in zoom-in-95 duration-200",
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
        <div className="mt-6 rounded-2xl bg-[#FAF8F5] p-5 border border-neutral-200/70 text-left text-xs sm:text-[13px] text-neutral-700 space-y-2">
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
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-[#FD640F] hover:bg-[#e05609] text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
          >
            <Search className="size-4" />
            <span>{t("notFound.tryAgain")}</span>
          </button>
        )}
      </div>
    );
  }

  // Case 2: Certificate Found & Authenticated (Prestigious Institutional Layout)
  return (
    <div
      className={cn(
        "max-w-4xl mx-auto relative rounded-[24px] sm:rounded-[28px] bg-white border border-[#E8E2D9] shadow-[0px_20px_50px_-12px_rgba(0,0,0,0.06),0px_1px_3px_rgba(0,0,0,0.03)] overflow-hidden font-plus-jakarta-sans animate-in fade-in zoom-in-95 duration-200",
        className,
      )}
    >
      {/* Decorative Brand Accent Ribbon */}
      <div className="h-2 w-full bg-gradient-to-r from-[#FD640F] via-[#FF8C42] to-[#FD640F]" />

      {/* Decorative Faint Registry Seal Watermark */}
      <div
        className="pointer-events-none absolute -right-10 -top-10 size-60 rounded-full border-[12px] border-neutral-900/[0.025] flex items-center justify-center select-none"
        aria-hidden="true"
      >
        <div className="size-40 rounded-full border-[6px] border-dashed border-neutral-900/[0.02] flex items-center justify-center">
          <Award className="size-20 text-neutral-900/[0.03]" />
        </div>
      </div>

      <div className="p-6 sm:p-8 lg:p-10 space-y-8">
        {/* Top Header: Verification Status & Credential ID Pill */}
        <div className="flex items-center justify-between gap-4 flex-wrap pb-6 border-b border-neutral-100">
          <div className="flex items-center gap-3">
            <div className="size-11 rounded-2xl bg-[#ECFDF3] border border-[#A6F4C5] shadow-xs flex items-center justify-center text-[#027A48] shrink-0">
              <CheckCircle2 className="size-6" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-[#027A48] animate-pulse" />
                <span className="font-extrabold text-xs sm:text-sm text-[#027A48] tracking-wide uppercase">
                  {t("results.verifiedBadge")}
                </span>
              </div>
              <p className="text-xs text-neutral-500 mt-0.5">
                {t("results.registryStatus")}
              </p>
            </div>
          </div>

          {/* Official Alphanumeric Credential ID Badge */}
          <div className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-neutral-900 text-white font-mono text-xs sm:text-[13px] font-semibold shadow-xs">
            <span className="text-neutral-400 select-none">ID:</span>
            <span className="tracking-wider">{certificate.certificateId}</span>
            <button
              type="button"
              onClick={handleCopyId}
              className="ml-1.5 p-1 rounded-md hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer"
              title={copied ? t("results.copied") : t("results.copyId")}
              aria-label={t("results.copyId")}
            >
              {copied ? (
                <Check className="size-3.5 text-[#A6F4C5]" />
              ) : (
                <Copy className="size-3.5" />
              )}
            </button>
          </div>
        </div>

        {/* Awardee & Curriculum Presentation Card */}
        <div className="rounded-2xl bg-[#FAF8F5]/90 p-6 sm:p-8 border border-neutral-200/80 text-center relative overflow-hidden">
          {/* Eyebrow */}
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FD640F]/10 border border-[#FD640F]/20 text-[#FD640F] text-xs font-bold uppercase tracking-widest mb-3">
            <Award className="size-3.5" />
            <span>{t("results.awardedTo")}</span>
          </div>

          {/* Student Recipient Name */}
          <h1 className="font-manrope text-3xl sm:text-4xl lg:text-[42px] font-extrabold text-[#121212] tracking-tight">
            {certificate.studentName}
          </h1>

          {/* Academic Statement */}
          <p className="text-xs sm:text-sm text-neutral-500 mt-2 max-w-xl mx-auto leading-relaxed">
            {t("results.curriculumNotice")}
          </p>

          {/* Course Name Highlighting Banner */}
          <div className="mt-5 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-xl bg-white border border-neutral-200/90 shadow-xs">
            <GraduationCap className="size-5 text-[#FD640F]" />
            <span className="font-manrope text-base sm:text-lg font-bold text-[#121212]">
              {certificate.courseTitle}
            </span>
          </div>
        </div>

        {/* 2x2 Key Credential Attributes Grid (No Truncation) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {/* Issue Date */}
          <div className="rounded-2xl bg-white p-5 border border-neutral-200/90 shadow-xs flex items-start gap-4 hover:border-neutral-300 transition-colors">
            <div className="size-11 rounded-xl bg-[#FD640F]/10 text-[#FD640F] flex items-center justify-center shrink-0 border border-[#FD640F]/20">
              <Calendar className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
                {t("results.issueDate")}
              </span>
              <p className="font-bold text-sm sm:text-base text-[#121212] mt-0.5">
                {certificate.issueDate}
              </p>
              <span className="text-[11px] text-neutral-400 mt-0.5 block">
                Lifetime Verification Validity
              </span>
            </div>
          </div>

          {/* Academic Standing */}
          <div className="rounded-2xl bg-white p-5 border border-neutral-200/90 shadow-xs flex items-start gap-4 hover:border-neutral-300 transition-colors">
            <div className="size-11 rounded-xl bg-[#FD640F]/10 text-[#FD640F] flex items-center justify-center shrink-0 border border-[#FD640F]/20">
              <Award className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
                {t("results.academicGrade")}
              </span>
              <p className="font-bold text-sm sm:text-base text-[#121212] mt-0.5">
                {certificate.grade}
              </p>
              <span className="text-[11px] text-neutral-400 mt-0.5 block">
                Verified Examination Result
              </span>
            </div>
          </div>

          {/* Instructor & Faculty */}
          <div className="rounded-2xl bg-white p-5 border border-neutral-200/90 shadow-xs flex items-start gap-4 hover:border-neutral-300 transition-colors">
            <div className="size-11 rounded-xl bg-[#FD640F]/10 text-[#FD640F] flex items-center justify-center shrink-0 border border-[#FD640F]/20">
              <User className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
                {t("results.instructor")}
              </span>
              <p className="font-bold text-sm sm:text-base text-[#121212] mt-0.5">
                {certificate.instructorName}
              </p>
              <span className="text-[11px] text-neutral-400 mt-0.5 block">
                Faculty & Industry Mentorship
              </span>
            </div>
          </div>

          {/* Accrediting Authority */}
          <div className="rounded-2xl bg-white p-5 border border-neutral-200/90 shadow-xs flex items-start gap-4 hover:border-neutral-300 transition-colors">
            <div className="size-11 rounded-xl bg-[#FD640F]/10 text-[#FD640F] flex items-center justify-center shrink-0 border border-[#FD640F]/20">
              <ShieldCheck className="size-5" />
            </div>
            <div className="min-w-0 flex-1">
              <span className="text-[11px] font-bold text-neutral-400 uppercase tracking-wider block">
                {t("results.accreditation")}
              </span>
              <p className="font-bold text-sm sm:text-base text-[#121212] mt-0.5">
                {certificate.accreditation}
              </p>
              <span className="text-[11px] text-neutral-400 mt-0.5 block">
                Official Institutional Council
              </span>
            </div>
          </div>
        </div>

        {/* Cryptographic Hash Authenticity Box */}
        <div className="rounded-2xl bg-gradient-to-br from-neutral-950 via-neutral-900 to-neutral-950 text-white p-5 sm:p-6 border border-neutral-800 shadow-inner">
          <div className="flex items-center justify-between gap-2 mb-2.5 flex-wrap">
            <div className="flex items-center gap-2 text-xs font-bold text-[#FD640F] uppercase tracking-wider">
              <Hash className="size-4" />
              <span>{t("results.credentialHash")}</span>
            </div>
            <span className="text-[11px] text-neutral-400 font-mono">
              SHA-256 Tamper-Proof Cryptographic Signature
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 bg-neutral-900/90 rounded-xl px-4 py-3 border border-neutral-800">
            <p className="font-mono text-xs text-neutral-300 break-all select-all flex-1">
              {certificate.credentialHash}
            </p>
            <button
              type="button"
              onClick={handleCopyHash}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors cursor-pointer shrink-0"
              title={hashCopied ? t("results.copied") : t("results.copyHash")}
              aria-label={t("results.copyHash")}
            >
              {hashCopied ? (
                <Check className="size-4 text-[#A6F4C5]" />
              ) : (
                <Copy className="size-4" />
              )}
            </button>
          </div>

          <p className="text-[11px] text-neutral-400 mt-2.5">
            {t("results.immutableNotice")}
          </p>
        </div>

        {/* Balanced Footer: Security Assurance & Action Buttons */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-neutral-100 flex-wrap">
          <div className="flex items-center gap-2 text-xs text-neutral-500 font-medium">
            <ShieldCheck className="size-4 text-[#027A48]" />
            <span>256-bit SSL encrypted institutional registry verification</span>
          </div>

          <div className="flex items-center gap-3 flex-wrap">
            {onClearSearch && (
              <button
                type="button"
                onClick={onClearSearch}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-neutral-50 text-[#121212] border border-neutral-200 text-xs sm:text-sm font-semibold transition-all cursor-pointer shadow-xs"
              >
                <Search className="size-4 text-neutral-500" />
                <span>{t("results.verifyAnother")}</span>
              </button>
            )}

            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FD640F] hover:bg-[#e05609] text-white text-xs sm:text-sm font-semibold shadow-[0px_4px_16px_rgba(253,100,15,0.20)] transition-all cursor-pointer"
            >
              {shareCopied ? (
                <>
                  <Check className="size-4" />
                  <span>{t("results.copied")}</span>
                </>
              ) : (
                <>
                  <Share2 className="size-4" aria-hidden="true" />
                  <span>{t("results.share")}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
