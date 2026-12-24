import type {
  StudentAssignmentDto,
} from "./api/studentCoursesApi";
import type {
  StudentCourseLearningDetailsDto,
  StudentLearningItemDto,
  StudentQuizDto,
} from "./types";

export function pickLocale(locale: string, en: string, bn?: string) {
  return locale === "bn" && bn?.trim() ? bn : en;
}

export function localizeLearningItem(
  item: StudentLearningItemDto,
  locale: string,
): StudentLearningItemDto {
  return {
    ...item,
    title: pickLocale(locale, item.title, item.titleBn),
    description: pickLocale(locale, item.description ?? "", item.descriptionBn),
    instructionsOverview: pickLocale(
      locale,
      item.instructionsOverview ?? "",
      item.instructionsOverviewBn,
    ),
    instructionsRequirements:
      locale === "bn" && item.instructionsRequirementsBn?.length
        ? item.instructionsRequirementsBn
        : item.instructionsRequirements,
  };
}

export function localizeLearning(
  data: StudentCourseLearningDetailsDto,
  locale: string,
): StudentCourseLearningDetailsDto {
  return {
    ...data,
    courseTitle: pickLocale(locale, data.courseTitle, data.courseTitleBn),
    instructorProfession: pickLocale(
      locale,
      data.instructorProfession ?? "",
      data.instructorProfessionBn,
    ),
    modules: data.modules.map((mod) => ({
      ...mod,
      title: pickLocale(locale, mod.title, mod.titleBn),
      items: mod.items?.map((item) => localizeLearningItem(item, locale)),
    })),
  };
}

export function localizeQuiz(quiz: StudentQuizDto, locale: string): StudentQuizDto {
  return {
    ...quiz,
    title: pickLocale(locale, quiz.title, quiz.titleBn),
    courseTitle: pickLocale(locale, quiz.courseTitle ?? "", quiz.courseTitleBn),
    questions: quiz.questions.map((question) => ({
      ...question,
      question: pickLocale(locale, question.question, question.questionBn),
      options: question.options.map((option) => ({
        ...option,
        text: pickLocale(locale, option.text, option.textBn),
      })),
    })),
  };
}

export function localizeAssignment(
  assignment: StudentAssignmentDto,
  locale: string,
): StudentAssignmentDto {
  return {
    ...assignment,
    title: pickLocale(locale, assignment.title, assignment.titleBn),
    overview: pickLocale(locale, assignment.overview, assignment.overviewBn),
    requirements:
      locale === "bn" && assignment.requirementsBn?.length
        ? assignment.requirementsBn
        : assignment.requirements,
  };
}
