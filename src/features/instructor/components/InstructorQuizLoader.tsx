"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import {
  firstLessonId,
  getInstructorCourse,
  getInstructorQuiz,
  instructorCourseApiErrorMessage,
} from "../api/instructorCoursesApi";
import type { InstructorCreateQuizDataDto } from "../types";
import { InstructorCreateQuizView } from "./InstructorCreateQuizView";

export function InstructorQuizLoader({
  slug,
  lessonId,
}: {
  slug: string;
  lessonId?: string;
}) {
  const t = useTranslations("instructorQuiz");
  const [data, setData] = useState<InstructorCreateQuizDataDto | null>(null);
  const [resolvedLessonId, setResolvedLessonId] = useState<string | null>(
    lessonId ?? null,
  );
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setData(null);
    setLoadError(null);

    async function load() {
      const id =
        lessonId ||
        firstLessonId(await getInstructorCourse(slug), "quiz");
      if (!id) throw new Error(t("loadError"));
      const quiz = await getInstructorQuiz(slug, id);
      if (!mounted) return;
      setResolvedLessonId(id);
      setData(quiz);
    }

    load().catch((error: unknown) => {
      if (!mounted) return;
      setLoadError(
        error instanceof Error && error.message === t("loadError")
          ? error.message
          : instructorCourseApiErrorMessage(error, t("loadError")),
      );
    });

    return () => {
      mounted = false;
    };
  }, [lessonId, slug, t]);

  if (loadError) {
    return (
      <p className="font-plus-jakarta-sans text-sm text-[#DC2626]">{loadError}</p>
    );
  }

  if (!data || !resolvedLessonId) {
    return (
      <div className="h-40 animate-pulse rounded-[16px] bg-[#EEF0F3]" aria-busy="true" />
    );
  }

  return (
    <InstructorCreateQuizView
      initialData={data}
      courseSlug={slug}
      lessonId={resolvedLessonId}
    />
  );
}
