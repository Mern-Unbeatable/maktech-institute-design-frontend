"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { Suspense, useRef, useState, useTransition } from "react";

import { usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { Container } from "./Container";
import { Section } from "./Section";

export interface CatalogHeroStat {
  value: string;
  label: string;
}

export interface CatalogHeroProps {
  /** Optional uppercase eyebrow text or element (e.g. "LEARN AT YOUR OWN PACE") */
  eyebrow?: React.ReactNode;

  /**
   * Main heading title.
   * Can be passed as a ReactNode, OR use `titlePart1` and `titlePart2` for highlighted text.
   */
  title?: React.ReactNode;
  titlePart1?: string;
  titlePart2?: string;

  /** Subtitle / description text below the heading */
  subtitle?: React.ReactNode;

  /** Whether to show the search bar (defaults to true) */
  showSearch?: boolean;

  /** Initial value for search input */
  initialQuery?: string;

  /** Search input placeholder text */
  searchPlaceholder?: string;

  /** Submit button text in search bar (defaults to "Search") */
  searchButtonText?: string;

  /** Query param name in the URL when searching (defaults to "q") */
  searchParamKey?: string;

  /** Custom onSearch callback. If not provided, updates URL searchParams */
  onSearch?: (query: string) => void;

  /** Optional highlights/metrics row (e.g. [{ value: "12+", label: "Expert guides" }]) */
  stats?: CatalogHeroStat[];

  /** Stats layout variant: "inline" (default) or "bar" (glassmorphic 4-column card bar) */
  statsVariant?: "inline" | "bar";

  /** Additional actions or content rendered inside the hero below search/stats */
  children?: React.ReactNode;

  /** Optional custom outer class name overrides */
  className?: string;

  /** Optional ambient glow color override (defaults to orange-500/35) */
  glowColorClassName?: string;
}

/**
 * Isolated Search Form with Suspense Boundary for useSearchParams CSR-safe rendering
 */
function CatalogHeroSearchForm({
  initialQuery = "",
  searchPlaceholder = "Search...",
  searchButtonText = "Search",
  searchParamKey = "q",
  onSearch,
}: {
  initialQuery?: string;
  searchPlaceholder?: string;
  searchButtonText?: string;
  searchParamKey?: string;
  onSearch?: (query: string) => void;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const [, startTransition] = useTransition();

  const [query, setQuery] = useState(initialQuery);
  const [prevInitialQuery, setPrevInitialQuery] = useState(initialQuery);

  if (prevInitialQuery !== initialQuery) {
    setPrevInitialQuery(initialQuery);
    setQuery(initialQuery);
  }

  const inputRef = useRef<HTMLInputElement>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (onSearch) {
      onSearch(query.trim());
      return;
    }

    const params = new URLSearchParams(searchParams.toString());

    if (query.trim()) {
      params.set(searchParamKey, query.trim());
    } else {
      params.delete(searchParamKey);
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
    const target = e.target as HTMLElement;
    if (target.tagName !== "BUTTON" && !target.closest("button")) {
      inputRef.current?.focus();
    }
  };

  return (
    <form
      onSubmit={handleSearchSubmit}
      onClick={handleFormClick}
      role="search"
      className="flex items-center w-full min-h-[50px] sm:min-h-[68px] rounded-[14px] bg-white p-1.5 sm:py-2 sm:pl-5 sm:pr-2 shadow-[0px_18px_50px_rgba(0,0,0,0.25)] gap-2 sm:gap-3 cursor-text"
    >
      <div className="flex items-center justify-center pl-2 sm:pl-0 shrink-0">
        <Search className="size-4 sm:size-5 text-[#777777]" aria-hidden="true" />
      </div>

      <div className="flex flex-1 min-w-0 items-center">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={searchPlaceholder}
          className="w-full bg-transparent py-2 px-1 font-plus-jakarta-sans text-xs sm:text-[14px] text-neutral-900 placeholder:text-neutral-500/60 focus:outline-none truncate"
          aria-label={searchPlaceholder}
        />
      </div>

      <button
        type="submit"
        className="flex min-h-[40px] sm:min-h-[51px] items-center justify-center rounded-[10px] sm:rounded-[11px] bg-[#FD640F] px-3.5 sm:px-6 font-plus-jakarta-sans text-xs sm:text-base font-semibold text-white shadow-[0px_8px_22px_rgba(253,100,15,0.20)] hover:bg-[#e05609] active:scale-95 transition-all cursor-pointer shrink-0 whitespace-nowrap"
      >
        {searchButtonText}
      </button>
    </form>
  );
}

/**
 * Universal Catalog Hero Section:
 * - Background: Dark #121212 with overflow hidden
 * - 2 Radial warm ambient glows: orange-500/35 blur 150px
 * - Eyebrow: Plus Jakarta Sans 11px font-semibold uppercase tracking-[2.2px]
 * - Heading: Manrope 3xl to 64px with orange accent highlight (#FD640F)
 * - Subtitle: Plus Jakarta Sans 15px #EBEBEB max-w-[660px]
 * - Search bar: 730px white card, shadow-[0px_18px_50px_rgba(0,0,0,0.25)], rounded-[14px]
 * - CTA Button: #FD640F, shadow-[0px_8px_22px_rgba(253,100,15,0.20)], rounded-[11px]
 * - Stats: Horizontal metrics row with bold values and muted labels
 */
export function CatalogHero({
  eyebrow,
  title,
  titlePart1,
  titlePart2,
  subtitle,
  showSearch = true,
  initialQuery = "",
  searchPlaceholder = "Search...",
  searchButtonText = "Search",
  searchParamKey = "q",
  onSearch,
  stats,
  statsVariant = "inline",
  children,
  className,
  glowColorClassName = "bg-orange-500/35",
}: CatalogHeroProps) {
  const renderedTitle = title ?? (
    <>
      {titlePart1}
      {titlePart1 && titlePart2 ? " " : ""}
      {titlePart2 && <span className="text-[#FD640F]">{titlePart2}</span>}
    </>
  );

  return (
    <Section
      as="section"
      className={cn(
        "relative bg-[#121212] py-14 sm:py-20 lg:py-24 overflow-hidden",
        className,
      )}
    >
      {/* Ambient Warm Glow Left */}
      <div
        className={cn(
          "absolute -left-48 -top-36 size-[384px] rounded-full blur-[150px] pointer-events-none",
          glowColorClassName,
        )}
        aria-hidden="true"
      />

      {/* Ambient Warm Glow Right */}
      <div
        className={cn(
          "absolute -right-48 top-16 size-[384px] rounded-full blur-[150px] pointer-events-none",
          glowColorClassName,
        )}
        aria-hidden="true"
      />

      <Container className="relative z-10 flex flex-col items-center text-center">
        {/* Eyebrow */}
        {eyebrow && (
          <div className="flex flex-col items-center">
            {typeof eyebrow === "string" ? (
              <p className="font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-[2.2px] text-white leading-[16.5px]">
                {eyebrow}
              </p>
            ) : (
              eyebrow
            )}
          </div>
        )}

        {/* Heading */}
        {renderedTitle && (
          <div className={cn("max-w-[820px]", eyebrow ? "mt-3.5" : "mt-0")}>
            <h1 className="font-manrope text-3xl sm:text-5xl lg:text-[63.8px] font-normal leading-tight lg:leading-[67.6px] tracking-tight text-white">
              {renderedTitle}
            </h1>
          </div>
        )}

        {/* Subtitle */}
        {subtitle && (
          <div className="mt-5 max-w-[660px]">
            {typeof subtitle === "string" ? (
              <p className="font-plus-jakarta-sans text-sm sm:text-[15px] font-normal leading-[26.25px] text-[#EBEBEB]">
                {subtitle}
              </p>
            ) : (
              subtitle
            )}
          </div>
        )}

        {/* Search Bar: Single-row horizontal card with Suspense safety */}
        {showSearch && (
          <div className="mt-7 sm:mt-8 w-full max-w-[730px]">
            <Suspense
              fallback={
                <div className="h-[50px] sm:h-[68px] rounded-[14px] bg-white/10 animate-pulse w-full" />
              }
            >
              <CatalogHeroSearchForm
                initialQuery={initialQuery}
                searchPlaceholder={searchPlaceholder}
                searchButtonText={searchButtonText}
                searchParamKey={searchParamKey}
                onSearch={onSearch}
              />
            </Suspense>
          </div>
        )}

        {/* Stats Row */}
        {stats && stats.length > 0 && statsVariant === "bar" && (
          <div className="mt-10 sm:mt-12 w-full max-w-[900px] rounded-[16px] bg-white/[0.04] border border-white/10 backdrop-blur-md p-4 sm:p-5 grid grid-cols-2 lg:grid-cols-4 gap-4 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
            {stats.map((stat, idx) => (
              <div
                key={idx}
                className={cn(
                  "flex flex-col items-center justify-center text-center px-3 py-1",
                  idx > 0 && "pt-3 sm:pt-1",
                )}
              >
                <span className="font-plus-jakarta-sans text-[10px] sm:text-[11px] font-semibold uppercase tracking-[1.5px] text-[#A3A3A3]">
                  {stat.label}
                </span>
                <span className="font-manrope text-sm sm:text-base font-bold text-white mt-1">
                  {stat.value}
                </span>
              </div>
            ))}
          </div>
        )}

        {stats && stats.length > 0 && statsVariant === "inline" && (
          <div className="mt-7 flex items-center justify-center gap-8 sm:gap-14 flex-wrap">
            {stats.map((stat, idx) => (
              <div key={idx} className="flex items-baseline gap-2">
                <span className="font-manrope text-base sm:text-[17px] font-bold text-white">
                  {stat.value}
                </span>
                <span className="font-plus-jakarta-sans text-xs sm:text-[12px] font-normal leading-[18px] text-[#999999]">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        )}

        {/* Optional Custom Slots / Children */}
        {children && <div className="mt-6 w-full">{children}</div>}
      </Container>
    </Section>
  );
}
