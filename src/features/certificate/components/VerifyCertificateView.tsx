"use client";

import { Loader2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { CatalogHero } from "@/components/common/CatalogHero";
import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { getCertificateService } from "@/lib/container";

import { CertificateVerificationResultDto } from "../types";
import { CertificateHowItWorks } from "./CertificateHowItWorks";
import { CertificateResultCard } from "./CertificateResultCard";

export interface VerifyCertificateViewProps {
  initialQuery?: string;
  initialResult?: CertificateVerificationResultDto;
}

export function VerifyCertificateView({
  initialQuery = "",
  initialResult,
}: VerifyCertificateViewProps) {
  const locale = useLocale();
  const t = useTranslations("verifyCertificatePage");

  const [query, setQuery] = useState(initialQuery);
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<CertificateVerificationResultDto | null>(
    initialResult || null,
  );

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
      {/* Dark Ambient Hero Section with Search */}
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
      />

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
