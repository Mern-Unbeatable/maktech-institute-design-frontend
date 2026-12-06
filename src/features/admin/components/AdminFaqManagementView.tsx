"use client";

import { Pencil, Plus, Trash2 } from "lucide-react";
import { useTranslations } from "next-intl";
import { useId, useState } from "react";

import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils/cn";

import {
  ADMIN_FAQ_CATEGORY_IDS,
  ADMIN_FAQ_MOCK_DATA,
} from "../mocks/adminFaqMockData";
import type {
  AdminFaqCategoryId,
  AdminFaqItemDto,
  AdminFaqManagementDto,
} from "../types";

export interface AdminFaqManagementViewProps {
  data?: AdminFaqManagementDto;
  className?: string;
}

/**
 * Admin "FAQ Management" — heading, a horizontal category pill tablist, then a
 * Question / Answer draft row with edit, clear and add icon actions. Added FAQs are listed
 * under the row for the active category (the list is empty until the first add).
 * LAYOUT: h1 → pill tablist → form row (Question | Answer | icon actions) → saved list.
 */
export function AdminFaqManagementView({
  data = ADMIN_FAQ_MOCK_DATA,
  className,
}: AdminFaqManagementViewProps) {
  const t = useTranslations("adminFaq");
  const questionId = useId();
  const answerId = useId();

  const [activeCategory, setActiveCategory] =
    useState<AdminFaqCategoryId>("generalQuestions");
  const [itemsByCategory, setItemsByCategory] = useState(data.itemsByCategory);
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");

  const activeItems = itemsByCategory[activeCategory];
  const canAdd = question.trim() !== "" && answer.trim() !== "";

  const handleAdd = () => {
    if (!canAdd) return;
    const nextItem: AdminFaqItemDto = {
      id: `faq-${Date.now()}`,
      question: question.trim(),
      answer: answer.trim(),
    };
    setItemsByCategory((prev) => ({
      ...prev,
      [activeCategory]: [...prev[activeCategory], nextItem],
    }));
    setQuestion("");
    setAnswer("");
  };

  const handleRemoveItem = (id: string) => {
    setItemsByCategory((prev) => ({
      ...prev,
      [activeCategory]: prev[activeCategory].filter((item) => item.id !== id),
    }));
  };

  const handleClearDraft = () => {
    setQuestion("");
    setAnswer("");
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
        {t("heading")}
      </h1>

      <div className="no-scrollbar max-w-full overflow-x-auto">
        <div
          role="tablist"
          aria-label={t("tabsAria")}
          className="inline-flex w-max min-w-0 flex-nowrap items-center gap-2"
        >
          {ADMIN_FAQ_CATEGORY_IDS.map((categoryId) => {
            const isActive = activeCategory === categoryId;
            return (
              <button
                key={categoryId}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(categoryId)}
                className={cn(
                  "shrink-0 cursor-pointer rounded-full border px-4 py-1.5 text-xs font-medium whitespace-nowrap transition-colors",
                  isActive
                    ? "border-[#FD640F] bg-[#FD640F] text-white"
                    : "border-neutral-200 bg-white text-neutral-700 hover:border-[#FD640F]/50",
                )}
              >
                {t(`tabs.${categoryId}`)}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-[1fr_1fr_auto] sm:items-end">
          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor={questionId} className="text-sm font-medium text-neutral-900">
              {t("questionLabel")}
            </label>
            <Input
              id={questionId}
              value={question}
              onChange={(event) => setQuestion(event.target.value)}
              placeholder={t("questionPlaceholder")}
              className="h-9 text-xs"
            />
          </div>

          <div className="flex min-w-0 flex-col gap-2">
            <label htmlFor={answerId} className="text-sm font-medium text-neutral-900">
              {t("answerLabel")}
            </label>
            <Input
              id={answerId}
              value={answer}
              onChange={(event) => setAnswer(event.target.value)}
              placeholder={t("answerPlaceholder")}
              className="h-9 text-xs"
            />
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              aria-label={t("edit")}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[8px] border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <Pencil className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t("clearDraft")}
              onClick={handleClearDraft}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[8px] border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-50"
            >
              <Trash2 className="size-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              aria-label={t("add")}
              onClick={handleAdd}
              disabled={!canAdd}
              className="inline-flex size-9 cursor-pointer items-center justify-center rounded-[8px] border border-[#FD640F]/40 bg-white text-[#FD640F] transition-colors hover:bg-[#FFF2EB] disabled:pointer-events-none disabled:opacity-50"
            >
              <Plus className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {activeItems.length > 0 && (
          <ul className="flex flex-col gap-3">
            {activeItems.map((item) => (
              <li
                key={item.id}
                className="flex items-start justify-between gap-4 rounded-[13px] border border-[#E8E9ED] bg-white p-4"
              >
                <div className="flex min-w-0 flex-col gap-1">
                  <p className="text-sm font-semibold text-neutral-900 wrap-break-word">
                    {item.question}
                  </p>
                  <p className="text-sm text-neutral-600 wrap-break-word">
                    {item.answer}
                  </p>
                </div>
                <button
                  type="button"
                  aria-label={t("removeItem", { question: item.question })}
                  onClick={() => handleRemoveItem(item.id)}
                  className="inline-flex shrink-0 cursor-pointer items-center justify-center text-[#FD640F] transition-colors hover:text-[#ea580c]"
                >
                  <Trash2 className="size-4" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
