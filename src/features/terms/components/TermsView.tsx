"use client";

import { Calendar, FileText, Globe } from "lucide-react";
import { useTranslations } from "next-intl";

import { CatalogHero, Container, Section } from "@/components/common";
import { cn } from "@/lib/utils/cn";

import { TermsMetadataDto, TermsSectionDto } from "../types";
import { TermsContent } from "./TermsContent";

export interface TermsViewProps {
  sections: TermsSectionDto[];
  metadata: TermsMetadataDto;
  className?: string;
}

export function TermsView({ sections, metadata, className }: TermsViewProps) {
  const t = useTranslations("termsPage");

  return (
    <div className={cn("flex flex-col min-h-screen bg-[#FAF8F5]", className)}>
      {/* Dark Ambient Hero Section (reusing CatalogHero) */}
      <CatalogHero
        showSearch={false}
        eyebrow={
          <span className="inline-flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-[#FD640F]" />
            <span>{t("badge")}</span>
          </span>
        }
        title={t("title")}
        subtitle={t("subtitle")}
      >
        {/* Legal Metadata Strip (Last Updated, Applies, Governing Code) */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-400">
          <div className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#FD640F]" />
            <span>
              {t("lastUpdatedLabel")}:{" "}
              <strong className="font-semibold text-neutral-200">
                {metadata.lastUpdated}
              </strong>
            </span>
          </div>

          <span className="hidden sm:inline text-neutral-600">•</span>

          <div className="inline-flex items-center gap-2">
            <Globe className="h-4 w-4 text-[#FD640F]" />
            <span>
              {t("appliesLabel")}:{" "}
              <strong className="font-semibold text-neutral-200">
                {metadata.applies}
              </strong>
            </span>
          </div>

          <span className="hidden sm:inline text-neutral-600">•</span>

          <div className="inline-flex items-center gap-2">
            <FileText className="h-4 w-4 text-[#FD640F]" />
            <span>
              {t("governingCodeLabel")}:{" "}
              <strong className="font-semibold text-neutral-200">
                {metadata.governingCode}
              </strong>
            </span>
          </div>
        </div>
      </CatalogHero>

      {/* Main Legal Content Section */}
      <Section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-20">
        <Container>
          <TermsContent
            sections={sections}
            metadata={metadata}
            bindingNoticeBadge={t("bindingNoticeBadge")}
            bindingNoticeText={t("bindingNoticeText")}
            backToTopText={t("backToTop")}
            documentVersionLabel={t("documentVersionLabel")}
            legalDisclaimer={t("legalDisclaimer")}
          />
        </Container>
      </Section>
    </div>
  );
}

