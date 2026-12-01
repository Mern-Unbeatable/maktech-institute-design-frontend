"use client";

import { CheckCircle2, ChevronLeft, Plus, Trash2 } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { MOCK_INSTRUCTOR_QUIZ_DATA } from "../mocks/instructorQuizMockData";
import type {
  InstructorCreateQuizDataDto,
  QuizOptionDto,
  QuizQuestionDto,
} from "../types";

export interface InstructorCreateQuizViewProps {
  initialData?: InstructorCreateQuizDataDto;
  courseSlug?: string;
  className?: string;
}

export function InstructorCreateQuizView({
  initialData,
  courseSlug,
  className,
}: InstructorCreateQuizViewProps) {
  const t = useTranslations("instructorQuiz");
  const locale = useLocale();
  const isBangla = locale === "bn";

  const effectiveSlug =
    courseSlug ?? initialData?.courseSlug ?? "complete-digital-marketing-masterclass-b25";

  // Form states
  const [quizTitle, setQuizTitle] = useState(
    initialData?.quizTitle ?? MOCK_INSTRUCTOR_QUIZ_DATA.quizTitle,
  );
  const [totalMark, setTotalMark] = useState(
    initialData?.totalMark ?? MOCK_INSTRUCTOR_QUIZ_DATA.totalMark,
  );
  const [passingScore, setPassingScore] = useState(
    initialData?.passingScore ?? MOCK_INSTRUCTOR_QUIZ_DATA.passingScore,
  );
  const [timeLimit, setTimeLimit] = useState(
    initialData?.timeLimit ?? MOCK_INSTRUCTOR_QUIZ_DATA.timeLimit,
  );
  const [questions, setQuestions] = useState<QuizQuestionDto[]>(
    initialData?.questions ?? MOCK_INSTRUCTOR_QUIZ_DATA.questions,
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  // Convert numbers to Bengali digits if locale is Bengali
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

  // Handle question text change
  const handleQuestionTextChange = (qIndex: number, text: string) => {
    setQuestions((prev) => {
      const updated = [...prev];
      const target = updated[qIndex];
      if (target) {
        updated[qIndex] = { ...target, questionText: text };
      }
      return updated;
    });
  };

  // Handle option text change
  const handleOptionTextChange = (
    qIndex: number,
    optionId: string,
    text: string,
  ) => {
    setQuestions((prev) => {
      const updated = [...prev];
      const targetQuestion = updated[qIndex];
      if (!targetQuestion) return prev;

      const updatedOptions = targetQuestion.options.map((opt) =>
        opt.id === optionId ? { ...opt, text } : opt,
      );

      updated[qIndex] = {
        ...targetQuestion,
        options: updatedOptions,
      };
      return updated;
    });
  };

  // Handle selecting the correct option radio button
  const handleSelectCorrectOption = (qIndex: number, optionId: string) => {
    setQuestions((prev) => {
      const updated = [...prev];
      const target = updated[qIndex];
      if (target) {
        updated[qIndex] = { ...target, correctOptionId: optionId };
      }
      return updated;
    });
  };

  // Add another question
  const handleAddQuestion = () => {
    const nextNumber = questions.length + 1;
    const newQuestion: QuizQuestionDto = {
      id: `q-${Date.now()}`,
      questionNumber: nextNumber,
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
    setQuestions((prev) => [...prev, newQuestion]);
  };

  // Remove a question (if more than 1)
  const handleRemoveQuestion = (qIndex: number) => {
    if (questions.length <= 1) return;
    setQuestions((prev) => {
      const filtered = prev.filter((_, idx) => idx !== qIndex);
      return filtered.map((q, idx) => ({
        ...q,
        questionNumber: idx + 1,
      }));
    });
  };

  // Save / Publish Quiz
  const handleSaveQuiz = (e: React.FormEvent) => {
    e.preventDefault();
    showToast(t("quizSavedToast"));
  };

  return (
    <div
      className={cn(
        "relative flex w-full flex-col gap-6 sm:gap-7 font-plus-jakarta-sans",
        className,
      )}
    >
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl animate-in fade-in slide-in-from-bottom-2">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Back Link */}
      <div>
        <Link
          href={`/instructor/dashboard/courses/${effectiveSlug}`}
          className="inline-flex items-center gap-1.5 font-manrope text-sm sm:text-base font-normal text-[#3B3B3B] transition-colors hover:text-black"
        >
          <ChevronLeft className="size-4 sm:size-5 text-[#3B3B3B]" />
          <span>{t("back")}</span>
        </Link>
      </div>

      {/* 2. Page Header (Consistent typography matching all dashboard pages) */}
      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      {/* 3. Main Quiz Builder Card */}
      <form
        onSubmit={handleSaveQuiz}
        className="flex w-full flex-col gap-7 rounded-[12px] bg-[#FAFAFA] p-6 sm:p-8 lg:p-10 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 outline-[#F3F4F6] -outline-offset-1"
      >
        {/* Card Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[rgba(196,196,196,0.60)] pb-4 sm:pb-5">
          <h2 className="font-manrope text-base sm:text-lg font-bold text-[#111827]">
            {t("cardHeader")}
          </h2>
          <div className="flex items-center rounded-full bg-[rgba(243,244,246,0.80)] px-3.5 py-1 outline outline-1 outline-[rgba(229,231,235,0.50)] -outline-offset-1">
            <span className="font-inter text-xs sm:text-sm font-medium text-[#374151]">
              {t("questionProgress", {
                current: formatNumber(1),
                total: formatNumber(questions.length),
              })}
            </span>
          </div>
        </div>

        {/* 4 Metadata Inputs Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {/* Quiz Title */}
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <label
              htmlFor="quiz-title-input"
              className="font-manrope text-sm sm:text-base font-semibold text-[#2D3036]"
            >
              {t("quizTitleLabel")}
            </label>
            <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 outline-[rgba(0,31,61,0.20)] -outline-offset-2 transition-all focus-within:outline-[#FD640F]">
              <input
                id="quiz-title-input"
                type="text"
                value={quizTitle}
                onChange={(e) => setQuizTitle(e.target.value)}
                placeholder={t("quizTitlePlaceholder")}
                className="h-full w-full bg-transparent px-4 font-manrope text-sm sm:text-base text-[#101828] placeholder:text-[#5B5B5B] outline-none"
              />
            </div>
          </div>

          {/* Total Mark */}
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <label
              htmlFor="total-mark-input"
              className="font-manrope text-sm sm:text-base font-semibold text-[#2D3036]"
            >
              {t("totalMarkLabel")}
            </label>
            <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 outline-[rgba(0,31,61,0.20)] -outline-offset-2 transition-all focus-within:outline-[#FD640F]">
              <input
                id="total-mark-input"
                type="text"
                value={totalMark}
                onChange={(e) => setTotalMark(e.target.value)}
                placeholder={t("totalMarkPlaceholder")}
                className="h-full w-full bg-transparent px-4 font-manrope text-sm sm:text-base text-[#101828] placeholder:text-[#5B5B5B] outline-none"
              />
            </div>
          </div>

          {/* Passing Score */}
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <label
              htmlFor="passing-score-input"
              className="font-manrope text-sm sm:text-base font-semibold text-[#2D3036]"
            >
              {t("passingScoreLabel")}
            </label>
            <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 outline-[rgba(0,31,61,0.20)] -outline-offset-2 transition-all focus-within:outline-[#FD640F]">
              <input
                id="passing-score-input"
                type="text"
                value={passingScore}
                onChange={(e) => setPassingScore(e.target.value)}
                placeholder={t("passingScorePlaceholder")}
                className="h-full w-full bg-transparent px-4 font-manrope text-sm sm:text-base text-[#101828] placeholder:text-[#5B5B5B] outline-none"
              />
            </div>
          </div>

          {/* Time Limit */}
          <div className="flex flex-col gap-2.5 sm:gap-3">
            <label
              htmlFor="time-limit-input"
              className="font-manrope text-sm sm:text-base font-semibold text-[#2D3036]"
            >
              {t("timeLimitLabel")}
            </label>
            <div className="relative h-[49px] w-full rounded-[12px] bg-[#F7F7F5] outline outline-2 outline-[rgba(0,31,61,0.20)] -outline-offset-2 transition-all focus-within:outline-[#FD640F]">
              <input
                id="time-limit-input"
                type="text"
                value={timeLimit}
                onChange={(e) => setTimeLimit(e.target.value)}
                placeholder={t("timeLimitPlaceholder")}
                className="h-full w-full bg-transparent px-4 font-manrope text-sm sm:text-base text-[#101828] placeholder:text-[#5B5B5B] outline-none"
              />
            </div>
          </div>
        </div>

        {/* Questions Stack */}
        <div className="flex flex-col gap-8">
          {questions.map((question, qIndex) => (
            <div
              key={question.id}
              className="flex flex-col gap-5 border-t border-neutral-200/80 pt-6 first:border-t-0 first:pt-0"
            >
              {/* Question Header */}
              <div className="flex items-center justify-between">
                <h3 className="font-manrope text-base sm:text-lg font-bold text-[#111827] leading-[28px]">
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
                  {questions.length > 1 && (
                    <button
                      type="button"
                      onClick={() => handleRemoveQuestion(qIndex)}
                      className="p-1 text-neutral-400 hover:text-red-500 transition-colors cursor-pointer"
                      title={t("removeQuestionBtn")}
                      aria-label={t("removeQuestionBtn")}
                    >
                      <Trash2 className="size-4" />
                    </button>
                  )}
                </div>
              </div>

              {/* Question Text Input */}
              <div className="flex w-full rounded-[8px] bg-[#F7F7F5] p-4 shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 outline-[#E5E7EB] -outline-offset-1 transition-all focus-within:outline-[#FD640F]">
                <textarea
                  rows={2}
                  value={question.questionText}
                  onChange={(e) =>
                    handleQuestionTextChange(qIndex, e.target.value)
                  }
                  placeholder={t("questionPlaceholder")}
                  className="w-full resize-none bg-transparent font-inter text-sm sm:text-base text-[#111827] placeholder:text-[#9CA3AF] outline-none"
                />
              </div>

              {/* Answer Options Header */}
              <div className="flex flex-col gap-1 pt-1">
                <h4 className="font-manrope text-base sm:text-lg font-bold text-[#111827] leading-[28px]">
                  {t("answerOptionsHeader")}
                </h4>
              </div>

              {/* Options List */}
              <div className="flex flex-col gap-3.5">
                {question.options.map((option: QuizOptionDto) => {
                  const isSelected = question.correctOptionId === option.id;

                  return (
                    <div
                      key={option.id}
                      className="flex items-center gap-3 sm:gap-4"
                    >
                      {/* Radio Button */}
                      <button
                        type="button"
                        onClick={() =>
                          handleSelectCorrectOption(qIndex, option.id)
                        }
                        className={cn(
                          "flex size-6 shrink-0 cursor-pointer items-center justify-center rounded-full transition-all",
                          isSelected
                            ? "bg-[#D97706]"
                            : "border-[1.2px] border-[#C9CFD2] bg-white hover:border-neutral-400",
                        )}
                        aria-label={`Select option ${option.letter} as correct`}
                      >
                        {isSelected && (
                          <div className="size-2.5 rounded-full bg-white" />
                        )}
                      </button>

                      {/* Letter Badge */}
                      <div className="flex h-12 w-9 sm:w-10 shrink-0 items-center justify-center rounded-[8px] bg-[#F3F4F6]">
                        <span className="font-inter text-sm font-semibold text-[#374151]">
                          {option.letter}
                        </span>
                      </div>

                      {/* Input Field */}
                      <div className="flex flex-1 items-center rounded-[8px] bg-[#F7F7F5] outline outline-1 outline-[#E5E7EB] -outline-offset-1 transition-all focus-within:bg-white focus-within:outline-[#FD640F]">
                        <input
                          type="text"
                          value={option.text}
                          onChange={(e) =>
                            handleOptionTextChange(
                              qIndex,
                              option.id,
                              e.target.value,
                            )
                          }
                          placeholder={t("optionPlaceholder", {
                            letter: option.letter,
                          })}
                          className="w-full bg-transparent px-4 py-3 sm:py-3.5 font-inter text-sm sm:text-base text-[#111827] placeholder:text-[#9CA3AF] outline-none"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Helper text */}
              <p className="font-inter text-xs sm:text-sm font-normal text-[#6B7280] leading-[20px] pt-1">
                {t("radioHelpText")}
              </p>
            </div>
          ))}
        </div>

        {/* Add Another Question CTA Button */}
        <button
          type="button"
          onClick={handleAddQuestion}
          className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#121212] py-3.5 px-4 font-manrope text-sm sm:text-base font-semibold text-white shadow-[0px_1px_2px_rgba(0,0,0,0.05)] outline outline-1 outline-white/20 -outline-offset-1 transition-colors hover:bg-neutral-800 active:scale-[0.99]"
        >
          <Plus className="size-5" />
          <span>{t("addQuestionBtn")}</span>
        </button>

        {/* Save / Submit Bar */}
        <div className="flex items-center justify-end pt-2">
          <button
            type="submit"
            className="inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-[#FD640F] px-6 py-3 font-manrope text-sm sm:text-base font-semibold text-white shadow-xs transition-colors hover:bg-[#E05305] active:scale-98"
          >
            {t("saveQuizBtn")}
          </button>
        </div>
      </form>
    </div>
  );
}

export default InstructorCreateQuizView;
