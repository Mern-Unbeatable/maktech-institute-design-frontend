"use client";

import {
  Award,
  Check,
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

import { cn } from "@/lib/utils/cn";

import type {
  StudentCourseModuleDto,
  StudentLearningItemDto,
} from "../types";

export interface StudentModulesAccordionProps {
  modules: StudentCourseModuleDto[];
  activeItemId?: string;
  onSelectItem?: (item: StudentLearningItemDto, module: StudentCourseModuleDto) => void;
  compact?: boolean;
  className?: string;
}

export function StudentModulesAccordion({
  modules,
  activeItemId,
  onSelectItem,
  compact = false,
  className,
}: StudentModulesAccordionProps) {
  const t = useTranslations("studentLearning");

  // Track expanded state of modules (Module 01 or module containing activeItemId expanded by default)
  const [expandedModules, setExpandedModules] = useState<Record<string, boolean>>(() => {
    const initial: Record<string, boolean> = { "module-01": true };
    if (activeItemId) {
      for (const mod of modules) {
        if (mod.items?.some((item) => item.id === activeItemId)) {
          initial[mod.id] = true;
          break;
        }
      }
    }
    return initial;
  });

  const toggleModule = (id: string) => {
    setExpandedModules((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const renderItemIcon = (item: StudentLearningItemDto) => {
    const sizeClasses = compact ? "size-8 sm:size-9" : "size-9 sm:size-10";
    const iconClasses = compact ? "size-4" : "size-5";

    switch (item.type) {
      case "live_class":
      case "recording":
        return (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-[8px] border border-red-500/20 bg-red-600/10 text-red-600",
              sizeClasses,
            )}
          >
            <Radio className={iconClasses} />
          </div>
        );
      case "resources":
        return (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-[8px] border border-amber-500/20 bg-amber-500/10 text-amber-700",
              sizeClasses,
            )}
          >
            <FileText className={iconClasses} />
          </div>
        );
      case "assignment":
        return (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-[8px] border border-blue-500/20 bg-blue-500/10 text-blue-600",
              sizeClasses,
            )}
          >
            <FolderGit2 className={iconClasses} />
          </div>
        );
      case "quiz":
        return (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-[8px] border border-purple-500/20 bg-purple-500/10 text-purple-600",
              sizeClasses,
            )}
          >
            <Award className={iconClasses} />
          </div>
        );
      default:
        return (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-[8px] bg-neutral-200 text-neutral-700",
              sizeClasses,
            )}
          >
            <FileText className={iconClasses} />
          </div>
        );
    }
  };

  const renderItemActions = (item: StudentLearningItemDto, module: StudentCourseModuleDto) => {
    const handleAction = () => {
      if (onSelectItem) {
        onSelectItem(item, module);
      }
    };

    switch (item.actionType) {
      case "recording":
        if (compact) {
          if (activeItemId === item.id) {
            return (
              <div className="flex items-center gap-1.5 rounded-full bg-[#FD640F]/15 px-2.5 py-1 text-[11px] font-semibold text-[#FD640F]">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#FD640F] opacity-75"></span>
                  <span className="relative inline-flex size-2 rounded-full bg-[#FD640F]"></span>
                </span>
                <span>{t("player.nowPlaying")}</span>
              </div>
            );
          }
          return (
            <div className="flex size-7 items-center justify-center rounded-full text-neutral-400 transition-colors group-hover/item:bg-[#FD640F] group-hover/item:text-white">
              <Play className="ml-0.5 size-3 fill-current" />
            </div>
          );
        }

        return (
          <button
            type="button"
            onClick={handleAction}
            className="inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-[8px] bg-[#121212] px-5 py-2.5 text-sm font-medium text-white transition-all hover:bg-[#FD640F] active:scale-98 sm:text-base"
          >
            <span>{t("actions.classRecording")}</span>
            <div className="flex size-4 sm:size-5 items-center justify-center rounded-full bg-white/20">
              <Play className="ml-0.5 size-2.5 sm:size-3 fill-white text-white" />
            </div>
          </button>
        );
      case "join_live":
        return (
          <button
            type="button"
            onClick={handleAction}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#FD640F] font-medium text-white shadow-xs transition-all hover:bg-[#e05508] active:scale-98",
              compact
                ? "px-3.5 py-1.5 text-xs sm:text-sm"
                : "gap-2.5 px-5 py-2.5 text-sm sm:text-base",
            )}
          >
            <span>{t("actions.joinClass")}</span>
            <div className="flex size-4 sm:size-5 items-center justify-center rounded-full bg-white/25">
              <Play className="ml-0.5 size-2.5 sm:size-3 fill-white text-white" />
            </div>
          </button>
        );
      case "submit":
        if (compact) {
          if (activeItemId === item.id) {
            return (
              <div className="flex items-center gap-1 rounded-full bg-[#FD640F]/15 px-2.5 py-1 font-manrope text-[11px] font-semibold text-[#FD640F] sm:text-xs">
                <span>{t("actions.submitYourAssignment")}</span>
                <ChevronRight className="size-3" />
              </div>
            );
          }
          return (
            <div className="flex items-center gap-1 font-manrope text-[11px] font-semibold text-neutral-500 transition-colors group-hover/item:text-[#FD640F] sm:text-xs">
              <span>{t("actions.submitYourAssignment")}</span>
              <ChevronRight className="size-3" />
            </div>
          );
        }

        return (
          <div className="flex items-center gap-1 font-manrope text-xs font-semibold text-[#FD640F] transition-colors hover:text-[#e05508] sm:text-sm">
            <span>{t("actions.submitYourAssignment")}</span>
            <ChevronRight className="size-3.5" />
          </div>
        );
      case "start_quiz":
        return (
          <button
            type="button"
            onClick={handleAction}
            className={cn(
              "inline-flex cursor-pointer items-center justify-center gap-2 rounded-[8px] bg-[#121212] font-medium text-white transition-all hover:bg-[#FD640F] active:scale-98",
              compact
                ? "px-3.5 py-1.5 text-xs sm:text-sm"
                : "gap-2.5 px-5 py-2.5 text-sm sm:text-base",
            )}
          >
            <span>{t("actions.startNow")}</span>
            <div className="flex size-4 sm:size-5 items-center justify-center rounded-full bg-white/20">
              <Play className="ml-0.5 size-2.5 sm:size-3 fill-white text-white" />
            </div>
          </button>
        );
      case "resources_actions":
        return (
          <div className="flex items-center gap-1.5 sm:gap-2">
            <button
              type="button"
              aria-label={t("actions.viewResource")}
              onClick={handleAction}
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-[8px] bg-[#D9D9D9] text-neutral-800 transition-colors hover:bg-neutral-300 hover:text-black",
                compact ? "size-8 sm:size-9" : "size-10 sm:size-11",
              )}
            >
              <Eye className={compact ? "size-4" : "size-5"} />
            </button>
            <button
              type="button"
              aria-label={t("actions.downloadResource")}
              onClick={handleAction}
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-[8px] bg-[#D9D9D9] text-neutral-800 transition-colors hover:bg-neutral-300 hover:text-black",
                compact ? "size-8 sm:size-9" : "size-10 sm:size-11",
              )}
            >
              <Download className={compact ? "size-4" : "size-5"} />
            </button>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className={cn("flex w-full min-w-0 flex-col gap-4 overflow-x-hidden sm:gap-5", className)}>
      {modules.map((module) => {
        const isExpanded = !!expandedModules[module.id];

        return isExpanded ? (
          /* Expanded Module View */
          <div
            key={module.id}
            className={cn(
              "flex w-full min-w-0 flex-col overflow-hidden border border-[#E6E9EE] bg-[#F3F0EC] shadow-xs transition-all",
              compact
                ? "gap-3.5 rounded-[16px] p-3.5 sm:p-4"
                : "gap-5 rounded-[22px] p-5 sm:p-6",
            )}
          >
            {/* Module Header Bar */}
            <button
              type="button"
              onClick={() => toggleModule(module.id)}
              className={cn(
                "flex w-full min-w-0 cursor-pointer items-center justify-between border-b border-[#DEDEDE] text-left",
                compact ? "pb-3" : "pb-5",
              )}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4 pr-2">
                <div
                  className={cn(
                    "flex shrink-0 items-center justify-center rounded-[12px] bg-[#121417] font-inter font-bold text-white",
                    compact ? "size-9 sm:size-10 text-sm" : "size-11 sm:size-12 text-base",
                  )}
                >
                  {module.number}
                </div>
                <div className="flex min-w-0 flex-1 flex-col">
                  <h2
                    className={cn(
                      "font-manrope font-semibold text-[#101828] truncate",
                      compact ? "text-sm sm:text-base" : "text-base sm:text-lg",
                    )}
                  >
                    {module.title}
                  </h2>
                  <div className="font-plus-jakarta-sans mt-0.5 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-neutral-600">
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

              <div className="flex shrink-0 items-center justify-center text-neutral-400 transition-colors hover:text-neutral-800">
                <ChevronUp className="size-5" />
              </div>
            </button>

            {/* Items List Inside Expanded Module */}
            <div className={cn("flex w-full min-w-0 flex-col", compact ? "gap-3" : "gap-5")}>
              {module.items && module.items.length > 0 ? (
                module.items.map((item) => {
                  const isActive = activeItemId === item.id;

                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (compact || item.actionType === "recording" || item.type === "live_class") {
                          if (onSelectItem) {
                            onSelectItem(item, module);
                          }
                        }
                      }}
                      className={cn(
                        "group/item flex w-full min-w-0 border-b border-[#DEDEDE] pb-3.5 last:border-b-0 last:pb-0 transition-all",
                        compact
                          ? "cursor-pointer items-center justify-between gap-3 rounded-[12px] p-2.5 hover:bg-neutral-100/80 active:scale-[0.99]"
                          : "flex-col justify-between gap-4 lg:flex-row lg:items-center",
                        isActive && compact && "bg-orange-500/10 ring-1 ring-[#FD640F]/40 hover:bg-orange-500/15",
                      )}
                    >
                      {/* Left: Status Icon + Badges + Title */}
                      <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3.5">
                        {/* Completed Checkmark */}
                        <div
                          className={cn(
                            "mt-0.5 flex size-5 sm:size-6 shrink-0 items-center justify-center rounded-full",
                            item.completed
                              ? "bg-[#009E1D] text-white"
                              : "border border-neutral-300 bg-white text-transparent",
                          )}
                        >
                          <Check className="size-3 sm:size-3.5 stroke-[3]" />
                        </div>

                        {/* Content Type Graphic Icon */}
                        <div className="shrink-0">{renderItemIcon(item)}</div>

                        {/* Detail Info */}
                        <div className="flex min-w-0 flex-1 flex-col gap-1 overflow-hidden">
                          {/* Badges Row */}
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-[4px] bg-[#FD640F]/20 px-2 py-0.5 font-manrope text-[11px] font-semibold text-neutral-900 sm:text-xs shrink-0">
                              {t(`badges.${item.badgeLabelKey}`)}
                            </span>
                            <span className="rounded-[4px] bg-[#292522] px-2 py-0.5 font-manrope text-[11px] font-medium text-white sm:text-xs shrink-0">
                              {item.dateText}
                            </span>
                          </div>

                          {/* Item Title */}
                          <h3
                            className={cn(
                              "font-manrope font-semibold text-[#101828] break-words",
                              compact ? "text-xs sm:text-sm line-clamp-2" : "text-base sm:text-lg",
                              isActive && "text-[#FD640F]",
                            )}
                          >
                            {item.title}
                          </h3>
                        </div>
                      </div>

                      {/* Right: Action Button or Icon Set */}
                      <div
                        className={cn(
                          "shrink-0",
                          compact ? "flex items-center" : "pl-9 lg:pl-0",
                        )}
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                      >
                        {renderItemActions(item, module)}
                      </div>
                    </div>
                  );
                })
              ) : (
                <div className="py-3 text-center font-plus-jakarta-sans text-xs text-neutral-500">
                  {t("noClasses")}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Collapsed Module View */
          <button
            key={module.id}
            type="button"
            onClick={() => toggleModule(module.id)}
            className={cn(
              "flex w-full min-w-0 cursor-pointer items-center justify-between border border-[#E6E9EE] bg-[#F3F0EC] text-left shadow-xs transition-colors hover:border-neutral-300",
              compact
                ? "rounded-[16px] p-3.5 sm:p-4"
                : "rounded-[22px] p-5 sm:p-6",
            )}
          >
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4 pr-2">
              <div
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-[12px] bg-[#F8F1E8] font-inter font-bold text-[#101828]",
                  compact ? "size-9 sm:size-10 text-sm" : "size-11 sm:size-12 text-base",
                )}
              >
                {module.number}
              </div>
              <div className="flex min-w-0 flex-1 flex-col">
                <h2
                  className={cn(
                    "font-manrope font-semibold text-[#101828] truncate",
                    compact ? "text-sm sm:text-base" : "text-base sm:text-lg",
                  )}
                >
                  {module.title}
                </h2>
                <div className="font-plus-jakarta-sans mt-0.5 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs text-neutral-600">
                  <span>{t("meta.classes", { count: module.classesCount })}</span>
                  <span>•</span>
                  <span>{t("meta.projects", { count: module.projectsCount })}</span>
                  <span>•</span>
                  <span>{t("meta.resources", { count: module.resourcesCount })}</span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-center text-neutral-400 transition-colors hover:text-neutral-800">
              <ChevronRight className="size-5" />
            </div>
          </button>
        );
      })}
    </div>
  );
}
