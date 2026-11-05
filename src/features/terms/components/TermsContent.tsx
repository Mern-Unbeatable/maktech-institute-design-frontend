"use client";

import { AlertCircle, ArrowUp } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils/cn";

import { TermsMetadataDto, TermsSectionDto } from "../types";

export interface TermsContentProps {
  sections: TermsSectionDto[];
  metadata: TermsMetadataDto;
  bindingNoticeBadge: string;
  bindingNoticeText: string;
  backToTopText: string;
  documentVersionLabel: string;
  legalDisclaimer: string;
  className?: string;
}

export function TermsContent({
  sections,
  metadata,
  bindingNoticeBadge,
  bindingNoticeText,
  backToTopText,
  documentVersionLabel,
  legalDisclaimer,
  className,
}: TermsContentProps) {
  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  /**
   * Helper to format content text, transforming email addresses (like contact@maktech.edu)
   * into clickable orange mailto links.
   */
  const renderFormattedContent = (content: string) => {
    const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
    const parts = content.split(emailRegex);

    return parts.map((part, index) => {
      if (emailRegex.test(part)) {
        return (
          <a
            key={index}
            href={`mailto:${part}`}
            className="font-medium text-[#FD640F] underline-offset-4 hover:underline"
          >
            {part}
          </a>
        );
      }
      return <React.Fragment key={index}>{part}</React.Fragment>;
    });
  };

  return (
    <div className={cn("mx-auto w-full max-w-[920px]", className)}>
      {/* Notice of Binding Agreement Card */}
      <div className="rounded-[16px] border border-neutral-200/90 bg-white p-6 sm:p-7 shadow-[0px_1px_3px_rgba(0,0,0,0.03)]">
        <div className="flex items-center gap-2 text-[#FD640F]">
          <AlertCircle className="h-4 w-4 shrink-0 text-[#FD640F]" />
          <span className="font-plus-jakarta-sans text-[11px] sm:text-xs font-bold uppercase tracking-[1px]">
            {bindingNoticeBadge}
          </span>
        </div>
        <p className="mt-3 font-plus-jakarta-sans text-sm sm:text-[15px] leading-relaxed text-neutral-600 font-normal">
          {bindingNoticeText}
        </p>
      </div>

      {/* Numbered Terms Clauses List */}
      <div className="mt-6 sm:mt-8 divide-y divide-neutral-200/80">
        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="py-8 sm:py-10 first:pt-4"
          >
            {/* Clause Header: Number + Title */}
            <div className="flex items-baseline">
              <span className="mr-3 font-manrope text-lg sm:text-xl font-bold tracking-tight text-[#FD640F]">
                {section.number}
              </span>
              <h2 className="font-manrope text-xl sm:text-2xl font-bold tracking-tight text-neutral-900">
                {section.title}
              </h2>
            </div>

            {/* Clause Content Body */}
            <p className="mt-3.5 sm:mt-4 font-plus-jakarta-sans text-[15px] sm:text-base leading-[26px] sm:leading-[28px] text-neutral-600 font-normal">
              {renderFormattedContent(section.content)}
            </p>
          </article>
        ))}
      </div>

      {/* Bottom Footer Actions & Document Version Bar */}
      <div className="mt-6 border-t border-neutral-200/80 pt-6 sm:pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Back to top button */}
        <button
          type="button"
          onClick={handleScrollToTop}
          className="inline-flex items-center gap-1.5 font-plus-jakarta-sans text-xs sm:text-sm font-semibold text-neutral-600 hover:text-[#FD640F] transition-colors cursor-pointer group"
        >
          <ArrowUp className="h-4 w-4 transition-transform group-hover:-translate-y-0.5" />
          <span>{backToTopText}</span>
        </button>

        {/* Document Version metadata */}
        <div className="flex items-center gap-2 font-mono text-xs sm:text-sm text-neutral-500">
          <span className="inline-block h-2 w-2 rounded-full bg-[#FD640F]" />
          <span>
            {documentVersionLabel}: {metadata.documentVersion}
          </span>
        </div>
      </div>

      {/* Legal Copy Disclaimer Notice */}
      <p className="mt-8 text-center font-plus-jakarta-sans text-xs leading-relaxed text-neutral-400 italic">
        {legalDisclaimer}
      </p>
    </div>
  );
}
