"use client";

import { useTranslations } from "next-intl";

import { Container, Section } from "@/components/common";
import { cn } from "@/lib/utils/cn";

import type { ProductDto } from "../types";

export interface BookInfoSectionProps {
  book: ProductDto;
  locale: string;
  className?: string;
  /** `store` = public storefront look (default). `admin` = dashboard look (transparent bg, "About This Book" heading). */
  variant?: "store" | "admin";
}

const DEFAULT_PARAGRAPHS = {
  en: [
    "Discover the power of modern React development with this practical and easy-to-understand guide. Modern React, Clearly Explained helps developers understand the core concepts of React and learn how to build dynamic, interactive, and reusable user interfaces.",
    "From understanding components, JSX, and props to working with state, hooks, and modern React patterns, this book breaks down complex concepts into simple explanations and practical examples.",
    "Whether you're starting your React journey or looking to strengthen your existing development skills, this book provides a structured learning experience to help you write cleaner, more maintainable, and efficient React applications.",
  ],
  bn: [
    "এই ব্যবহারিক ও সহজবোধ্য গাইডের মাধ্যমে আধুনিক রিঅ্যাক্ট ডেভেলপমেন্টের শক্তি আবিষ্কার করুন। মডার্ন রিঅ্যাক্ট, ক্লিয়ারলি এক্সপ্লেইনড ডেভেলপারদের রিঅ্যাক্টের মূল ধারণাগুলো বুঝতে এবং ডায়নামিক, ইন্টারেক্টিভ ও রিইউজেবল ইউজার ইন্টারফেস তৈরি করতে সাহায্য করে।",
    "কম্পোনেন্ট, জেএসএক্স ও প্রপ্স বোঝা থেকে শুরু করে স্টেট, হুকস এবং আধুনিক রিঅ্যাক্ট প্যাটার্ন নিয়ে কাজ করা পর্যন্ত — এই বইটি জটিল বিষয়গুলোকে সহজ ব্যাখ্যা এবং বাস্তব উদাহরণের মাধ্যমে তুলে ধরেছে।",
    "আপনি রিঅ্যাক্টের যাত্রা শুরু করছেন কিংবা বিদ্যমান ডেভেলপমেন্ট দক্ষতাকে আরও মজবুত করতে চান, এই বইটি আপনাকে পরিচ্ছন্ন, মেইনটেইনেবল এবং দক্ষ রিঅ্যাক্ট অ্যাপ্লিকেশন লিখতে সহায়তা করবে।",
  ],
};

const DEFAULT_WHAT_YOULL_LEARN = {
  en: [
    "Understand React fundamentals and component architecture.",
    "Work with JSX, props, and state.",
    "Master essential React Hooks.",
    "Manage events and user interactions.",
    "Build reusable UI components.",
    "Handle forms and dynamic data.",
    "Understand modern React development patterns.",
    "Improve code organization and application structure.",
  ],
  bn: [
    "রিঅ্যাক্ট ফান্ডামেন্টালস এবং কম্পোনেন্ট আর্কিটেকচার বোঝা।",
    "জেএসএক্স, প্রপ্স এবং স্টেট নিয়ে কাজ করা।",
    "প্রয়োজনীয় রিঅ্যাক্ট হুকস-এ দক্ষতা অর্জন।",
    "ইভেন্টস এবং ইউজার ইন্টার‍্যাকশন পরিচালনা করা।",
    "রিইউজেবল ইউআই কম্পোনেন্ট তৈরি করা।",
    "ফর্ম ও ডাইনামিক ডেটা হ্যান্ডেল করা।",
    "আধুনিক রিঅ্যাক্ট ডেভেলপমেন্ট প্যাটার্ন আয়ত্ত করা।",
    "কোড অর্গানাইজেশন ও অ্যাপ্লিকেশন স্ট্রাকচার উন্নত করা।",
  ],
};

