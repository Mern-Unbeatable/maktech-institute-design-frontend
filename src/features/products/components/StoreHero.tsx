"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useTranslations } from "next-intl";
import { useRef, useState, useTransition } from "react";

import { Container, Section } from "@/components/common";
import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface StoreHeroProps {
  initialQuery?: string;
  className?: string;
}

/**
 * Store Hero Section translated directly from Figma specification:
 * - Background: Dark #121212 with overflow hidden
 * - 2 Radial warm ambient glows: rgba(249, 115, 22, 0.40) blur 150px
 * - Eyebrow: Plus Jakarta Sans 11px font-semibold uppercase tracking-[2.2px]
 * - Heading: Manrope 64px (Explore our [white] e-book collection. [#FD640F])
 * - Subtitle: Plus Jakarta Sans 15px #EBEBEB max-w-[660px]
 * - Search bar: 730px white card, shadow-[0px_18px_50px_rgba(0,0,0,0.25)], rounded-[14px]
 * - CTA Button: #FD640F, shadow-[0px_8px_22px_rgba(253,100,15,0.20)], rounded-[11px]
 * - Stats: "12+ Expert guides" & "Instant Digital access"
 */
export function StoreHero({ initialQuery = "", className }: StoreHeroProps) {
  const t = useTranslations("storePage");
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams(searchParams.toString());

    if (query.trim()) {
      params.set("q", query.trim());
    } else {
      params.delete("q");
    }

    // Reset pagination to first page
    params.delete("page");

    startTransition(() => {
      const queryString = params.toString();
      const targetUrl = queryString ? `${pathname}?${queryString}` : pathname;
      router.push(targetUrl, { scroll: false });
    });
  };

  const handleFormClick = (e: React.MouseEvent<HTMLFormElement>) => {
    // If the click is not directly on the submit button, focus the input field
    const target = e.target as HTMLElement;
    if (target.tagName !== "BUTTON" && !target.closest("button")) {
      inputRef.current?.focus();
    }
  };

  return (
    <Section
      as="section"
      className={cn(
        "relative bg-[#121212] py-14 sm:py-20 lg:py-24 overflow-hidden",
        className,
      )}
    >
      {/* Figma Ambient Warm Glow Left */}
      <div
        className="absolute -left-48 -top-36 size-[384px] rounded-full bg-orange-500/35 blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      {/* Figma Ambient Warm Glow Right */}
      <div
        className="absolute -right-48 top-16 size-[384px] rounded-full bg-orange-500/35 blur-[150px] pointer-events-none"
        aria-hidden="true"
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        <div className="flex flex-col items-center">
          <p className="font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-[2.2px] text-white leading-[16.5px]">
            {t("heroEyebrow")}
          </p>
        </div>

        {/* Heading */}
        <div className="mt-3.5 max-w-[820px]">
          <h1 className="font-manrope text-3xl sm:text-5xl lg:text-[63.8px] font-normal leading-tight lg:leading-[67.6px] tracking-tight text-white">
            {t("heroTitlePart1")}
            <span className="text-[#FD640F]">{t("heroTitlePart2")}</span>
          </h1>
        </div>

        {/* Subtitle */}
        <div className="mt-5 max-w-[660px]">
          <p className="font-plus-jakarta-sans text-sm sm:text-[15px] font-normal leading-[26.25px] text-[#EBEBEB]">
            {t("heroSubtitle")}
          </p>
        </div>

        {/* Search Bar: Single-row horizontal pill matching Figma on ALL screen sizes */}
        <div className="mt-7 sm:mt-8 w-full max-w-[730px]">
          <form
            onSubmit={handleSearchSubmit}
            onClick={handleFormClick}
            role="search"
            className="flex items-center w-full min-h-[50px] sm:min-h-[68px] rounded-[14px] bg-white p-1.5 sm:py-2 sm:pl-5 sm:pr-2 shadow-[0px_18px_50px_rgba(0,0,0,0.25)] gap-2 sm:gap-3 cursor-text"
          >
            {/* Search Icon */}
            <div className="flex items-center justify-center pl-2 sm:pl-0 shrink-0">
              <Search
                className="size-4 sm:size-5 text-[#777777]"
                aria-hidden="true"
              />
            </div>

            {/* Input Field: fills all available horizontal space, clicks focus effortlessly */}
            <div className="flex flex-1 min-w-0 items-center">
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t("searchPlaceholder")}
                className="w-full bg-transparent py-2 px-1 font-plus-jakarta-sans text-xs sm:text-[14px] text-neutral-900 placeholder:text-neutral-500/60 focus:outline-none truncate"
                aria-label={t("searchPlaceholder")}
              />
            </div>

            {/* Submit Button on the right */}
            <button
              type="submit"
              className="flex min-h-[40px] sm:min-h-[51px] items-center justify-center rounded-[10px] sm:rounded-[11px] bg-[#FD640F] px-3.5 sm:px-6 font-plus-jakarta-sans text-xs sm:text-base font-semibold text-white shadow-[0px_8px_22px_rgba(253,100,15,0.20)] hover:bg-[#e05609] active:scale-95 transition-all cursor-pointer shrink-0 whitespace-nowrap"
            >
              {t("searchButton")}
            </button>
          </form>
        </div>

        {/* Stats Row matching Figma */}
        <div className="mt-7 flex items-center justify-center gap-8 sm:gap-14">
          {/* Stat 1: 12+ Expert guides */}
          <div className="flex items-baseline gap-2">
            <span className="font-manrope text-base sm:text-[17px] font-bold text-white">
              12+
            </span>
            <span className="font-plus-jakarta-sans text-xs sm:text-[12px] font-normal leading-[18px] text-[#999999]">
              {t("statsGuides")}
            </span>
          </div>

          {/* Stat 2: Instant Digital access */}
          <div className="flex items-baseline gap-2">
            <span className="font-manrope text-base sm:text-[17px] font-bold text-white">
              Instant
            </span>
            <span className="font-plus-jakarta-sans text-xs sm:text-[12px] font-normal leading-[18px] text-[#999999]">
              {t("statsAccess")}
            </span>
          </div>
        </div>
      </Container>
    </Section>
  );
}
