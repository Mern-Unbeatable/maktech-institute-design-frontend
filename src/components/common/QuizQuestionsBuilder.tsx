"use client";

import { Plus, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";

import { cn } from "@/lib/utils/cn";

export interface QuizOptionDraft {
  id: string;
  letter: string;
  text: string;
}

export interface QuizQuestionDraft {
  id: string;
  questionNumber: number;
  mark: number;
  questionText: string;
  options: QuizOptionDraft[];
  correctOptionId: string;
}

export interface QuizBuilderValue {
  quizTitle: string;
  totalMark: string;
  passingScore: string;
  timeLimit: string;
  questions: QuizQuestionDraft[];
}

export function createEmptyQuizQuestion(number = 1): QuizQuestionDraft {
  return {
    id: `q-${Date.now()}-${number}`,
    questionNumber: number,
    mark: 1,
    questionText: "",
    options: [
      { id: "A", letter: "A", text: "" },
      { id: "B", letter: "B", text: "" },
      { id: "C", letter: "C", text: "" },
      { id: "D", letter: "D", text: "" },
    ],
    correctOptionId: "A",
  };
}

export function createEmptyQuizBuilderValue(): QuizBuilderValue {
  return {
    quizTitle: "",
    totalMark: "",
    passingScore: "",
    timeLimit: "",
    questions: [createEmptyQuizQuestion(1)],
  };
}

export interface QuizQuestionsBuilderProps {
  value: QuizBuilderValue;
  onChange: (value: QuizBuilderValue) => void;
  /** Hide the outer card chrome when nested inside another panel. */
  embedded?: boolean;
  className?: string;
}

/**
 * Quiz Questions authoring card (title/marks/time + MCQ options).
 * LAYOUT: Card header + 4 meta inputs + question stack (A–D radios) + Add Another Question.
 */
export function QuizQuestionsBuilder({
  value,
  onChange,
  embedded = false,
  className,
}: QuizQuestionsBuilderProps) {
  const t = useTranslations("instructorQuiz");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const formatNumber = (num: number | string) => {
    if (!isBangla) return num.toString();
    const banglaDigits = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];
    return num
      .toString()
      .split("")
      .map((d) => banglaDigits[parseInt(d, 10)] ?? d)
      .join("");
  };

  const formatTwoDigits = (num: number) => {
    const formatted = num < 10 ? `0${num}` : `${num}`;
    return formatNumber(formatted);
  };

  const patch = (partial: Partial<QuizBuilderValue>) => {
    onChange({ ...value, ...partial });
  };

  const updateQuestion = (
    qIndex: number,
    updater: (question: QuizQuestionDraft) => QuizQuestionDraft,
  ) => {
    const next = value.questions.map((question, index) =>
      index === qIndex ? updater(question) : question,
    );
    patch({ questions: next });
  };

  const handleAddQuestion = () => {
    const nextNumber = value.questions.length + 1;
    patch({
      questions: [...value.questions, createEmptyQuizQuestion(nextNumber)],
    });
  };

  const handleRemoveQuestion = (qIndex: number) => {
    if (value.questions.length <= 1) return;
    patch({
      questions: value.questions
        .filter((_, idx) => idx !== qIndex)
        .map((question, idx) => ({
          ...question,
          questionNumber: idx + 1,
        })),
    });
  };

  return (
    <div
      className={cn(
        "flex w-full flex-col gap-7",
        !embedded &&
          "rounded-[12px] bg-[#FAFAFA] p-6 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 -outline-offset-1 outline-[#F3F4F6] sm:p-8 lg:p-10",
        className,
      )}
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(196,196,196,0.60)] pb-4 sm:pb-5">
        <h2 className="font-manrope text-base font-bold text-[#111827] sm:text-lg">
          {t("cardHeader")}
        </h2>
        <div className="flex items-center rounded-full bg-[rgba(243,244,246,0.80)] px-3.5 py-1 outline outline-1 -outline-offset-1 outline-[rgba(229,231,235,0.50)]">
          <span className="font-inter text-xs font-medium text-[#374151] sm:text-sm">
            {t("questionProgress", {
              current: formatNumber(1),
              total: formatNumber(value.questions.length),
            })}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-4">
        <div className="flex flex-col gap-2.5 sm:gap-3">
          <label
            htmlFor="quiz-builder-title"
            className="font-manrope text-sm font-semibold text-[#2D3036] sm:text-base"
          >
            {t("quizTitleLabel")}
          </label>
          <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)] transition-all focus-within:outline-[#FD640F]">
            <input
              id="quiz-builder-title"
              type="text"
              value={value.quizTitle}
              onChange={(e) => patch({ quizTitle: e.target.value })}
              placeholder={t("quizTitlePlaceholder")}
              className="h-full w-full bg-transparent px-4 font-manrope text-sm text-[#101828] outline-none placeholder:text-[#5B5B5B] sm:text-base"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-3">
          <label
            htmlFor="quiz-builder-total-mark"
            className="font-manrope text-sm font-semibold text-[#2D3036] sm:text-base"
          >
            {t("totalMarkLabel")}
          </label>
          <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)] transition-all focus-within:outline-[#FD640F]">
            <input
              id="quiz-builder-total-mark"
              type="text"
              value={value.totalMark}
              onChange={(e) => patch({ totalMark: e.target.value })}
              placeholder={t("totalMarkPlaceholder")}
              className="h-full w-full bg-transparent px-4 font-manrope text-sm text-[#101828] outline-none placeholder:text-[#5B5B5B] sm:text-base"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-3">
          <label
            htmlFor="quiz-builder-passing-score"
            className="font-manrope text-sm font-semibold text-[#2D3036] sm:text-base"
          >
            {t("passingScoreLabel")}
          </label>
          <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)] transition-all focus-within:outline-[#FD640F]">
            <input
              id="quiz-builder-passing-score"
              type="text"
              value={value.passingScore}
              onChange={(e) => patch({ passingScore: e.target.value })}
              placeholder={t("passingScorePlaceholder")}
              className="h-full w-full bg-transparent px-4 font-manrope text-sm text-[#101828] outline-none placeholder:text-[#5B5B5B] sm:text-base"
            />
          </div>
        </div>

        <div className="flex flex-col gap-2.5 sm:gap-3">
          <label
            htmlFor="quiz-builder-time-limit"
            className="font-manrope text-sm font-semibold text-[#2D3036] sm:text-base"
          >
            {t("timeLimitLabel")}
          </label>
          <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 -outline-offset-2 outline-[rgba(0,31,61,0.20)] transition-all focus-within:outline-[#FD640F]">
            <input
              id="quiz-builder-time-limit"
              type="text"
              value={value.timeLimit}
              onChange={(e) => patch({ timeLimit: e.target.value })}
              placeholder={t("timeLimitPlaceholder")}
              className="h-full w-full bg-transparent px-4 font-manrope text-sm text-[#101828] outline-none placeholder:text-[#5B5B5B] sm:text-base"
            />
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-8">
        {value.questions.map((question, qIndex) => (
          <div
            key={question.id}
            className="flex flex-col gap-5 border-t border-neutral-200/80 pt-6 first:border-t-0 first:pt-0"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-manrope text-base font-bold leading-[28px] text-[#111827] sm:text-lg">
                {t("questionNumber", {
                  number: formatTwoDigits(question.questionNumber),
                })}
              </h3>
              <div className="flex items-center gap-2">
                <div className="flex items-center rounded-full bg-[#D1FAE5] px-3 py-0.5">
                  <span className="font-inter text-xs font-semibold text-[#047857]">
                    {t("markBadge", {
                      mark: formatNumber(question.mark),
                    })}
                  </span>
                </div>
                {value.questions.length > 1 ? (
                  <button
                    type="button"
                    onClick={() => handleRemoveQuestion(qIndex)}
                    className="cursor-pointer p-1 text-neutral-400 transition-colors hover:text-red-500"
                    title={t("removeQuestionBtn")}
                    aria-label={t("removeQuestionBtn")}
                  >
                    <Trash2 className="size-4" />
                  </button>
                ) : null}
              </div>
            </div>

            <div className="flex w-full rounded-[8px] bg-[#F7F7F5] p-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 -outline-offset-1 outline-[#E5E7EB] transition-all focus-within:outline-[#FD640F]">
              <textarea
                rows={2}
                value={question.questionText}
                onChange={(e) =>
                  updateQuestion(qIndex, (q) => ({
                    ...q,
                    questionText: e.target.value,
                  }))
                }
                placeholder={t("questionPlaceholder")}
                className="w-full resize-none bg-transparent font-inter text-sm text-[#111827] outline-none placeholder:text-[#9CA3AF] sm:text-base"
              />
            </div>

            <div className="flex flex-col gap-1 pt-1">
              <h4 className="font-manrope text-base font-bold leading-[28px] text-[#111827] sm:text-lg">
                {t("answerOptionsHeader")}
              </h4>
            </div>

            <div className="flex flex-col gap-3.5">
              {question.options.map((option) => {
                const isSelected = question.correctOptionId === option.id;

                return (
                  <div
                    key={option.id}
                    className="flex items-center gap-3 sm:gap-4"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        updateQuestion(qIndex, (q) => ({
                          ...q,
                          correctOptionId: option.id,
                        }))
                      }
                      className={cn(
                        "flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all",
                        isSelected
                          ? "bg-[#D97706]"
                          : "border-[1.2px] border-[#C9CFD2] bg-white hover:border-neutral-400",
                      )}
                      aria-label={t("selectCorrectOption", {
                        letter: option.letter,
                      })}
                    >
                      {isSelected ? (
                        <div className="size-2.5 rounded-full bg-white" />
                      ) : null}
                    </button>

                    <div className="flex h-12 w-9 shrink-0 items-center justify-center rounded-[8px] bg-[#F3F4F6] sm:w-10">
                      <span className="font-inter text-sm font-semibold text-[#374151]">
                        {option.letter}
                      </span>
                    </div>

                    <div className="flex flex-1 items-center rounded-[8px] bg-[#F7F7F5] outline outline-1 -outline-offset-1 outline-[#E5E7EB] transition-all focus-within:bg-white focus-within:outline-[#FD640F]">
                      <input
                        type="text"
                        value={option.text}
                        onChange={(e) =>
                          updateQuestion(qIndex, (q) => ({
                            ...q,
                            options: q.options.map((opt) =>
                              opt.id === option.id
                                ? { ...opt, text: e.target.value }
                                : opt,
                            ),
                          }))
                        }
                        placeholder={t("optionPlaceholder", {
                          letter: option.letter,
                        })}
                        className="w-full bg-transparent px-4 py-3 font-inter text-sm text-[#111827] outline-none placeholder:text-[#9CA3AF] sm:py-3.5 sm:text-base"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="pt-1 font-inter text-xs font-normal leading-[20px] text-[#6B7280] sm:text-sm">
              {t("radioHelpText")}
            </p>
          </div>
        ))}
      </div>

      <button
        type="button"
        onClick={handleAddQuestion}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#121212] px-4 py-3.5 font-manrope text-sm font-semibold text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 -outline-offset-1 outline-white/20 transition-colors hover:bg-neutral-800 active:scale-[0.99] sm:text-base"
      >
        <Plus className="size-5" />
        <span>{t("addQuestionBtn")}</span>
      </button>
    </div>
  );
}