/**
 * Book Information & At A Glance Specification Section translated directly from Figma:
 * - 2-Column Split Layout:
 *   - Left: "Book information" detailed paragraphs + "What You'll Learn" bullet list
 *   - Right: "AT A GLANCE" eyebrow + "Book information" specification key-value table
 */
export function BookInfoSection({
  book,
  locale,
  className,
  variant = "store",
}: BookInfoSectionProps) {
  const t = useTranslations("bookDetails");
  const tSpecs = useTranslations("bookDetails.specs");
  const isAdmin = variant === "admin";

  const title = book.title[locale] ?? book.title["en"] ?? "";

  const paragraphs =
    book.fullDescription?.[locale] ??
    book.fullDescription?.["en"] ??
    DEFAULT_PARAGRAPHS[locale === "bn" ? "bn" : "en"];

  const learnPoints =
    book.whatYoullLearn?.[locale] ??
    book.whatYoullLearn?.["en"] ??
    DEFAULT_WHAT_YOULL_LEARN[locale === "bn" ? "bn" : "en"];

  const specs = [
    { label: tSpecs("title"), value: book.specifications?.title ?? title },
    { label: tSpecs("author"), value: book.specifications?.author ?? book.author },
    { label: tSpecs("category"), value: book.specifications?.category ?? book.category },
    { label: tSpecs("language"), value: book.specifications?.language ?? (locale === "bn" ? "ইংরেজি" : "English") },
    { label: tSpecs("fileFormat"), value: book.specifications?.fileFormat ?? "PDF / EPUB" },
    { label: tSpecs("length"), value: book.specifications?.length ?? `${book.pages ?? 320} pages` },
    { label: tSpecs("published"), value: book.specifications?.published ?? "January 2026" },
    { label: tSpecs("publisher"), value: book.specifications?.publisher ?? "Devcraft Books" },
  ];

  return (
    <Section
      as="section"
      className={cn(
        isAdmin
          ? "bg-transparent py-8 sm:py-10"
          : "bg-[#FAF8F5] py-12 sm:py-16 border-t border-neutral-200/60",
        className,
      )}
    >
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Book Description & What You'll Learn */}
          <div className="lg:col-span-7 flex flex-col font-plus-jakarta-sans">
            {/* Heading */}
            <h2 className="font-manrope text-2xl sm:text-[28px] font-bold text-neutral-900 leading-tight">
              {isAdmin ? t("aboutHeading") : t("infoHeading")}
            </h2>

            {/* Paragraphs */}
            <div className="mt-4 space-y-3.5 text-sm sm:text-[15px] leading-relaxed text-neutral-600 font-normal">
              {paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>

            {/* What You'll Learn */}
            <div className="mt-8 sm:mt-10">
              <h3 className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900 leading-tight">
                {t("whatYoullLearnHeading")}
              </h3>

              <ul className="mt-4 space-y-2.5">
                {learnPoints.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm font-medium text-neutral-700 leading-relaxed"
                  >
                    <span className="size-1.5 rounded-full bg-neutral-900 mt-2 shrink-0" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right Column: "AT A GLANCE" Specification Table */}
          <div className="lg:col-span-5 flex flex-col font-plus-jakarta-sans lg:pl-4">
            <p className="font-plus-jakarta-sans text-[11px] font-semibold text-[#FD640F] uppercase tracking-[2px]">
              {t("atAGlanceEyebrow")}
            </p>
            <h2 className="mt-1 font-manrope text-2xl sm:text-[28px] font-bold text-neutral-900 leading-tight">
              {t("atAGlanceHeading")}
            </h2>

            {/* Spec Table */}
            <div className="mt-5 border-t border-neutral-200/80">
              {specs.map((row, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between py-3.5 border-b border-neutral-200/80 text-xs sm:text-sm gap-4"
                >
                  <span className="text-neutral-500 font-normal shrink-0">
                    {row.label}
                  </span>
                  <span className="text-neutral-900 font-semibold text-right truncate">
                    {row.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

