"use client";

import { ChevronDown, FileDown, FolderGit2, PlayCircle } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import type { CourseModuleDto } from "@/features/courses/types";
import { cn } from "@/lib/utils/cn";

export interface CourseModulesAccordionProps {
  modules?: CourseModuleDto[];
  totalModules?: string | number;
  totalClasses?: string | number;
  totalProjects?: string | number;
  totalResources?: string | number;
  className?: string;
}

const DEFAULT_MODULES: CourseModuleDto[] = [
  {
    number: "01",
    title: "Google Ads Foundation & AI Integration",
    classesCount: 10,
    projectsCount: 2,
    resourcesCount: 6,
    topics: [
      "Understanding Google Ads Auction & Bidding System",
      "Account Setup, Structure & Quality Score Optimization",
      "Keyword Research with AI & Negative Keyword Funnels",
      "Search Campaign Creation & Ad Copy Frameworks",
      "Responsive Search Ads & AI Asset Optimization",
    ],
  },
  {
    number: "02",
    title: "Conversion Tracking, GTM & Shopping Ads",
    classesCount: 9,
    projectsCount: 2,
    resourcesCount: 5,
    topics: [
      "Google Tag Manager (GTM) Container Setup",
      "Enhanced Conversion Tracking & Data Layer",
      "Google Merchant Center & Product Feed Approval",
      "Performance Max (PMax) Campaigns from Scratch",
    ],
  },
  {
    number: "03",
    title: "Advanced Google Ads & Analytics",
    classesCount: 6,
    projectsCount: 2,
    resourcesCount: 4,
    topics: [
      "GA4 Property Setup & Custom Event Tracking",
      "Audience Segmentation & Remarketing Funnels",
      "Attribution Models & Budget Scaling Strategies",
    ],
  },
  {
    number: "04",
    title: "Shopify Store Customization & SEO Optimization",
    classesCount: 11,
    projectsCount: 2,
    resourcesCount: 6,
    topics: [
      "Shopify Store Architecture for High Conversions",
      "On-Page SEO & Product Schema Markup",
      "Technical SEO & Core Web Vitals Auditing",
    ],
  },
  {
    number: "05",
    title: "Advanced Shopify SEO & Analytics",
    classesCount: 5,
    projectsCount: 2,
    resourcesCount: 2,
    topics: [
      "Server-Side Tracking for Shopify with Stape & Cloudflare",
      "Meta Pixel & CAPI Deduplication Setup",
      "E-Commerce Analytics Dashboards with Looker Studio",
    ],
  },
  {
    number: "06",
    title: "Integration & Final Exam",
    classesCount: 1,
    projectsCount: 1,
    resourcesCount: 1,
    topics: [
      "Live Capstone Client Project Submission",
      "Portfolio Review & Certification Final Exam",
    ],
  },
];

