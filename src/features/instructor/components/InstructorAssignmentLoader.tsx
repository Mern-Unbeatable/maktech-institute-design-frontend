"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import {
  firstLessonId,
  getInstructorAssignment,
  getInstructorCourse,
  instructorCourseApiErrorMessage,
} from "../api/instructorCoursesApi";
import type { InstructorCreateAssignmentDataDto } from "../types";
import { InstructorCreateAssignmentView } from "./InstructorCreateAssignmentView";

export function InstructorAssignmentLoader({
  slug,
  lessonId,
}: {
  slug: string;
  lessonId?: string;
}) {
  const t = useTranslations("instructorAssignment");
  const [data, setData] = useState<InstructorCreateAssignmentDataDto | null>(
    null,
  );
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
        firstLessonId(await getInstructorCourse(slug), "assignment");
      if (!id) throw new Error(t("loadError"));
      const assignment = await getInstructorAssignment(slug, id);
      if (!mounted) return;
      setResolvedLessonId(id);
      setData(assignment);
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
    <InstructorCreateAssignmentView
      initialData={data}
      courseSlug={slug}
      lessonId={resolvedLessonId}
    />
  );
}
