"use client";

import {
  Award,
  CheckCircle2,
  CreditCard,
  FolderOpen,
  GraduationCap,
  HelpCircle,
  Minus,
  PlayCircle,
  Plus,
  ShieldAlert,
  Sparkles,
  User,
  Video,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useMemo, useState } from "react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { FaqCategoryDto, FaqItemDto } from "../types";

export interface FaqSectionProps {
  categories: FaqCategoryDto[];
  faqs: FaqItemDto[];
  initialCategorySlug?: string;
  searchQuery?: string;
  onClearSearch?: () => void;
  className?: string;
}

const CATEGORY_ICON_MAP: Record<string, React.ElementType> = {
  HelpCircle,
  GraduationCap,
  Video,
  PlayCircle,
  Sparkles,
  CreditCard,
  User,
  Award,
};

export function FaqSection({
  categories,
  faqs,
  initialCategorySlug,
  searchQuery = "",
  onClearSearch,
  className,
}: FaqSectionProps) {
  const t = useTranslations("helpPage.faq");
  const fallbackId = useId();

  const [activeCategorySlug, setActiveCategorySlug] = useState<string>(
    initialCategorySlug ?? categories[0]?.slug ?? "general",
  );

  // Set of opened question IDs
  const [openFaqIds, setOpenFaqIds] = useState<Set<string>>(new Set(["faq-1"]));

  const toggleFaq = (id: string) => {
    setOpenFaqIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const cleanQuery = searchQuery.trim().toLowerCase();

  // Filtered FAQs based on Search Query OR Active Category
  const displayedFaqs = useMemo(() => {
    if (cleanQuery) {
      return faqs.filter(
        (faq) =>
          faq.question.toLowerCase().includes(cleanQuery) ||
          faq.answer.toLowerCase().includes(cleanQuery) ||
          faq.tags?.some((tag) => tag.toLowerCase().includes(cleanQuery)),
      );
    }
    return faqs.filter((faq) => faq.categorySlug === activeCategorySlug);
  }, [cleanQuery, faqs, activeCategorySlug]);

  const activeCategory = useMemo(() => {
    return (
      categories.find((c) => c.slug === activeCategorySlug) ??
      categories[0] ?? {
        id: "cat-1",
        slug: "general",
        title: "General Questions",
        description: "",
        iconName: "HelpCircle",
        count: 0,
      }
    );
  }, [categories, activeCategorySlug]);

  const totalTopics = categories.reduce((sum, cat) => sum + cat.count, 0);

  return (
    <Section as="section" id="faq-section" className={cn("bg-[#FAF8F5] py-14 sm:py-20", className)}>
      <Container>
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-14">
          <div className="flex items-center gap-2 mb-2">
            <span className="size-2 rounded-full bg-[#FD640F]" aria-hidden="true" />
            <p className="font-plus-jakarta-sans text-xs font-bold uppercase tracking-[2px] text-[#FD640F]">
              {t("eyebrow")}
            </p>
          </div>
          <h2 className="font-manrope text-3xl sm:text-4xl lg:text-[44px] font-bold text-[#1B1C1A] tracking-tight leading-tight">
            {t("title")}
          </h2>
          <p className="font-plus-jakarta-sans text-sm sm:text-base text-neutral-600 mt-2.5 leading-relaxed">
            {t("subtitle")}
          </p>
        </div>

        {/* 2-Column Grid: Sidebar Categories (Left 4 cols) & FAQ Accordion (Right 8 cols) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column (4 Cols): Categories Card */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="rounded-[20px] bg-white p-4 sm:p-5 border border-neutral-200/80 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] font-plus-jakarta-sans">
              {/* Header */}
              <div className="flex items-center justify-between pb-3.5 mb-2 border-b border-neutral-100">
                <h3 className="font-bold text-sm text-[#1B1C1A]">{t("categoriesTitle")}</h3>
                <span className="px-2.5 py-0.5 rounded-full bg-[#F5F3F0] text-[11px] font-semibold text-neutral-600">
                  {t("topicsCount", { count: totalTopics })}
                </span>
              </div>

              {/* Categories Navigation */}
              <div className="space-y-1.5" role="tablist" aria-label="FAQ Categories">
                {categories.map((cat) => {
                  const isActive = !cleanQuery && activeCategorySlug === cat.slug;
                  const IconComponent = CATEGORY_ICON_MAP[cat.iconName] ?? HelpCircle;

                  return (
                    <button
                      key={cat.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => {
                        setActiveCategorySlug(cat.slug);
                        if (cleanQuery && onClearSearch) {
                          onClearSearch();
                        }
                      }}
                      className={cn(
                        "w-full rounded-[12px] px-3.5 py-3 flex items-center justify-between text-left transition-all cursor-pointer font-medium text-xs sm:text-[13px]",
                        isActive
                          ? "bg-[#FD640F] text-white shadow-sm font-semibold"
                          : "text-neutral-700 hover:bg-[#F8F7F5] hover:text-[#FD640F]",
                      )}
                    >
                      <div className="flex items-center gap-2.5 min-w-0 mr-2">
                        <IconComponent
                          className={cn(
                            "size-4 shrink-0 transition-colors",
                            isActive ? "text-white" : "text-neutral-400 group-hover:text-[#FD640F]",
                          )}
                          aria-hidden="true"
                        />
                        <span className="truncate">{cat.title}</span>
                      </div>
                      <span
                        className={cn(
                          "px-2 py-0.5 rounded-full text-[11px] font-semibold shrink-0 transition-colors",
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-neutral-100 text-neutral-500",
                        )}
                      >
                        {cat.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Sidebar Quick Policy Notice */}
              <div className="rounded-[12px] bg-[#FAF8F5] p-3.5 border border-neutral-200/60 mt-4 flex items-start gap-2.5 text-xs text-neutral-600 leading-normal">
                <CheckCircle2 className="size-4 text-[#FD640F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{t("sidebarNotice")}</span>
              </div>
            </div>
          </div>

          {/* Right Column (8 Cols): FAQ Accordion Stack */}
          <div className="lg:col-span-8 space-y-4">
            {/* Top Category Header Card */}
            <div className="rounded-[16px] bg-white p-6 sm:p-7 border border-neutral-200/80 shadow-[0px_4px_20px_rgba(0,0,0,0.03)] font-plus-jakarta-sans">
              <div className="flex items-center justify-between gap-4 flex-wrap">
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FFDBCD] text-[#A53C00] text-[11px] font-bold uppercase tracking-[1.5px]">
                  <FolderOpen className="size-3.5" aria-hidden="true" />
                  <span>{t("categoryViewBadge")}</span>
                </div>
                <span className="text-xs font-semibold text-neutral-500">
                  {t("questionsListed", { count: displayedFaqs.length })}
                </span>
              </div>

              <h3 className="font-manrope text-xl sm:text-2xl font-bold text-[#1B1C1A] mt-3 tracking-tight">
                {cleanQuery
                  ? t("searchResultHeading", { query: searchQuery })
                  : activeCategory.title}
              </h3>
              <p className="text-xs sm:text-sm text-neutral-600 mt-1 leading-relaxed">
                {cleanQuery
                  ? `Showing all matching questions across all 8 topic categories.`
                  : activeCategory.description}
              </p>
            </div>

            {/* Questions Accordion List */}
            {displayedFaqs.length > 0 ? (
              <div className="space-y-3">
                {displayedFaqs.map((faq) => {
                  const isOpen = openFaqIds.has(faq.id);
                  const buttonId = `faq-btn-${faq.id}-${fallbackId}`;
                  const contentId = `faq-panel-${faq.id}-${fallbackId}`;

                  return (
                    <div
                      key={faq.id}
                      className={cn(
                        "rounded-[16px] bg-white p-5 sm:p-6 border transition-all shadow-[0px_2px_8px_rgba(0,0,0,0.02)]",
                        isOpen
                          ? "border-neutral-300 ring-1 ring-neutral-200/50"
                          : "border-neutral-200/80 hover:border-neutral-300",
                      )}
                    >
                      {/* Accordion Trigger */}
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={contentId}
                        onClick={() => toggleFaq(faq.id)}
                        className="w-full flex items-center justify-between text-left cursor-pointer gap-4 group"
                      >
                        <span className="font-manrope text-base sm:text-lg font-bold text-[#1B1C1A] group-hover:text-[#FD640F] transition-colors leading-snug">
                          {faq.question}
                        </span>
                        <div
                          className={cn(
                            "size-8 rounded-full flex items-center justify-center shrink-0 transition-all",
                            isOpen
                              ? "bg-[#FD640F] text-white"
                              : "bg-[#F5F3F0] text-neutral-600 group-hover:bg-[#FD640F] group-hover:text-white",
                          )}
                          aria-hidden="true"
                        >
                          {isOpen ? <Minus className="size-4" /> : <Plus className="size-4" />}
                        </div>
                      </button>

                      {/* Accordion Content */}
                      {isOpen && (
                        <div
                          id={contentId}
                          role="region"
                          aria-labelledby={buttonId}
                          className="pt-4 mt-4 border-t border-neutral-100 text-xs sm:text-sm text-neutral-600 leading-relaxed font-plus-jakarta-sans animate-in fade-in-50 duration-150"
                        >
                          <p>{faq.answer}</p>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            ) : (
              /* No Results State */
              <div className="rounded-[16px] bg-white p-8 sm:p-12 text-center border border-neutral-200/80 font-plus-jakarta-sans">
                <div className="size-12 rounded-full bg-[#FFDBCD] text-[#FD640F] flex items-center justify-center mx-auto mb-3">
                  <HelpCircle className="size-6" aria-hidden="true" />
                </div>
                <h4 className="font-manrope text-lg font-bold text-[#1B1C1A]">
                  {t("noResultsTitle")}
                </h4>
                <p className="text-xs sm:text-sm text-neutral-500 mt-1 max-w-sm mx-auto">
                  {t("noResultsDesc")}
                </p>
                {cleanQuery && onClearSearch && (
                  <button
                    type="button"
                    onClick={onClearSearch}
                    className="mt-4 px-4 py-2 rounded-[8px] bg-[#FD640F] text-white text-xs font-semibold hover:bg-[#e05609] transition-all cursor-pointer"
                  >
                    Clear Search
                  </button>
                )}
              </div>
            )}

            {/* Bottom Draft Content Notice */}
            <div className="rounded-[16px] bg-white/70 border border-neutral-200/70 p-4 sm:p-5 flex items-start gap-3.5 font-plus-jakarta-sans">
              <div className="size-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 shrink-0 mt-0.5">
                <ShieldAlert className="size-4" aria-hidden="true" />
              </div>
              <div>
                <p className="font-bold text-xs sm:text-sm text-[#1B1C1A]">
                  {t("draftNoticeTitle")}
                </p>
                <p className="text-xs text-neutral-500 mt-0.5 leading-relaxed">
                  {t("draftNoticeDesc")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}

