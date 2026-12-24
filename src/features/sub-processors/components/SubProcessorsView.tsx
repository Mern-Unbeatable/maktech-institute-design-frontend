"use client";

import { Calendar, Clock, Shield, ShieldCheck } from "lucide-react";
import { useTranslations } from "next-intl";

import { CatalogHero, Container, Section } from "@/components/common";
import { cn } from "@/lib/utils/cn";

import {
  SubProcessorItemDto,
  SubProcessorSectionDto,
  SubProcessorsMetadataDto,
} from "../types";
import { SubProcessorsContent } from "./SubProcessorsContent";

export interface SubProcessorsViewProps {
  sections: SubProcessorSectionDto[];
  tableItems: SubProcessorItemDto[];
  metadata: SubProcessorsMetadataDto;
  className?: string;
}

export function SubProcessorsView({
  sections,
  tableItems,
  metadata,
  className,
}: SubProcessorsViewProps) {
  const t = useTranslations("subProcessorsPage");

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
        {/* Registry Metadata Strip (Last Updated, Policy Code, Read Time, Compliance Tier) */}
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
            <Shield className="h-4 w-4 text-[#FD640F]" />
            <span>
              {t("policyCodeLabel")}:{" "}
              <strong className="font-semibold text-neutral-300">
                {metadata.policyCode}
              </strong>
            </span>
          </div>

          <span className="hidden sm:inline text-neutral-600">•</span>

          <div className="inline-flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#FD640F]" />
            <span className="text-neutral-300">{metadata.readTime}</span>
          </div>

          <span className="hidden sm:inline text-neutral-600">•</span>

          <div className="inline-flex items-center gap-2">
            <ShieldCheck className="h-4 w-4 text-[#FD640F]" />
            <span>
              {t("complianceTierLabel")}:{" "}
              <strong className="font-semibold text-neutral-300">
                {metadata.complianceTier}
              </strong>
            </span>
          </div>
        </div>
      </CatalogHero>

      {/* Main Sub-processors Content Section */}
      <Section className="bg-[#FAF8F5] py-12 sm:py-16 lg:py-20">
        <Container>
          <SubProcessorsContent
            sections={sections}
            tableItems={tableItems}
            colProviderName={t("table.colProviderName")}
            colServiceProvided={t("table.colServiceProvided")}
            colPurpose={t("table.colPurpose")}
            colWebsite={t("table.colWebsite")}
            linkText={t("table.officialWebsite")}
            directDesksLabel={t("contact.directDesksLabel")}
            physicalOfficeLabel={t("contact.physicalOfficeLabel")}
            contactCardTitle={t("contact.cardTitle")}
            contactCardSubtitle={t("contact.cardSubtitle")}
            legalNoteLabel={t("legalNoteLabel")}
            legalNoteText={t("legalNoteText")}
          />
        </Container>
      </Section>
    </div>
  );
}
