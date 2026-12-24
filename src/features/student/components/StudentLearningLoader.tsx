"use client";

import { useLocale, useTranslations } from "next-intl";
import { useEffect, useMemo, useState } from "react";

import {
  getStudentCourse,
  studentCourseApiErrorMessage,
} from "../api/studentCoursesApi";
import { localizeLearning } from "../localize";
import type { StudentCourseLearningDetailsDto } from "../types";
import { StudentClassroomPlayerView } from "./StudentClassroomPlayerView";

export function StudentLearningLoader({
  slug,
  initialItemId,
}: {
  slug: string;
  initialItemId?: string;
}) {
  const t = useTranslations("studentLearning");
  const locale = useLocale();
  const [data, setData] = useState<StudentCourseLearningDetailsDto | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const localized = useMemo(
    () => (data ? localizeLearning(data, locale) : null),
    [data, locale],
  );

  useEffect(() => {
    let mounted = true;
    setData(null);
    setLoadError(null);
    getStudentCourse(slug)
      .then((course) => {
        if (mounted) setData(course);
      })
      .catch((error: unknown) => {
        if (mounted) {
          setLoadError(studentCourseApiErrorMessage(error, t("loadError")));
        }
      });
    return () => {
      mounted = false;
    };
  }, [slug, t]);

  if (loadError) {
    return (
      <p className="font-plus-jakarta-sans text-sm text-[#DC2626]">{loadError}</p>
    );
  }

  if (!data || !localized) {
    return (
      <div className="flex w-full flex-col gap-6" aria-busy="true" aria-label={t("loading")}>
        <div className="flex items-center justify-between" aria-hidden="true">
          <div className="h-4 w-20 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
          <div className="h-4 w-40 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="flex flex-col gap-4" aria-hidden="true">
            <div className="aspect-video animate-pulse rounded-[16px] bg-[#EEF0F3]" />
            <div className="h-6 w-2/3 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
            <div className="flex gap-2">
              {["tab-1", "tab-2", "tab-3", "tab-4"].map((id) => (
                <div key={id} className="h-9 w-24 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
              ))}
            </div>
            <div className="h-28 animate-pulse rounded-[12px] bg-white" />
          </div>
          <div className="flex flex-col gap-3 rounded-[16px] border border-neutral-200/80 bg-white p-4" aria-hidden="true">
            <div className="h-5 w-36 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
            {["mod-1", "mod-2", "mod-3", "mod-4"].map((id) => (
              <div key={id} className="h-14 animate-pulse rounded-[10px] bg-[#EEF0F3]" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <StudentClassroomPlayerView
      data={localized}
      courseSlug={slug}
      initialItemId={initialItemId}
    />
  );
}
