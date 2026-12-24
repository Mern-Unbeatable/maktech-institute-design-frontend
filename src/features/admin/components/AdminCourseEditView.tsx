"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import type { WeekdayId } from "@/components/ui/DayMultiSelect";

import {
  courseApiErrorMessage,
  getAdminCourse,
  type AdminCourseFormResponse,
} from "../api/adminCoursesApi";
import { AdminCourseFormView, type AdminCourseFormInitialValues } from "./AdminCourseFormView";
import { createEmptyQuizBuilderValue } from "@/components/common/QuizQuestionsBuilder";
import {
  createEmptyItem,
  type CourseModuleDraft,
  type ModuleItemType,
} from "./AdminCourseModulesStep";

const WEEKDAYS: WeekdayId[] = ["sat", "sun", "mon", "tue", "wed", "thu", "fri"];
const ITEM_TYPES: ModuleItemType[] = ["class", "resource", "assignment", "quiz"];

function toInitialValues(course: AdminCourseFormResponse): AdminCourseFormInitialValues {
  const days = course.days.filter((day): day is WeekdayId =>
    WEEKDAYS.includes(day as WeekdayId),
  );
  const modules: CourseModuleDraft[] =
    course.modules.length > 0
      ? course.modules.map((mod, moduleIndex) => ({
          id: mod.id || `module-${moduleIndex + 1}`,
          name: mod.name,
          items: mod.items.map((item, itemIndex) => {
            const type = ITEM_TYPES.includes(item.type as ModuleItemType)
              ? (item.type as ModuleItemType)
              : "class";
            const draft = createEmptyItem(
              type,
              item.id || `item-${moduleIndex + 1}-${itemIndex + 1}`,
            );
            const previousClass = mod.items
              .slice(0, itemIndex)
              .reverse()
              .find((entry) => entry.type === "class");
            const questions = item.quiz.questions.map((question, questionIndex) => ({
              id: `q-${moduleIndex + 1}-${itemIndex + 1}-${questionIndex + 1}`,
              questionNumber: questionIndex + 1,
              mark: question.mark,
              questionText: question.questionText,
              options: question.options.map((option) => ({
                id: option.letter,
                letter: option.letter,
                text: option.text,
              })),
              correctOptionId: question.correctLetter,
            }));
            return {
              ...draft,
              name: item.name,
              overview: item.description,
              date: item.date,
              startTime: item.startTime,
              endTime: item.endTime,
              timeLimitMinutes: item.timeLimitMinutes,
              videoSource: item.videoUrl ? "link" : "upload",
              videoUrl: item.videoUrl,
              resourceSource: item.resourceUrl ? "link" : "upload",
              resourceUrl: item.resourceUrl,
              classId:
                item.classId ||
                (type === "resource" ? previousClass?.id || "" : ""),
              quiz:
                questions.length > 0
                  ? {
                      quizTitle: item.quiz.quizTitle,
                      totalMark: item.quiz.totalMark,
                      passingScore: item.quiz.passingScore,
                      timeLimit: item.quiz.timeLimit,
                      questions,
                    }
                  : createEmptyQuizBuilderValue(),
            };
          }),
        }))
      : [];

  return {
    slug: course.slug,
    status: course.status,
    courseType: course.courseType,
    categoryId: course.categoryId,
    batchName: course.batchName,
    price: course.price,
    originalPrice: course.originalPrice,
    totalModules: String(course.modules.length || ""),
    liveClasses: course.liveClasses,
    project: course.project,
    totalSeats: course.totalSeats ? String(course.totalSeats) : "",
    batchStartDate: course.batchStartDate,
    classTime: course.classTime,
    days,
    title: course.title,
    shortDescription: course.shortDescription,
    aboutCourse: course.aboutCourse,
    whatYouGet: course.whatYouGet,
    introVideoUrl: course.introVideoUrl,
    bannerUrl: course.bannerUrl,
    modules,
    extras: {
      tools: course.tools,
      instructor: course.instructor,
      certificateUrl: course.certificateUrl,
      reviews: course.reviews,
    },
  };
}

export function AdminCourseEditView({
  slug,
  section = "course",
}: {
  slug: string;
  section?: "course" | "curriculum";
}) {
  const t = useTranslations("adminCourseForm");
  const [initialValues, setInitialValues] = useState<AdminCourseFormInitialValues | null>(
    null,
  );
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    getAdminCourse(slug)
      .then((course) => {
        if (mounted) setInitialValues(toInitialValues(course));
      })
      .catch((error: unknown) => {
        if (mounted) setLoadError(courseApiErrorMessage(error, t("loadError")));
      });
    return () => {
      mounted = false;
    };
  }, [slug, t]);

  if (loadError) {
    return <p className="font-plus-jakarta-sans text-sm text-[#DC2626]">{loadError}</p>;
  }
  if (!initialValues) {
    return (
      <div className="flex flex-col gap-4" aria-busy="true" aria-live="polite" aria-label={t("editHeading")}>
        <div className="h-8 w-40 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
        <div className="h-48 animate-pulse rounded-[16px] bg-[#EEF0F3]" />
        <div className="h-32 animate-pulse rounded-[16px] bg-[#EEF0F3]" />
      </div>
    );
  }

  return (
    <AdminCourseFormView
      mode={section === "curriculum" ? "curriculum" : "edit"}
      initialValues={initialValues}
    />
  );
}
