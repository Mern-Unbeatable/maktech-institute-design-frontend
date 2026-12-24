"use client";

import { CheckCircle2, ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import {
  QuizQuestionsBuilder,
  type QuizBuilderValue,
} from "@/components/common/QuizQuestionsBuilder";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import {
  instructorCourseApiErrorMessage,
  saveInstructorQuiz,
} from "../api/instructorCoursesApi";
import { MOCK_INSTRUCTOR_QUIZ_DATA } from "../mocks/instructorQuizMockData";
import type { InstructorCreateQuizDataDto } from "../types";

export interface InstructorCreateQuizViewProps {
  initialData?: InstructorCreateQuizDataDto;
  courseSlug?: string;
  lessonId?: string;
  className?: string;
}

function toBuilderValue(data: InstructorCreateQuizDataDto): QuizBuilderValue {
  return {
    quizTitle: data.quizTitle,
    totalMark: data.totalMark,
    passingScore: data.passingScore,
    timeLimit: data.timeLimit,
    questions: data.questions,
  };
}

/**
 * Instructor Create Final Quiz page — wraps shared QuizQuestionsBuilder.
 */
export function InstructorCreateQuizView({
  initialData,
  courseSlug,
  lessonId,
  className,
}: InstructorCreateQuizViewProps) {
  const t = useTranslations("instructorQuiz");

  const effectiveSlug =
    courseSlug ??
    initialData?.courseSlug ??
    "complete-digital-marketing-masterclass-b25";

  const [quiz, setQuiz] = useState<QuizBuilderValue>(() =>
    toBuilderValue(initialData ?? MOCK_INSTRUCTOR_QUIZ_DATA),
  );
  const [isSaving, setIsSaving] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const handleSaveQuiz = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!lessonId) {
      showToast(t("loadError"));
      return;
    }
    setIsSaving(true);
    try {
      await saveInstructorQuiz(effectiveSlug, lessonId, {
        quizTitle: quiz.quizTitle,
        totalMark: quiz.totalMark,
        passingScore: quiz.passingScore,
        timeLimit: quiz.timeLimit,
        questions: quiz.questions.map((question) => ({
          questionText: question.questionText,
          mark: question.mark,
          correctLetter: question.correctOptionId,
          options: question.options.map((option) => ({
            letter: option.letter,
            text: option.text,
          })),
        })),
      });
      showToast(t("quizSavedToast"));
    } catch (error: unknown) {
      showToast(instructorCourseApiErrorMessage(error, t("saveError")));
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      className={cn(
        "relative flex w-full flex-col gap-6 font-plus-jakarta-sans sm:gap-7",
        className,
      )}
    >
      {toastMessage ? (
        <div className="animate-in fade-in slide-in-from-bottom-2 fixed bottom-6 right-6 z-50 flex items-center gap-2.5 rounded-xl bg-neutral-900 px-4 py-2.5 text-xs font-medium text-white shadow-xl sm:text-sm">
          <CheckCircle2 className="size-4 shrink-0 text-[#00A74B]" />
          <span>{toastMessage}</span>
        </div>
      ) : null}

      <div>
        <Link
          href={`/instructor/dashboard/courses/${effectiveSlug}`}
          className="inline-flex items-center gap-1.5 font-manrope text-sm font-normal text-[#3B3B3B] transition-colors hover:text-black sm:text-base"
        >
          <ChevronLeft className="size-4 text-[#3B3B3B] sm:size-5" />
          <span>{t("back")}</span>
        </Link>
      </div>

      <div className="flex flex-col gap-1">
        <h1 className="font-manrope text-xl font-bold tracking-tight text-neutral-900 sm:text-2xl">
          {t("heading")}
        </h1>
        <p className="font-plus-jakarta-sans mt-0.5 text-xs text-neutral-500 sm:text-sm">
          {t("subtitle")}
        </p>
      </div>

      <form onSubmit={handleSaveQuiz} className="flex w-full flex-col gap-6">
        <QuizQuestionsBuilder value={quiz} onChange={setQuiz} />

        <div className="flex items-center justify-end pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="shadow-xs inline-flex cursor-pointer items-center justify-center rounded-[10px] bg-[#FD640F] px-6 py-3 font-manrope text-sm font-semibold text-white transition-colors hover:bg-[#E05305] active:scale-98 disabled:cursor-not-allowed disabled:opacity-60 sm:text-base"
          >
            {t("saveQuizBtn")}
          </button>
        </div>
      </form>
    </div>
  );
}

export default InstructorCreateQuizView;
