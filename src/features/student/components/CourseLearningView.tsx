"use client";

import { ChevronLeft } from "lucide-react";
import { useTranslations } from "next-intl";

import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import type { StudentCourseLearningDetailsDto, StudentLearningItemDto } from "../types";
import { StudentModulesAccordion } from "./StudentModulesAccordion";

export interface CourseLearningViewProps {
  data: StudentCourseLearningDetailsDto;
  onSelectLesson?: (item: StudentLearningItemDto) => void;
  className?: string;
}

export function CourseLearningView({
  data,
  onSelectLesson,
  className,
}: CourseLearningViewProps) {
  const t = useTranslations("studentLearning");

  return (
    <div className={cn("flex w-full flex-col gap-6", className)}>
      {/* 1. Top Navigation: Back to Courses */}
      <div>
        <Link
          href="/student/dashboard"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-neutral-700 transition-colors hover:text-[#FD640F]"
        >
          <ChevronLeft className="size-4" />
          <span className="font-manrope">{t("back")}</span>
        </Link>
      </div>

      {/* 2. Course Outline Stats Header */}
      <div className="flex flex-col gap-1.5">
        <h1 className="font-manrope text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl lg:text-4xl">
          {t("summaryHeading", { modules: data.modulesCount, classes: data.classesCount })}
        </h1>
        <p className="font-manrope text-sm font-normal text-neutral-600 sm:text-base lg:text-lg">
          {t("summaryMeta", { projects: data.projectsCount, resources: data.resourcesCount })}
        </p>
      </div>

      {/* 3. Reused Modules Stack (Accordion Cards) */}
      <StudentModulesAccordion
        modules={data.modules}
        onSelectItem={(item) => {
          if (onSelectLesson) {
            onSelectLesson(item);
          }
        }}
      />
    </div>
  );
}
