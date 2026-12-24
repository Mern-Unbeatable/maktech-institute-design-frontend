"use client";

import {
  Award,
  BookOpen,
  Check,
  ChevronRight,
  ChevronUp,
  Download,
  Eye,
  FileText,
  FolderGit2,
  Lock,
  Play,
  Radio,
  Search,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useMemo, useState } from "react";

import { cn } from "@/lib/utils/cn";

import type {
  StudentCourseModuleDto,
  StudentLearningItemDto,
} from "../types";

export interface StudentModulesAccordionProps {
  modules: StudentCourseModuleDto[];
  activeItemId?: string;
  completedItemIds?: string[];
  unlockedItemIds?: string[];
  onSelectItem?: (item: StudentLearningItemDto, module: StudentCourseModuleDto) => void;
  compact?: boolean;
  className?: string;
}

export function StudentModulesAccordion({
  modules,
  activeItemId,
  completedItemIds,
  unlockedItemIds,
  onSelectItem,
  compact = false,
  className,
}: StudentModulesAccordionProps) {
  const t = useTranslations("studentLearning");
  const ts = useTranslations("studentLearning.sidebar");
  const tp = useTranslations("studentLearning.player");

  const [searchQuery, setSearchQuery] = useState("");

  // Single accordion: Only ONE module can be expanded at any time.
  const [prevActiveItemId, setPrevActiveItemId] = useState(activeItemId);
  const [expandedModuleId, setExpandedModuleId] = useState<string | null>(() => {
    if (activeItemId) {
      for (const mod of modules) {
        if (mod.items?.some((item) => item.id === activeItemId)) {
          return mod.id;
        }
      }
    }
    return modules[0]?.id || "module-01";
  });

  // When active item switches, auto-expand its parent module and collapse all others
  if (activeItemId !== prevActiveItemId) {
    setPrevActiveItemId(activeItemId);
    if (activeItemId) {
      for (const mod of modules) {
        if (mod.items?.some((item) => item.id === activeItemId)) {
          setExpandedModuleId(mod.id);
          break;
        }
      }
    }
  }

  const toggleModule = (id: string) => {
    // Once a module is opened, any other open module closes
    setExpandedModuleId((prev) => (prev === id ? null : id));
  };

  // Find active module for running module progress
  const activeModule = useMemo(() => {
    if (!activeItemId) return modules[0];
    for (const mod of modules) {
      if (mod.items?.some((item) => item.id === activeItemId)) {
        return mod;
      }
    }
    return modules[0];
  }, [modules, activeItemId]);

  const activeModuleCompletedCount = useMemo(() => {
    if (!activeModule?.items) return 0;
    return activeModule.items.filter((i) =>
      completedItemIds ? completedItemIds.includes(i.id) : i.completed,
    ).length;
  }, [activeModule, completedItemIds]);

  const activeModuleTotalCount = activeModule?.items?.length || 1;

  // Filter modules based on search query
  const filteredModules: StudentCourseModuleDto[] = useMemo(() => {
    if (!searchQuery.trim()) return modules;
    const q = searchQuery.toLowerCase();
    const result: StudentCourseModuleDto[] = [];
    for (const mod of modules) {
      const matchingItems = mod.items?.filter(
        (item) =>
          item.title.toLowerCase().includes(q) ||
          t(`badges.${item.badgeLabelKey}`).toLowerCase().includes(q),
      );
      const matchesModuleTitle = mod.title.toLowerCase().includes(q);
      if (matchesModuleTitle) {
        result.push(mod);
      } else if (matchingItems && matchingItems.length > 0) {
        result.push({
          ...mod,
          items: matchingItems,
        });
      }
    }
    return result;
  }, [modules, searchQuery, t]);

  const renderItemIcon = (item: StudentLearningItemDto) => {
    const sizeClasses = compact ? "size-7" : "size-9 sm:size-10";
    const iconClasses = compact ? "size-3.5" : "size-5";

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
      case "text_instruction":
        return (
          <div
            className={cn(
              "flex shrink-0 items-center justify-center rounded-[8px] border border-emerald-500/20 bg-emerald-500/10 text-emerald-600",
              sizeClasses,
            )}
          >
            <BookOpen className={iconClasses} />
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

  const renderItemActions = (
    item: StudentLearningItemDto,
    module: StudentCourseModuleDto,
    isUnlocked: boolean,
  ) => {
    if (!isUnlocked) {
      return (
        <div
          title={tp("watchToUnlock")}
          className="flex size-7 items-center justify-center rounded-full text-neutral-400"
        >
          <Lock className="size-3.5" />
        </div>
      );
    }

    const handleAction = () => {
      if (onSelectItem) {
        onSelectItem(item, module);
      }
    };

    switch (item.actionType) {
      case "recording":
        if (compact) {
          // Active state uses an inline "Now Playing" chip in the card meta row — not a side column
          if (activeItemId === item.id) {
            return null;
          }
          return (
            <div className="flex size-7 items-center justify-center rounded-full bg-white text-neutral-500 ring-1 ring-neutral-200 transition-colors group-hover/item:bg-[#FD640F] group-hover/item:text-white group-hover/item:ring-[#FD640F]">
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
      case "view_instructions":
        if (compact) {
          return null;
        }
        return (
          <div className="flex items-center gap-1 font-manrope text-xs font-semibold text-[#FD640F] transition-colors hover:text-[#e05508] sm:text-sm">
            <span>{t("actions.viewInstructions")}</span>
            <ChevronRight className="size-3.5" />
          </div>
        );
      case "submit":
        if (compact) {
          return null;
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
          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t("actions.viewResource")}
              onClick={handleAction}
              className={cn(
                "flex cursor-pointer items-center justify-center rounded-[8px] bg-[#D9D9D9] text-neutral-800 transition-colors hover:bg-neutral-300 hover:text-black",
                compact ? "size-8" : "size-10 sm:size-11",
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
                compact ? "size-8" : "size-10 sm:size-11",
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
      {/* Sidebar Header in Compact Classroom Mode */}
      {compact && (
        <div className="flex flex-col gap-3 rounded-[16px] border border-[#E6E9EE] bg-[#FAF8F5] p-3.5 sm:p-4">
          <div className="flex items-center justify-between gap-2">
            <span className="font-manrope text-xs font-bold text-neutral-800 sm:text-sm">
              {ts("runningModule", { number: activeModule?.number || "01" })}
            </span>
            <span className="font-mono text-xs font-semibold text-neutral-600">
              {activeModuleCompletedCount}/{activeModuleTotalCount}
            </span>
          </div>

          {/* Module Progress Bar */}
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200">
            <div
              className="h-full rounded-full bg-[#10B981] transition-all duration-300"
              style={{
                width: `${Math.min(100, Math.round((activeModuleCompletedCount / activeModuleTotalCount) * 100))}%`,
              }}
            />
          </div>

          {/* Search Lesson Input */}
          <div className="relative mt-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 size-3.5 -translate-y-1/2 text-neutral-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={ts("searchPlaceholder")}
              className="font-plus-jakarta-sans w-full rounded-[10px] border border-neutral-300 bg-white py-2 pl-9 pr-3 text-xs text-neutral-800 placeholder:text-neutral-400 focus:border-[#FD640F] focus:outline-none"
            />
          </div>
        </div>
      )}

      {filteredModules.map((module) => {
        // Only ONE module open at any time
        const isExpanded = expandedModuleId === module.id;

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
                      "font-manrope font-semibold text-[#101828] break-words line-clamp-2 sm:line-clamp-none",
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
            <div className={cn("flex w-full min-w-0 flex-col", compact ? "gap-2.5" : "gap-5")}>
              {module.items && module.items.length > 0 ? (
                module.items.map((item) => {
                  const isActive = activeItemId === item.id;
                  const isItemCompleted = completedItemIds
                    ? completedItemIds.includes(item.id)
                    : item.completed;
                  const isItemUnlocked = unlockedItemIds
                    ? unlockedItemIds.includes(item.id)
                    : true;

                  const actions = renderItemActions(item, module, isItemUnlocked);

                  return (
                    <div
                      key={item.id}
                      onClick={() => {
                        if (isItemUnlocked && onSelectItem) {
                          onSelectItem(item, module);
                        }
                      }}
                      className={cn(
                        "group/item w-full min-w-0 border-b border-[#DEDEDE] pb-3 last:border-b-0 last:pb-0 transition-all",
                        isItemUnlocked
                          ? "cursor-pointer"
                          : "cursor-not-allowed opacity-60",
                        compact
                          ? "flex flex-col gap-2 rounded-[12px] p-3 hover:bg-neutral-100/90 active:scale-[0.99]"
                          : "flex flex-col justify-between gap-4 lg:flex-row lg:items-center",
                        isActive &&
                          compact &&
                          "bg-orange-500/10 ring-1 ring-[#FD640F]/50 hover:bg-orange-500/15",
                      )}
                    >
                      {compact ? (
                        <>
                          {/* Row 1: status + type + badges (+ Now Playing when active) */}
                          <div className="flex w-full min-w-0 items-center gap-2">
                            <div
                              className={cn(
                                "flex size-5 shrink-0 items-center justify-center rounded-full",
                                isItemCompleted
                                  ? "bg-[#009E1D] text-white"
                                  : "border border-neutral-300 bg-white text-transparent",
                              )}
                            >
                              <Check className="size-3 stroke-[3]" />
                            </div>
                            <div className="shrink-0">{renderItemIcon(item)}</div>
                            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-1.5">
                              <span className="rounded-[4px] bg-[#FD640F]/20 px-2 py-0.5 font-manrope text-[11px] font-semibold text-neutral-900">
                                {t(`badges.${item.badgeLabelKey}`)}
                              </span>
                              <span className="rounded-[4px] bg-[#292522] px-2 py-0.5 font-manrope text-[11px] font-medium text-white">
                                {item.dateText}
                              </span>
                              {isActive && item.actionType === "recording" && (
                                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FD640F]/15 px-2.5 py-0.5 text-[11px] font-semibold text-[#FD640F]">
                                  <span className="relative flex size-1.5">
                                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-[#FD640F] opacity-75" />
                                    <span className="relative inline-flex size-1.5 rounded-full bg-[#FD640F]" />
                                  </span>
                                  {t("player.nowPlaying")}
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Row 2: title — always full card width */}
                          <h3
                            className={cn(
                              "w-full font-manrope text-sm font-semibold leading-snug text-[#101828] break-words",
                              isActive && "text-[#FD640F]",
                            )}
                          >
                            {item.title}
                          </h3>

                          {/* Row 3: actions (play / join / resources) — only if present */}
                          {actions && (
                            <div
                              className="flex w-full items-center justify-end"
                              onClick={(e) => {
                                e.stopPropagation();
                                if (isItemUnlocked && onSelectItem) {
                                  onSelectItem(item, module);
                                }
                              }}
                            >
                              {actions}
                            </div>
                          )}
                        </>
                      ) : (
                        <>
                          {/* Non-compact: Status + Badges + Title */}
                          <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:gap-3.5">
                            <div
                              className={cn(
                                "mt-0.5 flex size-5 sm:size-6 shrink-0 items-center justify-center rounded-full",
                                isItemCompleted
                                  ? "bg-[#009E1D] text-white"
                                  : "border border-neutral-300 bg-white text-transparent",
                              )}
                            >
                              <Check className="size-3 sm:size-3.5 stroke-[3]" />
                            </div>
                            <div className="shrink-0">{renderItemIcon(item)}</div>
                            <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                              <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-[4px] bg-[#FD640F]/20 px-2 py-0.5 font-manrope text-[11px] font-semibold text-neutral-900 sm:text-xs">
                                  {t(`badges.${item.badgeLabelKey}`)}
                                </span>
                                <span className="rounded-[4px] bg-[#292522] px-2 py-0.5 font-manrope text-[11px] font-medium text-white sm:text-xs">
                                  {item.dateText}
                                </span>
                              </div>
                              <h3 className="font-manrope text-base font-semibold text-[#101828] break-words sm:text-lg">
                                {item.title}
                              </h3>
                            </div>
                          </div>

                          <div
                            className="flex shrink-0 items-center pl-9 lg:pl-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              if (isItemUnlocked && onSelectItem) {
                                onSelectItem(item, module);
                              }
                            }}
                          >
                            {actions}
                          </div>
                        </>
                      )}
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
              "group flex w-full min-w-0 cursor-pointer items-center justify-between border border-[#E6E9EE] bg-[#F3F0EC] shadow-2xs transition-all hover:border-neutral-300 hover:bg-[#ebe7e2] active:scale-[0.99]",
              compact
                ? "rounded-[14px] p-3 sm:p-3.5"
                : "rounded-[18px] p-4 sm:p-5",
            )}
          >
            <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-4 pr-2">
              <div
                className={cn(
                  "flex shrink-0 items-center justify-center rounded-[10px] bg-[#FAF8F5] font-inter font-bold text-neutral-800 border border-neutral-300/60",
                  compact ? "size-8 sm:size-9 text-xs sm:text-sm" : "size-10 sm:size-11 text-sm sm:text-base",
                )}
              >
                {module.number}
              </div>
              <div className="flex min-w-0 flex-1 flex-col text-left">
                <h2
                  className={cn(
                    "font-manrope font-semibold text-[#101828] group-hover:text-[#FD640F] transition-colors truncate",
                    compact ? "text-xs sm:text-sm" : "text-sm sm:text-base",
                  )}
                >
                  {module.title}
                </h2>
                <div className="font-plus-jakarta-sans mt-0.5 flex flex-wrap items-center gap-1.5 sm:gap-2 text-[11px] sm:text-xs text-neutral-600">
                  <span>{t("meta.classes", { count: module.classesCount })}</span>
                  <span>•</span>
                  <span>{t("meta.projects", { count: module.projectsCount })}</span>
                  <span>•</span>
                  <span>{t("meta.resources", { count: module.resourcesCount })}</span>
                </div>
              </div>
            </div>

            <div className="flex shrink-0 items-center justify-center text-neutral-400 transition-colors group-hover:text-neutral-800">
              <ChevronRight className="size-4 sm:size-5" />
            </div>
          </button>
        );
      })}
    </div>
  );
}
