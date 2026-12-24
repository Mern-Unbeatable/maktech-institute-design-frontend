"use client";

import {
  CheckCircle2,
  ChevronLeft,
  RotateCcw,
  Send,
  XCircle,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { MOCK_STUDENT_QUIZ } from "../mocks/studentQuizMockData";
import type { StudentQuizDto } from "../types";

export interface StudentQuizViewProps {
  quiz?: StudentQuizDto;
  onBack?: () => void;
  onSubmit?: (
    answers: Array<{ questionId: string; optionId: string }>,
  ) => Promise<StudentQuizDto>;
  className?: string;
}

export function StudentQuizView({
  quiz = MOCK_STUDENT_QUIZ,
  onBack,
  onSubmit,
  className,
}: StudentQuizViewProps) {
  const t = useTranslations("studentLearning.quiz");
  const [activeQuiz, setActiveQuiz] = useState(quiz);

  // Track selected answers per question
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, string>>(() => {
    const initial: Record<string, string> = {};
    quiz.questions.forEach((q) => {
      if (q.userSelectedOptionId) {
        initial[q.id] = q.userSelectedOptionId;
      }
    });
    return initial;
  });

  const [isSubmitted, setIsSubmitted] = useState<boolean>(quiz.submitted ?? true);

  const handleSelectOption = (questionId: string, optionId: string) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionId]: optionId,
    }));
  };

  const handleReset = () => {
    setSelectedAnswers({});
    setIsSubmitted(false);
  };

  const handleSubmit = () => {
    if (!onSubmit) {
      setIsSubmitted(true);
      return;
    }
    const answers = Object.entries(selectedAnswers).map(
      ([questionId, optionId]) => ({ questionId, optionId }),
    );
    void onSubmit(answers).then((next) => {
      setActiveQuiz(next);
      setIsSubmitted(true);
    });
  };

  // Calculate score
  let correctCount = 0;
  activeQuiz.questions.forEach((q) => {
    const userSelected = selectedAnswers[q.id];
    const correctOpt = q.options.find((o) => o.isCorrect);
    if (userSelected && correctOpt && userSelected === correctOpt.id) {
      correctCount++;
    }
  });

  return (
    <div className={cn("flex w-full flex-col gap-6", className)}>
      {/* 1. Top Navigation: Back button */}
      <div>
        {onBack ? (
          <button
            type="button"
            onClick={() => onBack()}
            className="inline-flex cursor-pointer items-center gap-1.5 font-manrope text-base font-normal text-[#3B3B3B] transition-colors hover:text-[#FD640F]"
          >
            <ChevronLeft className="size-5" />
            <span>{t("back")}</span>
          </button>
        ) : (
          <Link
            href="/student/dashboard"
            className="inline-flex cursor-pointer items-center gap-1.5 font-manrope text-base font-normal text-[#3B3B3B] transition-colors hover:text-[#FD640F]"
          >
            <ChevronLeft className="size-5" />
            <span>{t("back")}</span>
          </Link>
        )}
      </div>

      {/* 2. Main Quiz Card (Exact styling from Figma & User Screenshot) */}
      <div className="flex w-full flex-col gap-12 rounded-[12px] border border-neutral-200/80 bg-white p-6 shadow-xs sm:p-10 lg:p-14">
        {activeQuiz.questions.map((question) => {
          const userSelectedOptionId = selectedAnswers[question.id];

          return (
            <div key={question.id} className="flex flex-col gap-4">
              {/* Question Heading */}
              <div className="flex items-baseline gap-2">
                <span className="font-manrope text-[18px] font-bold text-black sm:text-xl">
                  {question.number}.
                </span>
                <h3 className="font-manrope text-[17px] font-normal leading-[25.5px] text-black">
                  {question.question}
                </h3>
              </div>

              {/* Options List */}
              <div className="flex flex-col gap-3">
                {question.options.map((option) => {
                  const isSelected = userSelectedOptionId === option.id;
                  const isCorrect = !!option.isCorrect;

                  // Evaluate display states strictly matching Figma & user screenshot:
                  // 1. Selected and correct (Green #34D399 border, dark circle 1, text #111827, green #10B981 check icon)
                  const isSelectedCorrect = isSubmitted && isSelected && isCorrect;
                  // 2. Correct answer revealed when user was wrong/different (Neutral #E5E7EB border, light circle, text #1F2937, green #34D399 check icon)
                  const isRevealedCorrect = isSubmitted && !isSelected && isCorrect && !!userSelectedOptionId;
                  // 3. Selected and incorrect (Red #EF4444 border, dark circle 4, text #111827, red #EF4444 cross icon)
                  const isSelectedWrong = isSubmitted && isSelected && !isCorrect;

                  return (
                    <div
                      key={option.id}
                      onClick={() => handleSelectOption(question.id, option.id)}
                      className={cn(
                        "inline-flex w-full cursor-pointer items-center justify-between rounded-[8px] bg-white px-5 py-3.5 transition-all select-none",
                        isSelectedCorrect &&
                          "shadow-xs outline outline-1 outline-[#34D399] -outline-offset-1",
                        isSelectedWrong &&
                          "shadow-xs outline outline-1 outline-[#EF4444] -outline-offset-1",
                        !isSelectedCorrect &&
                          !isSelectedWrong &&
                          (isSelected
                            ? "shadow-xs outline outline-1 outline-[#111827] -outline-offset-1"
                            : "outline outline-1 outline-[#E5E7EB] -outline-offset-1 hover:outline-neutral-300"),
                      )}
                    >
                      {/* Left: Number circle + Option text */}
                      <div className="flex items-center gap-4">
                        <div
                          className={cn(
                            "flex size-8 shrink-0 items-center justify-center rounded-full text-[14px] font-medium leading-5",
                            isSelected || isSelectedCorrect || isSelectedWrong
                              ? "bg-[#111827] text-white"
                              : "bg-[#F3F4F6] text-[#374151]",
                          )}
                        >
                          {option.number}
                        </div>
                        <span
                          className={cn(
                            "font-plus-jakarta-sans text-[15px] font-normal leading-[22.5px]",
                            isSelectedCorrect || isSelectedWrong
                              ? "text-[#111827]"
                              : "text-[#1F2937]",
                          )}
                        >
                          {option.text}
                        </span>
                      </div>

                      {/* Right: Status Icon (Checkmark or Cross) */}
                      <div className="shrink-0 pl-3">
                        {isSelectedCorrect && (
                          <div className="flex size-6 items-center justify-center text-[#10B981]">
                            <CheckCircle2 className="size-5 stroke-[1.75]" />
                          </div>
                        )}
                        {isRevealedCorrect && (
                          <div className="flex size-6 items-center justify-center text-[#34D399]">
                            <CheckCircle2 className="size-5 stroke-[1.75]" />
                          </div>
                        )}
                        {isSelectedWrong && (
                          <div className="flex size-6 items-center justify-center text-[#EF4444]">
                            <XCircle className="size-5 stroke-[1.75]" />
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          );
        })}

        {/* Bottom Actions Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-neutral-200/80 pt-6 sm:flex-row">
          <div>
            {isSubmitted && (
              <span className="font-manrope text-sm font-semibold text-neutral-800">
                {t("score", { score: correctCount, total: activeQuiz.questions.length })}
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            {isSubmitted ? (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] border border-neutral-300 bg-white px-5 py-2.5 font-manrope text-xs font-semibold text-neutral-700 shadow-xs transition-colors hover:bg-neutral-50 sm:text-sm"
              >
                <RotateCcw className="size-4" />
                <span>{t("retakeQuiz")}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex cursor-pointer items-center gap-2 rounded-[8px] bg-[#FD640F] px-6 py-2.5 font-manrope text-xs font-semibold text-white shadow-xs transition-colors hover:bg-[#e05508] sm:text-sm"
              >
                <Send className="size-4" />
                <span>{t("submitQuiz")}</span>
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