export function CourseModulesAccordion({
  modules = DEFAULT_MODULES,
  totalModules = 6,
  totalClasses = 32,
  totalProjects = 11,
  totalResources = 23,
  className,
}: CourseModulesAccordionProps) {
  const t = useTranslations("courseDetails");
  const [openIndex, setOpenIndex] = useState<number | null>(0); // First module open by default

  const toggleModule = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className={cn("flex flex-col font-plus-jakarta-sans", className)}>
      {/* Section Header */}
      <div>
        <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-neutral-900">
          {t("curriculumHeading", { modules: totalModules, classes: totalClasses })}
        </h2>
        <p className="mt-1 text-sm text-neutral-500 font-medium">
          {t("curriculumSubtitle", { projects: totalProjects, resources: totalResources })}
        </p>
      </div>

      {/* Accordion List */}
      <div className="mt-6 flex flex-col gap-3">
        {modules.map((mod, idx) => {
          const isOpen = openIndex === idx;

          // Resolve topics with fallback to default modules if not provided
          const fallbackTopics =
            DEFAULT_MODULES.find((m) => m.number === mod.number)?.topics ?? [
              `Core principles & advanced frameworks in ${mod.title}`,
              `Hands-on practical walkthrough & live implementation`,
              `AI prompt engineering & workflow automation tools`,
              `Real-world client project execution & checklist audit`,
            ];
          const displayTopics =
            mod.topics && mod.topics.length > 0
              ? mod.topics
              : mod.lessons?.map((lesson) => lesson.title) ?? fallbackTopics;

          return (
            <div
              key={mod.number}
              className="overflow-hidden rounded-[14px] bg-[#F2F0ED] transition-colors"
            >
              {/* Accordion Trigger Header */}
              <button
                type="button"
                onClick={() => toggleModule(idx)}
                aria-expanded={isOpen}
                className="group flex w-full cursor-pointer items-center justify-between p-4 sm:p-5 text-left focus-visible:outline-none"
              >
                <div className="flex items-center gap-3.5 sm:gap-4 min-w-0">
                  {/* Number Badge (01, 02...) */}
                  <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-[8px] bg-neutral-900 text-sm font-bold text-white shadow-xs">
                    {mod.number}
                  </div>

                  {/* Title & Metadata */}
                  <div className="min-w-0">
                    <h3 className="font-manrope text-sm sm:text-base font-bold text-neutral-900 group-hover:text-brand-action transition-colors">
                      {mod.title}
                    </h3>
                    <p className="mt-0.5 text-xs text-neutral-500 font-medium">
                      {t("classesCount", { count: mod.classesCount })} •{" "}
                      {t("projectsCount", { count: mod.projectsCount })} •{" "}
                      {t("resourcesCount", { count: mod.resourcesCount })}
                    </p>
                  </div>
                </div>

                {/* Chevron Toggle Indicator */}
                <div className="ml-3 flex size-8 shrink-0 items-center justify-center rounded-full text-neutral-600 transition-transform duration-200">
                  <ChevronDown
                    className={cn(
                      "size-4.5 transition-transform duration-200",
                      isOpen && "rotate-180 text-brand-action",
                    )}
                    aria-hidden="true"
                  />
                </div>
              </button>

              {/* Accordion Expandable Topics with Smooth Transition */}
              <div
                className={cn(
                  "grid transition-all duration-300 ease-in-out",
                  isOpen
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0 pointer-events-none",
                )}
              >
                <div className="overflow-hidden">
                  <div className="border-t border-neutral-300/60 bg-white/50 px-4 sm:px-6 py-4">
                    <div className="flex flex-col gap-2">
                      {displayTopics.map((topic, topicIdx) => {
                        const isProject = topic.toLowerCase().includes("project");
                        return (
                          <div
                            key={topicIdx}
                            className="flex items-center justify-between gap-3 rounded-[8px] bg-white/80 px-3.5 py-2.5 text-xs sm:text-sm text-neutral-800 border border-neutral-200/60 shadow-xs transition-colors hover:bg-white"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              {isProject ? (
                                <FolderGit2 className="size-4 text-[#FD640F] shrink-0" />
                              ) : (
                                <PlayCircle className="size-4 text-neutral-500 shrink-0" />
                              )}
                              <span className="font-medium text-neutral-800 truncate">
                                {topic}
                              </span>
                            </div>
                            {isProject && (
                              <span className="rounded-full bg-[#FD640F]/10 px-2 py-0.5 text-[10px] font-bold text-[#FD640F] shrink-0">
                                Project
                              </span>
                            )}
                          </div>
                        );
                      })}
                    </div>

                    {/* Summary Bar */}
                    <div className="mt-3.5 flex flex-wrap items-center justify-between border-t border-neutral-200/80 pt-3 text-[11px] font-semibold text-neutral-500">
                      <div className="flex items-center gap-1.5">
                        <FolderGit2 className="size-3.5 text-[#FD640F]" />
                        <span>{mod.projectsCount} Hands-on Projects</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <FileDown className="size-3.5 text-neutral-600" />
                        <span>{mod.resourcesCount} Downloadable Resources</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

