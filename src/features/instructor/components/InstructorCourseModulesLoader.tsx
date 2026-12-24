"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import {
  getInstructorCourse,
  instructorCourseApiErrorMessage,
} from "../api/instructorCoursesApi";
import type { InstructorCourseModulesPageDataDto } from "../types";
import { InstructorCourseModulesView } from "./InstructorCourseModulesView";

export function InstructorCourseModulesLoader({ slug }: { slug: string }) {
  const t = useTranslations("instructorCourseModules");
  const [data, setData] = useState<InstructorCourseModulesPageDataDto | null>(
    null,
  );
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setData(null);
    setLoadError(null);
    getInstructorCourse(slug)
      .then((course) => {
        if (mounted) setData(course);
      })
      .catch((error: unknown) => {
        if (mounted) {
          setLoadError(instructorCourseApiErrorMessage(error, t("loadError")));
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

  if (!data) {
    return (
      <div className="flex flex-col gap-4" aria-busy="true" aria-label={t("loadingText")}>
        <div className="h-7 w-64 animate-pulse rounded-[6px] bg-[#EEF0F3]" />
        <div className="h-28 animate-pulse rounded-[18px] bg-[#EEF0F3]" />
        <div className="h-28 animate-pulse rounded-[18px] bg-[#EEF0F3]" />
      </div>
    );
  }

  return <InstructorCourseModulesView initialData={data} />;
}
