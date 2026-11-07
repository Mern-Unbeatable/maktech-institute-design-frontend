"use client";

import { Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { CatalogHero } from "@/components/common/CatalogHero";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { getCertificateService } from "@/lib/container";

import {
  CertificateVerificationResultDto,
  SampleCertificateDto,
} from "../types";
import { CertificateHowItWorks } from "./CertificateHowItWorks";
import { CertificateResultCard } from "./CertificateResultCard";

export interface VerifyCertificateViewProps {
  initialQuery?: string;
  initialResult?: CertificateVerificationResultDto;
  sampleCertificates?: SampleCertificateDto[];
}

const DEFAULT_SAMPLES: SampleCertificateDto[] = [
  { id: "MT-2024-FS8902", course: "Full-Stack Web Development" },
  { id: "MT-2024-AI5410", course: "AI & Machine Learning" },
  { id: "MT-2024-CY7719", course: "Cyber Security & Ethical Hacking" },
];

export function VerifyCertificateView({
  initialQuery = "",
  initialResult,
  sampleCertificates = DEFAULT_SAMPLES,
}: VerifyCertificateViewProps) {
  const locale = useLocale();
  const t = useTranslations("verifyCertificatePage");

  const [query, setQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<CertificateVerificationResultDto | null>(
    initialResult || null,
  );

  const samples =
    sampleCertificates && sampleCertificates.length > 0
      ? sampleCertificates
      : DEFAULT_SAMPLES;

  const performSearch = async (targetId: string) => {
    const trimmed = targetId.trim();
    if (!trimmed) return;

    setQuery(trimmed);
    setIsSearching(true);

    try {
      const service = getCertificateService();
      const res = await service.verifyCertificate(trimmed, locale);
      setResult(res);

      if (typeof window !== "undefined") {
        const url = new URL(window.location.href);
        url.searchParams.set("q", trimmed.toUpperCase());
        window.history.replaceState({}, "", url.toString());
      }
    } catch {
      setResult({
        found: false,
        searchedId: trimmed.toUpperCase(),
      });
    } finally {
      setIsSearching(false);
    }
  };

  const handleClearSearch = () => {
    setResult(null);
    setQuery("");

    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      url.searchParams.delete("q");
      window.history.replaceState({}, "", url.toString());
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5]">
      {/* Dark Ambient Hero Section */}
      <CatalogHero
        eyebrow={
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FD640F]/15 border border-[#FD640F]/30 text-[#FD640F] text-xs font-bold tracking-wider uppercase">
            <span className="size-1.5 rounded-full bg-[#FD640F] animate-pulse" />
            {t("hero.badge")}
          </span>
        }
        titlePart1={t("hero.titlePart1")}
        titlePart2={t("hero.titlePart2")}
        subtitle={t("hero.subtitle")}
        showSearch
        initialQuery={query}
        searchPlaceholder={t("hero.searchPlaceholder")}
        searchButtonText={t("hero.searchButton")}
        onSearch={performSearch}
      >
        {/* Sample Certificates Tag List */}
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs sm:text-sm font-plus-jakarta-sans text-neutral-400">
          <span className="font-medium text-neutral-300">
            {t("hero.sampleSearches")}
          </span>
          {samples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              onClick={() => performSearch(sample.id)}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 hover:border-[#FD640F]/50 text-neutral-200 hover:text-white transition-all duration-200 cursor-pointer text-xs font-mono font-medium shadow-sm hover:shadow-[0_0_12px_rgba(253,100,15,0.2)]"
            >
              <span className="size-1.5 rounded-full bg-[#FD640F]" />
              <span>{sample.id}</span>
            </button>
          ))}
        </div>
      </CatalogHero>

      {/* Main Dynamic Verification Content */}
      {isSearching ? (
        <Section className="bg-[#FAF8F5] py-20">
          <Container>
            <div className="mx-auto max-w-xl rounded-2xl bg-white p-12 text-center border border-neutral-200 shadow-sm flex flex-col items-center justify-center">
              <div className="size-14 rounded-full bg-[#FD640F]/10 text-[#FD640F] flex items-center justify-center mb-4">
                <Loader2 className="size-7 animate-spin" />
              </div>
              <h3 className="font-manrope text-lg font-bold text-[#121212] mb-1">
                {t("results.verifying")}
              </h3>
              <p className="font-mono text-sm text-[#FD640F] font-semibold">
                {query.toUpperCase()}
              </p>
            </div>
          </Container>
        </Section>
      ) : result ? (
        <>
          <Section className="bg-[#FAF8F5] pt-8 sm:pt-12 pb-8">
            <Container>
              <CertificateResultCard
                searchedId={result.searchedId}
                found={result.found}
                certificate={result.certificate}
                onClearSearch={handleClearSearch}
              />
            </Container>
          </Section>

          {/* Workflow reference below results */}
          <CertificateHowItWorks className="pt-4 border-t border-neutral-200/60" />
        </>
      ) : (
        <CertificateHowItWorks />
      )}
    </div>
  );
}
