"use client";

import { Building2, ShieldCheck } from "lucide-react";
import React from "react";

import { cn } from "@/lib/utils/cn";

import { PrivacyMetadataDto, PrivacySectionDto } from "../types";

export interface PrivacyContentProps {
  sections: PrivacySectionDto[];
  metadata: PrivacyMetadataDto;
  documentVersionLabel: string;
  refLabel: string;
  legalNoteLabel: string;
  legalNoteText: string;
  className?: string;
}

export function PrivacyContent({
  sections,
  metadata,
  documentVersionLabel,
  refLabel,
  legalNoteLabel,
  legalNoteText,
  className,
}: PrivacyContentProps) {
  /**
   * Helper to format string content, converting email addresses into clickable orange links.
   */
  const renderFormattedEmails = (text: string) => {
    const emailRegex = /([a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})/g;
    const parts = text.split(emailRegex);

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
    <div className={cn("w-full", className)}>
      {/* Numbered Privacy Sections List */}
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

            {/* Introductory Description if bullet points follow */}
            {section.description && (
              <p className="mt-3.5 font-plus-jakarta-sans text-[15px] sm:text-base leading-relaxed text-neutral-700 font-normal">
                {section.description}
              </p>
            )}

            {/* Paragraphs stay above lists unless the section is list-first */}
            {section.paragraphs &&
            section.paragraphs.length > 0 &&
            !(section.bulletPoints && section.bulletPoints.length > 0) &&
            !(section.contactItems && section.contactItems.length > 0) ? (
              <div className="mt-3.5 space-y-3 font-plus-jakarta-sans text-[15px] sm:text-base leading-[26px] sm:leading-[28px] text-neutral-600 font-normal">
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>{renderFormattedEmails(para)}</p>
                ))}
              </div>
            ) : null}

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
                      {item.label && (
                        <strong className="font-semibold text-neutral-900">
                          {item.label}
                        </strong>
                      )}
                      {renderFormattedEmails(item.text)}
                    </span>
                  </li>
                ))}
              </ul>
            )}

            {section.paragraphs &&
            section.paragraphs.length > 0 &&
            section.bulletPoints &&
            section.bulletPoints.length > 0 ? (
              <div className="mt-3.5 space-y-3 font-plus-jakarta-sans text-[15px] sm:text-base leading-[26px] sm:leading-[28px] text-neutral-600 font-normal">
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>{renderFormattedEmails(para)}</p>
                ))}
              </div>
            ) : null}

            {/* Callout Box (Section 08 - Data Protection Officer) */}
            {section.callout && (
              <div className="mt-4 rounded-[12px] border border-neutral-200/80 bg-white/80 p-4 sm:p-5 shadow-sm text-sm sm:text-[15px] leading-relaxed text-neutral-700 font-normal">
                {renderFormattedEmails(section.callout.text)}
              </div>
            )}

            {/* Contact Items Card (Section 12 - Contact Details) */}
            {section.contactItems && section.contactItems.length > 0 && (
              <div className="mt-4 rounded-[16px] border border-neutral-200/90 bg-white p-5 sm:p-6 shadow-sm space-y-3">
                {section.contactItems.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-sm sm:text-[15px] leading-relaxed text-neutral-700">
                    {item.iconType === "shield" ? (
                      <ShieldCheck className="mt-0.5 size-4 text-[#FD640F] shrink-0" />
                    ) : (
                      <Building2 className="mt-0.5 size-4 text-[#FD640F] shrink-0" />
                    )}
                    <div>
                      <strong className="font-semibold text-neutral-900 mr-1.5">
                        {item.label}
                      </strong>
                      <span>{renderFormattedEmails(item.text)}</span>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {section.paragraphs &&
            section.paragraphs.length > 0 &&
            section.contactItems &&
            section.contactItems.length > 0 ? (
              <div className="mt-3.5 space-y-3 font-plus-jakarta-sans text-[15px] sm:text-base leading-[26px] sm:leading-[28px] text-neutral-600 font-normal">
                {section.paragraphs.map((para, idx) => (
                  <p key={idx}>{renderFormattedEmails(para)}</p>
                ))}
              </div>
            ) : null}
          </article>
        ))}
      </div>

      {/* Bottom Document Version & Ref Bar */}
      <div className="mt-6 border-t border-neutral-200/80 pt-6 sm:pt-8 flex items-center justify-end font-mono text-xs text-neutral-500">
        <div className="flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-[#FD640F]" />
          <span>
            {documentVersionLabel}: {metadata.documentVersion} • {refLabel}: {metadata.refCode}
          </span>
        </div>
      </div>

      {/* Bottom Legal Note Box */}
      <div className="mt-6 rounded-[12px] border border-neutral-200/80 bg-white/70 p-4 sm:p-5 text-xs text-neutral-500 leading-relaxed font-plus-jakarta-sans">
        <strong className="font-semibold text-neutral-700 mr-1">
          {legalNoteLabel}:
        </strong>
        {legalNoteText}
      </div>
    </div>
  );
}

