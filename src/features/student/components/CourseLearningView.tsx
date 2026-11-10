"use client";

import {
  Award,
  Check,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  Download,
  Eye,
  FileText,
  FolderGit2,
  Play,
  Radio,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { StudentCourseLearningDetailsDto, StudentLearningItemDto } from "../types";

export interface CourseLearningViewProps {
  data: StudentCourseLearningDetailsDto;
  className?: string;
}

export function CourseLearningView({ data, className }: CourseLearningViewProps) {
  const t = useTranslations("studentLearning");

  // Track expanded state of modules (Module 01 expanded by default as in Figma)
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>({
    "module-01": true,
  });

  const toggleModule = (id: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderItemIcon = (item: StudentLearningItemDto) => {
    switch (item.type) {
      case "live_class":
      case "recording":
        return (
          <div className="flex items-center gap-2">
            <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-[8px] bg-red-600/10 text-red-600 border border-red-500/20">
              <Radio className="size-5" />
            </div>
          </div>
        );
      case "resources":
        return (
          <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-[8px] bg-amber-500/10 text-amber-700 border border-amber-500/20">
            <FileText className="size-5" />
          </div>
        );
      case "assignment":
        return (
          <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-[8px] bg-blue-500/10 text-blue-600 border border-blue-500/20">
            <FolderGit2 className="size-5" />
          </div>
        );
      case "quiz":
        return (
          <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-[8px] bg-purple-500/10 text-purple-600 border border-purple-500/20">
            <Award className="size-5" />
          </div>
        );
      default:
        return (
          <div className="flex size-9 sm:size-10 shrink-0 items-center justify-center rounded-[8px] bg-neutral-200 text-neutral-700">
            <FileText className="size-5" />
          </div>
        );
    }
  };

  const renderItemActions = (item: StudentLearningItemDto) => {
    switch (item.actionType) {
      case "recording":
        return (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#121212] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#FD640F] active:scale-98 sm:text-base"
          >
            <span>{t("actions.classRecording")}</span>
            <div className="flex size-5 items-center justify-center rounded-full bg-white/20">
              <Play className="size-3 fill-white text-white ml-0.5" />
            </div>
          </button>
        );
      case "join_live":
        return (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#FD640F] px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-all hover:bg-[#e05508] active:scale-98 sm:text-base"
          >
            <span>{t("actions.joinClass")}</span>
            <div className="flex size-5 items-center justify-center rounded-full bg-white/25">
              <Play className="size-3 fill-white text-white ml-0.5" />
            </div>
          </button>
        );
      case "submit":
        return (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] px-6 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#FD640F] active:scale-98 sm:text-base"
          >
            <span>{t("actions.submit")}</span>
          </button>
        );
      case "start_quiz":
        return (
          <button
            type="button"
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#121212] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#FD640F] active:scale-98 sm:text-base"
          >
            <span>{t("actions.startNow")}</span>
            <div className="flex size-5 items-center justify-center rounded-full bg-white/20">
              <Play className="size-3 fill-white text-white ml-0.5" />
            </div>
          </button>
        );
      case "resources_actions":
        return (
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t("actions.viewResource")}
              className="flex size-10 sm:size-11 cursor-pointer items-center justify-center rounded-[8px] bg-[#D9D9D9] text-neutral-800 transition-colors hover:bg-neutral-300 hover:text-black"
            >
              <Eye className="size-5" />
            </button>
            <button
              type="button"
              aria-label={t("actions.downloadResource")}
              className="flex size-10 sm:size-11 cursor-pointer items-center justify-center rounded-[8px] bg-[#D9D9D9] text-neutral-800 transition-colors hover:bg-neutral-300 hover:text-black"
            >
              <Download className="size-5" />
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn("flex w-full flex-col gap-6", className)}>
      {/* 1. Top Navigation: Back to Courses */}
      <div>
        <Link
          href="/student/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 transition-colors hover:text-[#FD640F]"
        >
          <ChevronLeft className="size-4" />
          <span className="font-manrope">{t("back")}</span>
        </Link>
      </div>

      {/* 2. Course Outline Stats Header */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-manrope text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
          {t("summaryHeading", { modules: data.modulesCount, classes: data.classesCount })}
        </h1>
        <p className="font-manrope text-sm font-normal text-neutral-600 sm:text-base lg:text-lg">
          {t("summaryMeta", { projects: data.projectsCount, resources: data.resourcesCount })}
        </p>
      </div>

      {/* 3. Modules Stack (Accordion Cards) */}
      <div className="flex flex-col gap-5">
        {data.modules.map((module) => {
          const isExpanded = !!expandedModules[module.id];

          return isExpanded ? (
            /* Expanded Module View (Matching Module 01 in Figma) */
            <div
              key={module.id}
              className="flex flex-col gap-5 rounded-[22px] border border-[#E6E9EE] bg-[#F3F0EC] p-5 shadow-xs transition-all sm:p-6"
            >
              {/* Module Header Bar */}
              <button
                type="button"
                onClick={() => toggleModule(module.id)}
                className="flex w-full cursor-pointer items-center justify-between border-b border-[#DEDEDE] pb-5 text-left"
              >
                <div className="flex items-center gap-4">
                  <div className="flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#121417] font-inter text-base font-bold text-white">
                    {module.number}
                  </div>
                  <div className="flex flex-col">
                    <h2 className="font-manrope text-base font-semibold text-[#101828] sm:text-lg">
                      {module.title}
                    </h2>
                    <div className="font-plus-jakarta-sans mt-0.5 flex flex-wrap items-center gap-2 text-xs text-neutral-600 sm:text-sm">
                      <span>{t("meta.classes", { count: module.classesCount })}</span>
                      <span>•</span>
                      <span>{t("meta.projects", { count: module.projectsCount })}</span>
                      <span>•</span>
                      <span>{t("meta.resources", { count: module.resourcesCount })}</span>
                      {module.quizCount && (
                        <>
                          <span>•</span>
                          <span>{t("meta.quiz", { count: module.quizCount })}</span>
                        </>
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-white/70 text-neutral-600 hover:text-neutral-900">
                  <ChevronUp className="size-4" />
                </div>
              </button>

              {/* Items List Inside Expanded Module */}
              <div className="flex flex-col gap-5">
                {module.items && module.items.length > 0 ? (
                  module.items.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-col justify-between gap-4 border-b border-[#DEDEDE] pb-5 last:border-b-0 last:pb-0 lg:flex-row lg:items-center"
                    >
                      {/* Left: Status Icon + Badges + Title */}
                      <div className="flex items-start gap-3 sm:gap-4">
                        {/* Completed Checkmark */}
                        <div
                          className={cn(
                            "mt-1 flex size-6 shrink-0 items-center justify-center rounded-full",
                            item.completed
                              ? "bg-[#009E1D] text-white"
                              : "border border-neutral-300 bg-white text-transparent",
                          )}
                        >
                          <Check className="size-3.5 stroke-[3]" />
                        </div>

                        {/* Content Type Graphic Icon */}
                        <div className="shrink-0">{renderItemIcon(item)}</div>

                        {/* Detail Info */}
                        <div className="flex flex-col gap-1.5">
                          {/* Badges Row */}
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-[4px] bg-[#FD640F]/20 px-2.5 py-1 font-manrope text-xs font-semibold text-neutral-900">
                              {t(`badges.${item.badgeLabelKey}`)}
                            </span>
                            <span className="rounded-[4px] bg-[#292522] px-2.5 py-1 font-manrope text-xs font-medium text-white">
                              {item.dateText}
                            </span>
                          </div>

                          {/* Item Title */}
                          <h3 className="font-manrope text-base font-semibold text-[#101828] sm:text-lg">
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Right: Action Button or Icon Set */}
                      <div className="shrink-0 pl-9 lg:pl-0">{renderItemActions(item)}</div>
                    </div>
                  ))
                ) : (
                  <div className="py-4 text-center text-xs text-neutral-500">
                    No classes available for this module yet.
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Collapsed Module View (Matching Modules 02-06 in Figma) */
            <button
              key={module.id}
              type="button"
              onClick={() => toggleModule(module.id)}
              className="flex w-full cursor-pointer items-center justify-between rounded-[22px] border border-[#E6E9EE] bg-[#F3F0EC] p-5 text-left shadow-xs transition-colors hover:border-neutral-300 sm:p-6"
            >
              <div className="flex items-center gap-4">
                <div className="flex size-11 sm:size-12 shrink-0 items-center justify-center rounded-[14px] bg-[#F8F1E8] font-inter text-base font-bold text-[#101828]">
                  {module.number}
                </div>
                <div className="flex flex-col">
                  <h2 className="font-manrope text-base font-semibold text-[#101828] sm:text-lg">
                    {module.title}
                  </h2>
                  <div className="font-plus-jakarta-sans mt-0.5 flex flex-wrap items-center gap-2 text-xs text-neutral-600 sm:text-sm">
                    <span>{t("meta.classes", { count: module.classesCount })}</span>
                    <span>•</span>
                    <span>{t("meta.projects", { count: module.projectsCount })}</span>
                    <span>•</span>
                    <span>{t("meta.resources", { count: module.resourcesCount })}</span>
                  </div>
                </div>
              </div>

              <div className="flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-[#F3F4F6] text-neutral-600 transition-colors hover:text-neutral-900">
                <ChevronRight className="size-4" />
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

