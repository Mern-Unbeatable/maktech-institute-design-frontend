"use client";

import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Download,
  RotateCcw,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import Image from "next/image";
import { useLocale, useTranslations } from "next-intl";
import { useMemo, useState } from "react";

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
  const isBangla = locale === "bn";

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [selectedBook, setSelectedBook] = useState<ProductDto | null>(null);
  const [isReadingMode, setIsReadingMode] = useState(false);
  const [activePageNum, setActivePageNum] = useState(1);
  const [downloadToast, setDownloadToast] = useState<string | null>(null);

  // Extract all unique categories
  const categories = useMemo(() => {
    const set = new Set<string>();
    initialBooks.forEach((b) => {
      if (b.category) {
        set.add(b.category);
      }
    });
    return Array.from(set);
  }, [initialBooks]);

  // Filter books based on search & category
  const filteredBooks = useMemo(() => {
    return initialBooks.filter((book) => {
      // Category filter
      if (selectedCategory !== "all" && book.category !== selectedCategory) {
        return false;
      }

      // Search query filter
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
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
      }

      return true;
    });
  }, [initialBooks, selectedCategory, searchQuery]);

  // Handle download PDF
  const handleDownload = (book: ProductDto) => {
    const bookTitle = book.title[locale] ?? book.title["en"] ?? "E-Book";
    setDownloadToast(bookTitle);
    setTimeout(() => {
      setDownloadToast(null);
    }, 3800);
  };

  // Open reader modal
  const handleOpenBook = (book: ProductDto) => {
    setSelectedBook(book);
    setIsReadingMode(false);
    setActivePageNum(1);
  };

  // Close modal
  const handleCloseModal = () => {
    setSelectedBook(null);
    setIsReadingMode(false);
    setActivePageNum(1);
  };

  return (
    <div className={cn("flex w-full flex-col gap-6 sm:gap-7", className)}>
      {/* Toast Notification */}
      {downloadToast && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-3 rounded-[12px] bg-neutral-900 px-4 py-3 text-white shadow-xl animate-in fade-in slide-in-from-top-3">
          <CheckCircle2 className="size-5 text-emerald-400 shrink-0" />
          <div className="text-xs sm:text-sm font-medium">
            {t("downloadToast", { title: downloadToast })}
          </div>
        </div>
      )}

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

      {/* 2. Search & Filter Bar */}
      <div className="flex flex-col gap-3 rounded-[16px] bg-white p-3.5 sm:p-4 outline outline-1 outline-[#E8E6E2] -outline-offset-1 shadow-2xs">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          {/* Search Input */}
          <div className="flex h-[42px] min-w-0 flex-1 items-center gap-2 rounded-[11px] bg-white px-3 outline outline-1 outline-[#E8E6E2] -outline-offset-1 transition-all focus-within:outline-[#FD640F]">
            <Search className="size-4 shrink-0 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t("searchPlaceholder")}
              className="font-plus-jakarta-sans w-full bg-transparent text-sm text-[#121212] placeholder:text-neutral-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                className="text-neutral-400 hover:text-neutral-700 cursor-pointer"
                aria-label="Clear search"
              >
                <X className="size-4" />
              </button>
            )}
          </div>

          {/* Book Counter */}
          <div className="shrink-0 text-xs sm:text-sm font-semibold text-neutral-600 px-1">
            {filteredBooks.length === initialBooks.length
              ? t("showingCount", { count: filteredBooks.length })
              : t("showingFiltered", {
                  count: filteredBooks.length,
                  total: initialBooks.length,
                })}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 pt-1 scrollbar-none">
          <button
            type="button"
            onClick={() => setSelectedCategory("all")}
            className={cn(
              "shrink-0 px-3.5 py-1.5 rounded-[9px] text-xs font-semibold transition-all cursor-pointer",
              selectedCategory === "all"
                ? "bg-[#FD640F] text-white shadow-2xs"
                : "bg-[#F7F7F5] text-neutral-700 hover:bg-neutral-200/70 border border-neutral-200/60",
            )}
          >
            {t("allCategories")}
          </button>

          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "shrink-0 px-3.5 py-1.5 rounded-[9px] text-xs font-semibold transition-all cursor-pointer",
                  isActive
                    ? "bg-[#FD640F] text-white shadow-2xs"
                    : "bg-[#F7F7F5] text-neutral-700 hover:bg-neutral-200/70 border border-neutral-200/60",
                )}
              >
                {cat}
              </button>
            );
          })}
        </div>
      </div>

      {/* 3. E-Books Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {filteredBooks.map((book) => (
            <EBookCard
              key={book.id}
              product={book}
              locale={locale}
              hidePrice={true}
              showViewButton={true}
              viewButtonLabel={t("view")}
              onView={handleOpenBook}
            />
          ))}
        </div>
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
              setSelectedCategory("all");
            }}
            className="mt-5 inline-flex items-center gap-2 rounded-[10px] bg-[#FD640F] px-4 py-2 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#ea580c] transition-colors cursor-pointer"
          >
            <RotateCcw className="size-4" />
            <span>{t("resetFilters")}</span>
          </button>
        </div>
      )}

      {/* 4. Interactive Book Detail & Reader Modal */}
      {selectedBook && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-3 sm:p-5 backdrop-blur-xs animate-in fade-in"
          onClick={handleCloseModal}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-[20px] bg-white shadow-2xl border border-neutral-200"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4">
              <div className="flex items-center gap-2 flex-wrap">
                <span className="rounded-[6px] bg-[#FFF2EA] px-2.5 py-1 text-xs font-semibold text-[#FD640F] uppercase">
                  {selectedBook.category}
                </span>
                <span className="inline-flex items-center gap-1 rounded-[6px] bg-emerald-50 px-2.5 py-1 text-xs font-medium text-emerald-700">
                  <CheckCircle2 className="size-3.5" />
                  {t("verifiedMaterial")}
                </span>
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="rounded-full p-1.5 text-neutral-400 hover:bg-neutral-100 hover:text-neutral-700 transition-colors cursor-pointer"
                aria-label={t("close")}
              >
                <X className="size-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-6 font-plus-jakarta-sans">
              {!isReadingMode ? (
                /* Overview Tab */
                <div className="flex flex-col gap-6">
                  {/* Top Cover + Meta */}
                  <div className="flex flex-col sm:flex-row gap-5 items-start">
                    <div className="relative aspect-[4/3] sm:aspect-[3/4] w-full sm:w-44 shrink-0 overflow-hidden rounded-[12px] bg-neutral-900 shadow-sm">
                      <Image
                        src={
                          selectedBook.thumbnail ||
                          "/books/growth-marketing-playbook.svg"
                        }
                        alt={
                          selectedBook.title[locale] ??
                          selectedBook.title["en"] ??
                          ""
                        }
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex flex-col flex-1">
                      <h2 className="font-manrope text-lg sm:text-xl font-bold text-neutral-900 leading-snug">
                        {selectedBook.title[locale] ??
                          selectedBook.title["en"] ??
                          ""}
                      </h2>
                      <p className="mt-1 text-xs sm:text-sm font-normal text-neutral-500">
                        {t("author", { author: selectedBook.author })}
                      </p>

                      <div className="mt-3.5 grid grid-cols-2 gap-2 text-xs border-t border-neutral-100 pt-3">
                        <div className="flex flex-col">
                          <span className="text-neutral-400 font-medium">
                            Format
                          </span>
                          <span className="text-neutral-800 font-semibold mt-0.5">
                            {t("digitalFormat")}
                          </span>
                        </div>
                        <div className="flex flex-col">
                          <span className="text-neutral-400 font-medium">
                            Length
                          </span>
                          <span className="text-neutral-800 font-semibold mt-0.5">
                            {t("pages", {
                              count: selectedBook.pages ?? 320,
                            })}
                          </span>
                        </div>
                        <div className="flex flex-col mt-2">
                          <span className="text-neutral-400 font-medium">
                            Access
                          </span>
                          <span className="text-emerald-700 font-semibold mt-0.5">
                            Active Student (Free)
                          </span>
                        </div>
                        <div className="flex flex-col mt-2">
                          <span className="text-neutral-400 font-medium">
                            Language
                          </span>
                          <span className="text-neutral-800 font-semibold mt-0.5">
                            {isBangla ? "বাংলা ও ইংরেজি" : "English & Bangla"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Description */}
                  <div className="flex flex-col gap-2 rounded-[14px] bg-[#F7F7F5] p-4">
                    <h4 className="font-manrope text-sm font-bold text-neutral-900">
                      {t("aboutBook")}
                    </h4>
                    <p className="text-xs sm:text-sm leading-relaxed text-neutral-600">
                      {selectedBook.description[locale] ??
                        selectedBook.description["en"] ??
                        ""}
                    </p>
                  </div>

                  {/* Highlights / What You'll Learn */}
                  {selectedBook.highlights && selectedBook.highlights.length > 0 && (
                    <div className="flex flex-col gap-2.5">
                      <h4 className="font-manrope text-sm font-bold text-neutral-900">
                        {t("tableOfContents")}
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {selectedBook.highlights.map((item, idx) => (
                          <div
                            key={idx}
                            className="flex items-center gap-2 text-xs sm:text-sm text-neutral-700"
                          >
                            <CheckCircle2 className="size-4 shrink-0 text-[#FD640F]" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                /* Reader Mode Tab */
                <div className="flex flex-col gap-4">
                  {/* Top Reader Controls */}
                  <div className="flex items-center justify-between rounded-[10px] bg-[#F7F7F5] p-2.5">
                    <button
                      type="button"
                      onClick={() => setIsReadingMode(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-700 hover:text-[#FD640F] transition-colors cursor-pointer"
                    >
                      <ArrowLeft className="size-4" />
                      <span>{t("backToDetails")}</span>
                    </button>
                    <span className="text-xs font-medium text-neutral-600">
                      {t("pageNumber", {
                        current: activePageNum,
                        total: selectedBook.pages ?? 320,
                      })}
                    </span>
                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        disabled={activePageNum <= 1}
                        onClick={() => setActivePageNum((p) => Math.max(1, p - 1))}
                        className="rounded-[6px] border border-neutral-300 bg-white p-1 text-neutral-700 disabled:opacity-40 hover:bg-neutral-100 cursor-pointer"
                        aria-label={t("prevPage")}
                      >
                        <ArrowLeft className="size-3.5" />
                      </button>
                      <button
                        type="button"
                        disabled={activePageNum >= (selectedBook.pages ?? 320)}
                        onClick={() => setActivePageNum((p) => p + 1)}
                        className="rounded-[6px] border border-neutral-300 bg-white p-1 text-neutral-700 disabled:opacity-40 hover:bg-neutral-100 cursor-pointer"
                        aria-label={t("nextPage")}
                      >
                        <ArrowRight className="size-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Document Reader Paper Surface */}
                  <div className="flex flex-col gap-4 rounded-[14px] border border-neutral-200 bg-neutral-50/50 p-5 sm:p-7 shadow-xs">
                    <div className="border-b border-neutral-200 pb-3">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#FD640F]">
                        Chapter {activePageNum}: Fundamentals & Practical Guide
                      </span>
                      <h3 className="mt-1 font-manrope text-base sm:text-lg font-bold text-neutral-900">
                        {selectedBook.title[locale] ?? selectedBook.title["en"]}
                      </h3>
                      <p className="mt-0.5 text-xs text-neutral-500">
                        {selectedBook.author} • MakTech Educational Series
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm leading-relaxed text-neutral-700">
                      {selectedBook.description[locale] ??
                        selectedBook.description["en"]}
                    </p>

                    <div className="rounded-[10px] bg-white p-4 border border-neutral-200/80 text-xs text-neutral-600 leading-relaxed space-y-2">
                      <p className="font-semibold text-neutral-800">
                        Key Concept Summary:
                      </p>
                      <p>
                        This chapter provides an exhaustive breakdown of core
                        architectural principles, best practices, and implementation
                        strategies. All concepts are linked directly with your batch
                        assignments and capstone projects.
                      </p>
                      <ul className="list-disc pl-5 space-y-1">
                        <li>System patterns and clean component structure</li>
                        <li>High-throughput workflows and validation logic</li>
                        <li>Production-ready security and deployment checklists</li>
                      </ul>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50/60 px-5 py-4">
              <div className="flex items-center gap-2">
                {!isReadingMode ? (
                  <button
                    type="button"
                    onClick={() => setIsReadingMode(true)}
                    className="inline-flex h-[38px] items-center gap-2 rounded-[10px] bg-[#FD640F] px-4 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#ea580c] transition-colors cursor-pointer"
                  >
                    <BookOpen className="size-4" />
                    <span>{t("readOnline")}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setIsReadingMode(false)}
                    className="inline-flex h-[38px] items-center gap-2 rounded-[10px] bg-[#FD640F] px-4 text-xs sm:text-sm font-semibold text-white shadow-xs hover:bg-[#ea580c] transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="size-4" />
                    <span>{t("backToDetails")}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => handleDownload(selectedBook)}
                  className="inline-flex h-[38px] items-center gap-2 rounded-[10px] border border-neutral-300 bg-white px-3.5 text-xs sm:text-sm font-semibold text-neutral-700 shadow-2xs hover:bg-neutral-100 transition-colors cursor-pointer"
                >
                  <Download className="size-4" />
                  <span>{t("downloadPdf")}</span>
                </button>
              </div>

              <button
                type="button"
                onClick={handleCloseModal}
                className="text-xs sm:text-sm font-medium text-neutral-500 hover:text-neutral-800 transition-colors cursor-pointer"
              >
                {t("close")}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

