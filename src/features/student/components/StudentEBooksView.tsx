"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Lock,
  RotateCcw,
  Search,
  Sparkles,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Pagination } from "@/components/common/Pagination";
import { EBookCard } from "@/features/products/components/EBookCard";
import { mockProducts } from "@/features/products/mocks/productData";
import type { ProductDto } from "@/features/products/types";
import { cn } from "@/lib/utils/cn";

export interface StudentEBooksViewProps {
  initialBooks?: ProductDto[];
  className?: string;
}

export function StudentEBooksView({
  initialBooks = mockProducts,
  className,
}: StudentEBooksViewProps) {
  const t = useTranslations("ebooks");
  const locale = useLocale();

  const ITEMS_PER_PAGE = 12;
  const [currentPage, setCurrentPage] = useState(1);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeReadingBook, setActiveReadingBook] = useState<ProductDto | null>(null);
  const [activePageNum, setActivePageNum] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);

  const TOTAL_PDF_PAGES = 4;

  // Filter books solely based on search query
  const filteredBooks = useMemo(() => {
    if (!searchQuery.trim()) {
      return initialBooks;
    }
    const q = searchQuery.toLowerCase().trim();
    return initialBooks.filter((book) => {
      const titleEn = (book.title.en || "").toLowerCase();
      const titleBn = (book.title.bn || "").toLowerCase();
      const author = (book.author || "").toLowerCase();
      const category = (book.category || "").toLowerCase();
      const descEn = (book.description.en || "").toLowerCase();
      const descBn = (book.description.bn || "").toLowerCase();

      return (
        titleEn.includes(q) ||
        titleBn.includes(q) ||
        author.includes(q) ||
        category.includes(q) ||
        descEn.includes(q) ||
        descBn.includes(q)
      );
    });
  }, [initialBooks, searchQuery]);

  const totalPages = Math.ceil(filteredBooks.length / ITEMS_PER_PAGE);
  const safeCurrentPage = Math.min(currentPage, Math.max(1, totalPages));

  // Paginated slice: displays at most 12 cards per page
  const paginatedBooks = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * ITEMS_PER_PAGE;
    return filteredBooks.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredBooks, safeCurrentPage]);

  // Directly open PDF Reader (no intermediate modal)
  const handleOpenPdf = (book: ProductDto) => {
    setActiveReadingBook(book);
    setActivePageNum(1);
    setZoomLevel(100);
  };

  // Close PDF Reader
  const handleClosePdf = useCallback(() => {
    setActiveReadingBook(null);
    setActivePageNum(1);
  }, []);

  // Keyboard navigation & security protection (Prevents Ctrl+P / Cmd+P print/save)
  useEffect(() => {
    if (!activeReadingBook) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        handleClosePdf();
      } else if (e.key === "ArrowRight") {
        setActivePageNum((prev) => Math.min(TOTAL_PDF_PAGES, prev + 1));
      } else if (e.key === "ArrowLeft") {
        setActivePageNum((prev) => Math.max(1, prev - 1));
      } else if (
        (e.ctrlKey || e.metaKey) &&
        (e.key.toLowerCase() === "p" || e.key.toLowerCase() === "s")
      ) {
        // Prevent Print to PDF or Save Page shortcuts
        e.preventDefault();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeReadingBook, handleClosePdf]);

  return (
    <div
      id="student-ebooks-catalog-top"
      className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}
    >
      {/* 1. Page Header */}
      <div className="flex flex-col gap-1">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-[#FFF2EA] text-[#FD640F] uppercase tracking-wide">
            <Sparkles className="size-3" />
            {t("fullAccessBadge")}
          </span>
        </div>
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans text-xs text-neutral-500 sm:text-sm max-w-3xl">
          {t("subtitle")}
        </p>
      </div>

      {/* 2. Clean Search Bar (Without category pills down to the search) */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 rounded-[14px] bg-white p-3 sm:p-3.5 outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
        {/* Search Input */}
        <div className="flex h-[42px] w-full min-w-0 shrink-0 items-center gap-2 rounded-[10px] bg-white px-3 outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-all focus-within:outline-[#FD640F] sm:flex-1">
          <Search className="size-4 shrink-0 text-neutral-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentPage(1);
            }}
            placeholder={t("searchPlaceholder")}
            className="font-plus-jakarta-sans w-full bg-transparent text-sm text-[#121212] placeholder:text-neutral-400 focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setCurrentPage(1);
              }}
              className="text-neutral-400 hover:text-neutral-700 cursor-pointer"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </button>
          )}
        </div>

        {/* Counter */}
        <div className="shrink-0 text-xs sm:text-sm font-semibold text-neutral-600 px-2 sm:px-1">
          {filteredBooks.length === initialBooks.length
            ? t("showingCount", { count: filteredBooks.length })
            : t("showingFiltered", {
                count: filteredBooks.length,
                total: initialBooks.length,
              })}
        </div>
      </div>

      {/* 3. E-Books Grid & Pagination */}
      {filteredBooks.length > 0 ? (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {paginatedBooks.map((book) => (
              <EBookCard
                key={book.id}
                product={book}
                locale={locale}
                hidePrice={true}
                showViewButton={true}
                viewButtonLabel={t("view")}
                onView={handleOpenPdf}
              />
            ))}
          </div>

          {/* Bottom Pagination (After 12 books, matches Figma pagination specification) */}
          {totalPages > 1 && (
            <div className="mt-4 flex w-full justify-center pt-2 sm:mt-6 sm:pt-4">
              <Pagination
                page={safeCurrentPage}
                totalPages={totalPages}
                scrollToId="student-ebooks-catalog-top"
                onPageChange={(page) => setCurrentPage(page)}
              />
            </div>
          )}
        </>
      ) : (
        /* Empty State */
        <div className="flex flex-col items-center justify-center rounded-[18px] border border-dashed border-neutral-300 bg-white p-10 text-center sm:p-14">
          <div className="flex size-14 items-center justify-center rounded-full bg-[#FFF2EA] text-[#FD640F]">
            <BookOpen className="size-7" />
          </div>
          <h3 className="mt-4 font-manrope text-base sm:text-lg font-bold text-neutral-900">
            {t("noBooksFound")}
          </h3>
          <p className="mt-1 font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 max-w-sm">
            {t("subtitle")}
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchQuery("");
              setCurrentPage(1);
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-[#FD640F] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#ea580c] transition-colors cursor-pointer"
          >
            <RotateCcw className="size-4" />
            <span>{t("resetFilters")}</span>
          </button>
        </div>
      )}

      {/* 4. Full-Featured Dedicated PDF Document Viewer (Strictly View-Only, No Download Button) */}
      {activeReadingBook && (
        <div
          className="fixed inset-0 z-50 flex flex-col bg-[#383A3F] text-white animate-in fade-in"
          role="dialog"
          aria-modal="true"
        >
          {/* Top PDF Reader Toolbar */}
          <header className="flex h-14 shrink-0 items-center justify-between border-b border-neutral-700/80 bg-[#2A2B2E] px-3 sm:px-5">
            {/* Left: Back & Document Title */}
            <div className="flex items-center gap-2 sm:gap-3 min-w-0">
              <button
                type="button"
                onClick={handleClosePdf}
                className="flex items-center gap-1.5 rounded-[8px] bg-neutral-700/60 hover:bg-neutral-600 px-2.5 py-1.5 text-xs font-semibold text-neutral-200 hover:text-white transition-colors cursor-pointer shrink-0"
              >
                <ArrowLeft className="size-4" />
                <span className="hidden sm:inline">{t("backToBooks")}</span>
              </button>

              <div className="h-5 w-px bg-neutral-600/80 shrink-0 hidden sm:block" />

              <span className="shrink-0 rounded bg-red-600/30 px-1.5 py-0.5 text-[10px] font-bold text-red-300 uppercase tracking-wider">
                PDF
              </span>

              {/* View-Only Protection Badge */}
              <span className="hidden md:inline-flex items-center gap-1 rounded bg-neutral-700/80 px-2 py-0.5 text-[10px] font-medium text-neutral-300">
                <Lock className="size-3 text-[#FD640F]" />
                <span>{locale === "bn" ? "শুধুমাত্র পড়ার জন্য" : "View-Only"}</span>
              </span>

              <h2 className="truncate font-manrope text-xs sm:text-sm font-semibold text-neutral-100 max-w-[180px] sm:max-w-md">
                {activeReadingBook.title[locale] ?? activeReadingBook.title["en"] ?? "E-Book"}
              </h2>
            </div>

            {/* Center: Page Controls & Zoom */}
            <div className="flex items-center gap-1 sm:gap-2">
              <div className="flex items-center gap-1 rounded-[8px] bg-neutral-800/90 px-1.5 py-1">
                <button
                  type="button"
                  disabled={activePageNum <= 1}
                  onClick={() => setActivePageNum((p) => Math.max(1, p - 1))}
                  className="rounded p-1 text-neutral-300 hover:bg-neutral-700 hover:text-white disabled:opacity-30 cursor-pointer"
                  aria-label={t("prevPage")}
                >
                  <ArrowLeft className="size-3.5" />
                </button>
                <span className="px-1 text-[11px] sm:text-xs font-medium text-neutral-200 whitespace-nowrap">
                  {activePageNum} / {TOTAL_PDF_PAGES}
                </span>
                <button
                  type="button"
                  disabled={activePageNum >= TOTAL_PDF_PAGES}
                  onClick={() =>
                    setActivePageNum((p) => Math.min(TOTAL_PDF_PAGES, p + 1))
                  }
                  className="rounded p-1 text-neutral-300 hover:bg-neutral-700 hover:text-white disabled:opacity-30 cursor-pointer"
                  aria-label={t("nextPage")}
                >
                  <ArrowRight className="size-3.5" />
                </button>
              </div>

              {/* Zoom Controls (hidden on mobile) */}
              <div className="hidden md:flex items-center gap-1 rounded-[8px] bg-neutral-800/90 px-1.5 py-1 text-xs">
                <button
                  type="button"
                  disabled={zoomLevel <= 80}
                  onClick={() => setZoomLevel((z) => Math.max(80, z - 10))}
                  className="rounded p-1 text-neutral-300 hover:bg-neutral-700 hover:text-white disabled:opacity-30 cursor-pointer"
                  aria-label={t("zoomOut")}
                >
                  <ZoomOut className="size-3.5" />
                </button>
                <span className="px-1 text-[11px] text-neutral-300 min-w-[36px] text-center">
                  {zoomLevel}%
                </span>
                <button
                  type="button"
                  disabled={zoomLevel >= 140}
                  onClick={() => setZoomLevel((z) => Math.min(140, z + 10))}
                  className="rounded p-1 text-neutral-300 hover:bg-neutral-700 hover:text-white disabled:opacity-30 cursor-pointer"
                  aria-label={t("zoomIn")}
                >
                  <ZoomIn className="size-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Only Close Button (Download button completely removed) */}
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                onClick={handleClosePdf}
                className="rounded-[8px] p-1.5 text-neutral-400 hover:bg-neutral-700 hover:text-white transition-colors cursor-pointer"
                aria-label={t("close")}
              >
                <X className="size-5" />
              </button>
            </div>
          </header>

          {/* PDF Viewer Body: Realistic Scrollable Document Canvas with DRM / Anti-Copy Protection */}
          <main
            className="flex-1 overflow-y-auto p-4 sm:p-8 flex justify-center items-start select-none"
            onContextMenu={(e) => e.preventDefault()}
          >
            <div
              style={{ transform: `scale(${zoomLevel / 100})`, transformOrigin: "top center" }}
              className="w-full max-w-3xl transition-transform duration-200"
            >
              {/* White Document Paper Sheet */}
              <article className="flex min-h-[920px] w-full flex-col justify-between rounded-[3px] bg-white p-7 sm:p-14 text-neutral-900 shadow-2xl border border-neutral-300/80 font-serif">
                {/* 1. Page Header Ribbon */}
                <div className="flex items-center justify-between border-b border-neutral-200 pb-3 font-sans text-[11px] text-neutral-500 uppercase tracking-widest">
                  <span>MAKTECH INSTITUTE • ACADEMIC CURRICULUM</span>
                  <span className="font-semibold text-[#FD640F]">
                    {activeReadingBook.category}
                  </span>
                </div>

                {/* 2. Document Page Content */}
                <div className="my-8 flex-1 flex flex-col justify-start">
                  {activePageNum === 1 && (
                    /* Page 1: Official Textbook Cover & Overview */
                    <div className="flex flex-col gap-6">
                      <div className="flex flex-col items-start gap-2 border-l-4 border-[#FD640F] pl-4">
                        <span className="font-sans text-xs font-bold uppercase tracking-widest text-[#FD640F]">
                          Official Course Textbook • 2026 Edition
                        </span>
                        <h1 className="font-sans text-2xl sm:text-3xl font-extrabold tracking-tight text-neutral-900">
                          {activeReadingBook.title[locale] ?? activeReadingBook.title["en"] ?? "E-Book"}
                        </h1>
                        <p className="font-sans text-sm text-neutral-600 font-medium">
                          Authored by {activeReadingBook.author} • MakTech Faculty
                        </p>
                      </div>

                      {/* Cover Thumbnail Box */}
                      <div className="relative aspect-[16/9] w-full overflow-hidden rounded-[8px] bg-neutral-900 my-2">
                        <Image
                          src={activeReadingBook.thumbnail || "/books/growth-marketing-playbook.svg"}
                          alt={activeReadingBook.title[locale] ?? activeReadingBook.title["en"] ?? "E-Book"}
                          fill
                          className="object-cover"
                        />
                      </div>

                      {/* Abstract / Summary */}
                      <div className="flex flex-col gap-2 rounded-[8px] bg-neutral-50 p-4 font-sans text-xs sm:text-sm text-neutral-700 leading-relaxed border border-neutral-200">
                        <span className="font-bold text-neutral-900 uppercase tracking-wider text-[11px]">
                          Executive Abstract:
                        </span>
                        <p>
                          {activeReadingBook.description[locale] ?? activeReadingBook.description["en"]}
                        </p>
                      </div>

                      {/* Objectives */}
                      {activeReadingBook.highlights && (
                        <div className="flex flex-col gap-2 font-sans">
                          <span className="text-xs font-bold uppercase tracking-wider text-neutral-800">
                            Core Learning Outcomes:
                          </span>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-700">
                            {activeReadingBook.highlights.map((h, i) => (
                              <div key={i} className="flex items-center gap-2">
                                <CheckCircle2 className="size-3.5 text-[#FD640F] shrink-0" />
                                <span>{h}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {activePageNum === 2 && (
                    /* Page 2: Chapter 1 Foundations */
                    <div className="flex flex-col gap-5">
                      <div className="border-b border-neutral-200 pb-3 font-sans">
                        <span className="text-xs font-bold text-[#FD640F] uppercase tracking-wider">
                          Chapter 1
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mt-1">
                          Foundational Principles & Core Architecture
                        </h2>
                      </div>

                      <p className="text-sm leading-relaxed text-neutral-700">
                        Modern industry practice requires rigorous adherence to
                        reusable components, predictable data flow, and decoupled
                        state management. In this section, we examine the primary
                        architectural patterns adopted across high-scale applications.
                      </p>

                      <div className="rounded-[8px] border-l-4 border-emerald-600 bg-emerald-50/50 p-4 font-sans text-xs leading-relaxed text-neutral-800">
                        <p className="font-bold text-emerald-900">
                          Industry Golden Rule:
                        </p>
                        <p className="mt-1">
                          Always isolate volatile user input from core business logic.
                          When building scalable interfaces, prioritize strict type
                          safety, semantic accessibility, and predictable lifecycle
                          boundaries.
                        </p>
                      </div>

                      <div className="flex flex-col gap-2 font-sans">
                        <h4 className="text-sm font-bold text-neutral-900">
                          1.1 Key Structural Mechanics
                        </h4>
                        <p className="text-xs sm:text-sm text-neutral-600 leading-relaxed font-serif">
                          1. <strong>Composition over Inheritance:</strong> Assembling
                          complex UI elements from smaller atomic primitives.
                          <br />
                          2. <strong>Immutability & Predictability:</strong> Ensuring
                          all state transitions happen via well-typed actions.
                          <br />
                          3. <strong>Defensive Error Boundaries:</strong> Containing
                          failures locally to protect overall system uptime.
                        </p>
                      </div>

                      <div className="rounded-[8px] bg-neutral-900 p-4 font-mono text-xs text-emerald-400 overflow-x-auto">
                        <p className="text-neutral-400 font-sans text-[10px] uppercase mb-1">
                          {"// Architectural Pattern Sample"}
                        </p>
                        <code>{`interface ArchitectureSpec<T> {
  readonly id: string;
  readonly payload: T;
  validate(): boolean;
  execute(): Promise<Result>;
}`}</code>
                      </div>
                    </div>
                  )}

                  {activePageNum === 3 && (
                    /* Page 3: Chapter 2 Hands-on Implementation */
                    <div className="flex flex-col gap-5">
                      <div className="border-b border-neutral-200 pb-3 font-sans">
                        <span className="text-xs font-bold text-[#FD640F] uppercase tracking-wider">
                          Chapter 2
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mt-1">
                          Production Workflows, Optimization & Best Practices
                        </h2>
                      </div>

                      <p className="text-sm leading-relaxed text-neutral-700">
                        Moving beyond theoretical understanding, this chapter focuses
                        on real-world delivery pipelines, automated validation gates,
                        and performance benchmarking under enterprise conditions.
                      </p>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 font-sans my-2">
                        <div className="rounded-[8px] border border-neutral-200 p-3.5 bg-neutral-50">
                          <h5 className="font-bold text-xs text-neutral-900">
                            Step 1: Automated Verification
                          </h5>
                          <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                            Continuous type checks, unit assertions, and layout
                            regression tests running on every pull request.
                          </p>
                        </div>
                        <div className="rounded-[8px] border border-neutral-200 p-3.5 bg-neutral-50">
                          <h5 className="font-bold text-xs text-neutral-900">
                            Step 2: Bundle Splitting & Tree Shaking
                          </h5>
                          <p className="mt-1 text-xs text-neutral-600 leading-relaxed">
                            Eliminating dead code paths and ensuring assets are
                            chunked for rapid initial page paint.
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-col gap-2 font-sans">
                        <h4 className="text-sm font-bold text-neutral-900">
                          2.2 Common Production Anti-Patterns to Avoid
                        </h4>
                        <ul className="list-disc pl-5 text-xs sm:text-sm text-neutral-600 space-y-1 font-serif">
                          <li>Direct state mutation bypassing established reducers</li>
                          <li>Unbounded re-renders caused by unstable inline references</li>
                          <li>Lack of responsive fallback and accessible contrast tokens</li>
                        </ul>
                      </div>
                    </div>
                  )}

                  {activePageNum === 4 && (
                    /* Page 4: Chapter 3 Capstone Guidelines */
                    <div className="flex flex-col gap-5">
                      <div className="border-b border-neutral-200 pb-3 font-sans">
                        <span className="text-xs font-bold text-[#FD640F] uppercase tracking-wider">
                          Chapter 3
                        </span>
                        <h2 className="text-xl sm:text-2xl font-bold text-neutral-900 mt-1">
                          Capstone Project & Industry Review Criteria
                        </h2>
                      </div>

                      <p className="text-sm leading-relaxed text-neutral-700">
                        To earn formal course accreditation and showcase your
                        mastery to hiring partners, submit your practical project
                        aligning with the following criteria:
                      </p>

                      <div className="flex flex-col gap-2.5 font-sans my-2">
                        <div className="flex items-start gap-3 rounded-[8px] border border-neutral-200 p-3 bg-neutral-50">
                          <div className="rounded-full bg-[#FFF2EA] text-[#FD640F] p-1 font-bold text-xs">
                            01
                          </div>
                          <div>
                            <h5 className="font-bold text-xs text-neutral-900">
                              Functional Completeness (40%)
                            </h5>
                            <p className="text-xs text-neutral-600">
                              All required user stories and real-world workflows fully implemented.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 rounded-[8px] border border-neutral-200 p-3 bg-neutral-50">
                          <div className="rounded-full bg-[#FFF2EA] text-[#FD640F] p-1 font-bold text-xs">
                            02
                          </div>
                          <div>
                            <h5 className="font-bold text-xs text-neutral-900">
                              Architecture & Code Cleanliness (30%)
                            </h5>
                            <p className="text-xs text-neutral-600">
                              Zero linting issues, strict type safety, and clean separation of concerns.
                            </p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3 rounded-[8px] border border-neutral-200 p-3 bg-neutral-50">
                          <div className="rounded-full bg-[#FFF2EA] text-[#FD640F] p-1 font-bold text-xs">
                            03
                          </div>
                          <div>
                            <h5 className="font-bold text-xs text-neutral-900">
                              Performance & User Experience (30%)
                            </h5>
                            <p className="text-xs text-neutral-600">
                              Fast loading, mobile responsiveness, and intuitive navigation ergonomics.
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="rounded-[8px] bg-[#FFF2EA] p-4 font-sans text-xs text-[#FD640F] font-semibold border border-[#FD640F]/30">
                        Submit your project repository and live URL through the
                        Assignments portal before the batch deadline.
                      </div>
                    </div>
                  )}
                </div>

                {/* 3. Page Footer Running Numbers */}
                <div className="flex items-center justify-between border-t border-neutral-200 pt-3 font-sans text-[11px] text-neutral-400">
                  <span>MakTech Academic Publishing • Confidential</span>
                  <span>
                    Page {activePageNum} of {TOTAL_PDF_PAGES}
                  </span>
                </div>
              </article>
            </div>
          </main>
        </div>
      )}
    </div>
  );
}
export default StudentEBooksView;
