"use client";

import { Calendar, Clock, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { CatalogHero, Container, Section } from "@/components/common";
import { cn } from "@/lib/utils/cn";

import { PrivacyMetadataDto, PrivacySectionDto } from "../types";
import { PrivacyContent } from "./PrivacyContent";

export interface PrivacyViewProps {
  sections: PrivacySectionDto[];
  metadata: PrivacyMetadataDto;
  className?: string;
}

export function PrivacyView({ sections, metadata, className }: PrivacyViewProps) {
  const t = useTranslations("privacyPage");

  const heroEyebrowPill = (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-orange-500/30 text-[11px] sm:text-xs font-semibold tracking-wider text-neutral-200 uppercase">
      <span className="size-1.5 rounded-full bg-[#FD640F]" aria-hidden="true" />
      <span>{t("badge")}</span>
    </span>
  );

  return (
    <div className={cn("flex flex-col min-h-screen bg-[#FAF8F5]", className)}>
      {/* Dark Ambient Hero Section (reusing CatalogHero) */}
      <CatalogHero
        showSearch={false}
        eyebrow={heroEyebrowPill}
        title={t("title")}
        subtitle={t("subtitle")}
      >
        {/* Legal Metadata Strip (Last Updated, Read Time, Policy Code) */}
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-400">
          <div className="inline-flex items-center gap-2">
            <Calendar className="h-4 w-4 text-[#FD640F]" />
            <span>
              {t("lastUpdatedLabel")}:{" "}
              <strong className="font-semibold text-[#FD640F]">
                {metadata.lastUpdated}
              </strong>
            </span>
          </div>

          <span className="hidden sm:inline text-neutral-600">•</span>

          <div className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#FD640F]" />
            <span className="text-neutral-300">
              {metadata.readTime}
            </span>
          </div>

          <span className="hidden sm:inline text-neutral-600">•</span>

          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#FD640F]" />
            <span>
              {t("policyCodeLabel")}:{" "}
              <strong className="font-semibold text-neutral-300">
                {metadata.policyCode}
              </strong>
            </span>
          </div>
        </div>
      </CatalogHero>

      {/* Main Privacy Content Section */}
      <Section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-20">
        <Container>
          <PrivacyContent
            sections={sections}
            metadata={metadata}
            documentVersionLabel={t("documentVersionLabel")}
            refLabel={t("refLabel")}
            legalNoteLabel={t("legalNoteLabel")}
            legalNoteText={t("legalNoteText")}
          />
        </Container>
      </Section>
    </div>
  );
}

