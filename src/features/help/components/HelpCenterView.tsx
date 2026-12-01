"use client";

import { useTranslations } from "next-intl";
import { useState } from "react";

import {
  CatalogHero,
  ContactDirectCard,
  ContactForm,
  Container,
  Section,
} from "@/components/common";

import { FaqCategoryDto, FaqItemDto } from "../types";
import { FaqSection } from "./FaqSection";

export interface HelpCenterViewProps {
  categories: FaqCategoryDto[];
  faqs: FaqItemDto[];
  initialQuery?: string;
  className?: string;
}

export function HelpCenterView({
  categories,
  faqs,
  initialQuery = "",
}: HelpCenterViewProps) {
  const t = useTranslations("helpPage");

  const [searchQuery, setSearchQuery] = useState(initialQuery);

  const popularTags = [
    { label: t("hero.popularTag1"), query: "enrollment" },
    { label: t("hero.popularTag2"), query: "certificates" },
    { label: t("hero.popularTag3"), query: "refund policy" },
    { label: t("hero.popularTag4"), query: "live vs recorded" },
    { label: t("hero.popularTag5"), query: "free courses" },
  ];

  const handleTagClick = (tagQuery: string) => {
    setSearchQuery(tagQuery);
    // Smooth scroll to FAQ section
    const faqElement = document.getElementById("faq-section");
    if (faqElement) {
      faqElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleHeroSearch = (q: string) => {
    setSearchQuery(q);
    const faqElement = document.getElementById("faq-section");
    if (faqElement) {
      faqElement.scrollIntoView({ behavior: "smooth" });
    }
  };

  const heroEyebrowPill = (
    <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] border border-white/10 text-xs font-semibold text-neutral-300">
      <span className="size-2 rounded-full bg-[#FD640F]" aria-hidden="true" />
      <span>{t("hero.badge")}</span>
    </span>
  );

  return (
    <>
      {/* 1. Hero Section using common CatalogHero */}
      <CatalogHero
        eyebrow={heroEyebrowPill}
        titlePart1="How Can We"
        titlePart2="Help You?"
        subtitle={t("hero.subtitle")}
        showSearch={true}
        initialQuery={searchQuery}
        searchPlaceholder={t("hero.searchPlaceholder")}
        searchButtonText="Search"
        onSearch={handleHeroSearch}
      >
        {/* Popular Searches Row below search input card */}
        <div className="flex items-center justify-center gap-2 sm:gap-3 flex-wrap font-plus-jakarta-sans text-xs">
          <span className="text-neutral-400 font-medium">
            {t("hero.popularSearches")}
          </span>
          {popularTags.map((tag) => (
            <button
              key={tag.query}
              type="button"
              onClick={() => handleTagClick(tag.query)}
              className="px-3 py-1 rounded-full bg-white/[0.07] hover:bg-white/[0.14] border border-white/10 text-white font-medium transition-all cursor-pointer text-[11px] sm:text-xs"
            >
              {tag.label}
            </button>
          ))}
        </div>
      </CatalogHero>

      {/* 2. FAQ Section with Category Sidebar and Accordions */}
      <FaqSection
        categories={categories}
        faqs={faqs}
        searchQuery={searchQuery}
        onClearSearch={() => setSearchQuery("")}
      />

      {/* 3. "We're Here to Help" Section using common ContactDirectCard and ContactForm */}
      <Section as="section" className="bg-[#FAF8F5] py-14 sm:py-20 border-t border-neutral-200/60">
        <Container>
          {/* Section Header */}
          <div className="max-w-2xl mb-10 sm:mb-14">
            <p className="font-plus-jakarta-sans text-xs font-bold uppercase tracking-[2px] text-[#FD640F] mb-2">
              — {t("helpSection.eyebrow")}
            </p>
            <h2 className="font-manrope text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1B1C1A] tracking-tight leading-tight">
              {t("helpSection.title")}
            </h2>
            <p className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-600 mt-2.5 leading-relaxed">
              {t("helpSection.description")}
            </p>
          </div>

          {/* 2-Column Split: Direct Contact Card (Left 5) & Reusable Contact Form (Right 7) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            <div className="lg:col-span-5 flex">
              <ContactDirectCard className="w-full h-full" />
            </div>
            <div className="lg:col-span-7 flex">
              <ContactForm className="w-full h-full" />
            </div>
          </div>
        </Container>
      </Section>
    </>
  );
}

