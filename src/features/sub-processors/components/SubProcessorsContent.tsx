"use client";

import { HelpCircle, ShieldCheck } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils/cn";

import {
  SubProcessorItemDto,
  SubProcessorSectionDto,
} from "../types";
import { SubProcessorsTable } from "./SubProcessorsTable";

export interface SubProcessorsContentProps {
  sections: SubProcessorSectionDto[];
  tableItems: SubProcessorItemDto[];
  colProviderName: string;
  colServiceProvided: string;
  colPurpose: string;
  colWebsite: string;
  linkText: string;
  directDesksLabel: string;
  physicalOfficeLabel: string;
  contactCardTitle: string;
  contactCardSubtitle: string;
  legalNoteLabel: string;
  legalNoteText: string;
  className?: string;
}

export function SubProcessorsContent({
  sections,
  tableItems,
  colProviderName,
  colServiceProvided,
  colPurpose,
  colWebsite,
  linkText,
  directDesksLabel,
  physicalOfficeLabel,
  contactCardTitle,
  contactCardSubtitle,
  legalNoteLabel,
  legalNoteText,
  className,
}: SubProcessorsContentProps) {
  return (
    <div className={cn("w-full", className)}>
      {/* 8 Sections List */}
      <div className="divide-y divide-neutral-200/80">
        {sections.map((section) => (
          <article
            key={section.id}
            id={section.id}
            className="py-8 sm:py-10 first:pt-0"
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

            {/* Introductory Description if any */}
            {section.description && (
              <p className="mt-3.5 font-plus-jakarta-sans text-[15px] sm:text-base leading-relaxed text-neutral-700 font-normal">
                {section.description}
              </p>
            )}

            {/* Paragraphs */}
            {section.paragraphs && section.paragraphs.length > 0 && (
              <div className="mt-3.5 space-y-3 font-plus-jakarta-sans text-[15px] sm:text-base leading-[26px] sm:leading-[28px] text-neutral-600 font-normal">
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>{para}</p>
                ))}
              </div>
            )}

            {/* Bullet Points */}
            {section.bulletPoints && section.bulletPoints.length > 0 && (
              <ul className="mt-3.5 space-y-2.5 font-plus-jakarta-sans text-[15px] sm:text-base leading-relaxed text-neutral-600">
                {section.bulletPoints.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span
                      className="mt-2.5 size-1.5 shrink-0 rounded-full bg-[#FD640F]"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="font-semibold text-neutral-900">
                        {item.label}
                      </strong>
                      {item.text}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {/* Section 03 Table */}
            {section.isTableSection && (
              <SubProcessorsTable
                items={tableItems}
                colProviderName={colProviderName}
                colServiceProvided={colServiceProvided}
                colPurpose={colPurpose}
                colWebsite={colWebsite}
                linkText={linkText}
              />
            )}

            {/* Section 04 Data Minimization Principle Card */}
            {section.minimizationCard && (
              <div className="mt-4 rounded-[16px] border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-sm">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="size-5 text-[#FD640F] shrink-0" />
                  <h3 className="font-manrope text-base sm:text-[17px] font-bold text-neutral-900">
                    {section.minimizationCard.title}
                  </h3>
                </div>
                <p className="mt-2 font-plus-jakarta-sans text-sm sm:text-[15px] leading-relaxed text-neutral-600">
                  {section.minimizationCard.text}
                </p>
              </div>
            )}

            {/* Callout Note box (Sections 02, 03) */}
            {section.calloutNote && (
              <div className="mt-4 rounded-[12px] border border-neutral-200/80 bg-white/70 p-4 sm:p-5 text-xs sm:text-sm text-neutral-500 leading-relaxed font-plus-jakarta-sans">
                {section.calloutNote}
              </div>
            )}

            {/* Section 08 Questions Contact Card */}
            {section.id === "questions-about-subprocessors" && (
              <div className="mt-5 rounded-[16px] border border-neutral-200/90 bg-white p-6 sm:p-7 shadow-sm">
                <div className="flex items-start gap-3">
                  <div className="flex size-10 items-center justify-center rounded-full bg-orange-50 border border-orange-100 text-[#FD640F] shrink-0">
                    <HelpCircle className="size-5" />
                  </div>
                  <div>
                    <h3 className="font-manrope text-base sm:text-[17px] font-bold text-neutral-900">
                      {contactCardTitle}
                    </h3>
                    <p className="mt-0.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500">
                      {contactCardSubtitle}
                    </p>
                  </div>
                </div>

                <div className="my-5 border-t border-neutral-100" />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 font-plus-jakarta-sans">
                  {/* Direct Privacy Desks */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FD640F]">
                      {directDesksLabel}
                    </span>
                    <div className="mt-2 space-y-1 text-sm font-medium">
                      <p>
                        <a
                          href="mailto:privacy@maktechinstitute.com"
                          className="text-[#FD640F] hover:underline"
                        >
                          privacy@maktechinstitute.com
                        </a>
                      </p>
                      <p>
                        <a
                          href="mailto:legal@maktechinstitute.com"
                          className="text-[#FD640F] hover:underline"
                        >
                          legal@maktechinstitute.com
                        </a>
                      </p>
                    </div>
                  </div>

                  {/* Physical Compliance Office */}
                  <div>
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#FD640F]">
                      {physicalOfficeLabel}
                    </span>
                    <div className="mt-2 space-y-1 text-sm text-neutral-700 font-normal">
                      <p className="font-medium text-neutral-900">
                        MakTech Institute Corporate Compliance
                      </p>
                      <p>Banani, Dhaka, Bangladesh.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </article>
        ))}
      </div>

      {/* Bottom Legal Note Box (Notice: NO inline Back to Top button as requested) */}
      <div className="mt-8 pt-6 border-t border-neutral-200/80 flex items-center justify-end">
        <p className="max-w-2xl text-right text-xs text-neutral-500 leading-relaxed font-plus-jakarta-sans">
          <strong className="font-semibold text-neutral-700 mr-1">
            {legalNoteLabel}:
          </strong>
          {legalNoteText}
        </p>
      </div>
    </div>
  );
}
