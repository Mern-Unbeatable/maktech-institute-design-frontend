"use client";

import { useTranslations } from "next-intl";

import { Container, Section } from "@/components/common";
import { cn } from "@/lib/utils/cn";

import type { BookFeatureItem, ProductDto } from "../types";

export interface BookWhySectionProps {
  book: ProductDto;
  locale: string;
  className?: string;
}

const DEFAULT_WHY_ITEMS: BookFeatureItem[] = [
  {
    number: "01",
    title: {
      en: "Learn what matters",
      bn: "গুরুত্বপূর্ণ বিষয়গুলো শিখুন",
    },
    description: {
      en: "Think in reusable components",
      bn: "রিইউজেবল কম্পোনেন্ট চিন্তাভাবনা গড়ে তুলুন",
    },
  },
  {
    number: "02",
    title: {
      en: "Build practical skills",
      bn: "বাস্তবসম্মত দক্ষতা অর্জন করুন",
    },
    description: {
      en: "Manage complex application state",
      bn: "জটিল অ্যাপ্লিকেশনের স্টেট ম্যানেজ করুন",
    },
  },
  {
    number: "03",
    title: {
      en: "Apply it immediately",
      bn: "তাত্ক্ষণিক প্রয়োগ করুন",
    },
    description: {
      en: "Ship fast, accessible interfaces",
      bn: "দ্রুত ও এক্সেসিবল ইউজার ইন্টারফেস তৈরি করুন",
    },
  },
  {
    number: "04",
    title: {
      en: "Made for ambitious learners",
      bn: "উচ্চাকাঙ্ক্ষী শিক্ষার্থীদের জন্য তৈরি",
    },
    description: {
      en: "Ideal for students, professionals, founders, and curious self-learners.",
      bn: "শিক্ষার্থী, প্রফেশনাল ও আগ্রহীদের জন্য সেরা গাইড।",
    },
  },
];

/**
 * "Why this book?" features section translated directly from Figma specification:
 * - Centered header: "INSIDE THE BOOK", "Why this book?", and subtitle
 * - 4-card horizontal responsive grid
 * - Each card has a peach numbered badge (01, 02, 03, 04), bold title, and description
 */
export function BookWhySection({
  book,
  locale,
  className,
}: BookWhySectionProps) {
  const t = useTranslations("bookDetails");

  const items =
    book.whyThisBook && book.whyThisBook.length > 0
      ? book.whyThisBook
      : DEFAULT_WHY_ITEMS;

  return (
    <Section as="section" className={cn("bg-[#FAF8F5] py-12 sm:py-16 border-t border-neutral-200/60", className)}>
      <Container>
        {/* Centered Section Header */}
        <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
          <p className="font-plus-jakarta-sans text-[11px] font-semibold text-[#FD640F] uppercase tracking-[2px]">
            {t("whyEyebrow")}
          </p>
          <h2 className="mt-2 font-manrope text-2xl sm:text-3xl lg:text-[36px] font-bold text-neutral-900 leading-tight">
            {t("whyTitle")}
          </h2>
          <p className="mt-2.5 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 max-w-lg">
            {t("whySubtitle")}
          </p>
        </div>

        {/* 4 Feature Cards Grid */}
        <div className="mt-10 sm:mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {items.map((item) => {
            const itemTitle = item.title[locale] ?? item.title["en"] ?? "";
            const itemDesc = item.description[locale] ?? item.description["en"] ?? "";

            return (
              <div
                key={item.number}
                className="flex flex-col rounded-[16px] border border-neutral-200/80 bg-white p-6 sm:p-7 shadow-xs hover:border-[#FD640F]/40 hover:shadow-sm transition-all font-plus-jakarta-sans"
              >
                {/* Number Badge */}
                <div>
                  <span className="inline-flex items-center justify-center rounded-[6px] bg-orange-50 px-2.5 py-1 text-xs font-bold text-[#FD640F]">
                    {item.number}
                  </span>
                </div>

                {/* Card Title */}
                <h3 className="mt-4 font-plus-jakarta-sans text-[15px] sm:text-base font-bold text-neutral-900 leading-snug">
                  {itemTitle}
                </h3>

                {/* Card Description */}
                <p className="mt-2 text-xs sm:text-sm text-neutral-500 leading-relaxed font-normal">
                  {itemDesc}
                </p>
              </div>
            );
          })}
        </div>
      </Container>
    </Section>
  );
}

