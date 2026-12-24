"use client";

import { useLocale, useTranslations } from "next-intl";
import { useRouter } from "@/i18n/navigation";
import { useEffect, useState } from "react";

import {
  getStudentCourse,
  getStudentQuiz,
  studentCourseApiErrorMessage,
  submitStudentQuiz,
} from "../api/studentCoursesApi";
import { localizeQuiz } from "../localize";
import type { StudentQuizDto } from "../types";
import { StudentQuizView } from "./StudentQuizView";

export function StudentQuizLoader({
  slug,
  itemId,
}: {
  slug: string;
  itemId?: string;
}) {
  const t = useTranslations("studentLearning");
  const locale = useLocale();
  const router = useRouter();
  const [quiz, setQuiz] = useState<StudentQuizDto | null>(null);
  const [lessonId, setLessonId] = useState<string | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setQuiz(null);
    setLoadError(null);
    getStudentCourse(slug)
      .then((course) => {
        const lessons = course.modules.flatMap((mod) => mod.items ?? []);
        const lesson =
          lessons.find((item) => item.id === itemId && item.type === "quiz") ??
          lessons.find((item) => item.type === "quiz");
        if (!lesson) throw new Error("QUIZ_MISSING");
        if (mounted) setLessonId(lesson.id);
        return getStudentQuiz(slug, lesson.id);
      })
      .then((next) => {
        if (mounted) setQuiz(localizeQuiz(next, locale));
      })
      .catch((error: unknown) => {
        if (!mounted) return;
        setLoadError(
          error instanceof Error && error.message === "QUIZ_MISSING"
            ? t("quizMissing")
            : studentCourseApiErrorMessage(error, t("loadError")),
        );
      });
    return () => {
      mounted = false;
    };
  }, [slug, itemId, t, locale]);

  if (loadError) {
    return (
      <p className="font-plus-jakarta-sans p-6 text-sm text-[#DC2626]">{loadError}</p>
    );
  }

  if (!quiz || !lessonId) {
    return (
      <div className="flex w-full flex-col gap-6 p-4 sm:p-6" aria-busy="true" aria-label={t("loading")}>
        <div className="h-4 w-20 animate-pulse rounded-[6px] bg-[#EEF0F3]" aria-hidden="true" />
        <div className="flex flex-col gap-6 rounded-[12px] border border-neutral-200/80 bg-white p-6 sm:p-10" aria-hidden="true">
          {["q-1", "q-2", "q-3"].map((id) => (
            <div key={id} className="flex flex-col gap-3">
              <div className="h-5 w-3/4 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
              <div className="h-11 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
              <div className="h-11 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <StudentQuizView
      quiz={quiz}
      onBack={() => router.push(`/student/dashboard/learning/${slug}`)}
      onSubmit={async (answers) => {
        const next = localizeQuiz(await submitStudentQuiz(slug, lessonId, answers), locale);
        setQuiz(next);
        return next;
      }}
    />
  );
}
