import type { CourseExtrasDraft } from "./AdminCourseExtrasStep";
import {
  isSelfPacedCourseType,
  type CourseModuleDraft,
  type MediaSourceMode,
} from "./AdminCourseModulesStep";

export interface CourseDetailsDraft {
  courseType: string;
  categoryId: string;
  batchName: string;
  price: string;
  originalPrice: string;
  totalModules: string;
  liveClasses: string;
  project: string;
  totalSeats: string;
  batchStartDate: string;
  classTime: string;
  days: string[];
  title: string;
  shortDescription: string;
  aboutCourse: string;
  whatYouGet: string;
  videoSource: MediaSourceMode;
  videoFile: File | null;
  videoUrl: string;
  bannerSource: MediaSourceMode;
  bannerFile: File | null;
  bannerUrl: string;
}

function filled(value: string | null | undefined) {
  return Boolean(value?.trim());
}

function richTextFilled(value: string) {
  return filled(
    value
      .replace(/<[^>]*>/g, " ")
      .replace(/&nbsp;/gi, " ")
      .replace(/&amp;/gi, "&"),
  );
}

function mediaFilled(
  source: MediaSourceMode,
  file: File | null,
  url: string,
) {
  return source === "link" ? filled(url) : Boolean(file);
}

function classTimeFilled(value: string) {
  const [start = "", end = ""] = value.split("-").map((part) => part.trim());
  return filled(start) && filled(end);
}

export function isCourseDetailsComplete(details: CourseDetailsDraft) {
  return (
    filled(details.courseType) &&
    filled(details.categoryId) &&
    filled(details.batchName) &&
    filled(details.price) &&
    filled(details.originalPrice) &&
    filled(details.totalModules) &&
    filled(details.liveClasses) &&
    filled(details.project) &&
    filled(details.totalSeats) &&
    filled(details.batchStartDate) &&
    classTimeFilled(details.classTime) &&
    details.days.length > 0 &&
    filled(details.title) &&
    richTextFilled(details.shortDescription) &&
    richTextFilled(details.aboutCourse) &&
    richTextFilled(details.whatYouGet) &&
    mediaFilled(details.videoSource, details.videoFile, details.videoUrl) &&
    mediaFilled(details.bannerSource, details.bannerFile, details.bannerUrl)
  );
}

function isQuizComplete(item: CourseModuleDraft["items"][number]) {
  const quiz = item.quiz;
  if (
    !filled(quiz.quizTitle) ||
    !filled(quiz.totalMark) ||
    !filled(quiz.passingScore) ||
    !filled(quiz.timeLimit) ||
    quiz.questions.length === 0
  ) {
    return false;
  }

  return quiz.questions.every(
    (question) =>
      filled(question.questionText) &&
      question.options.length > 0 &&
      question.options.every((option) => filled(option.text)) &&
      filled(question.correctOptionId),
  );
}

function isModuleItemComplete(
  item: CourseModuleDraft["items"][number],
  selfPaced: boolean,
) {
  if (item.type === "quiz" && selfPaced) return isQuizComplete(item);
  if (!filled(item.name) || !filled(item.date)) return false;

  if (item.type === "class" && selfPaced) {
    return (
      filled(item.overview) &&
      mediaFilled(item.videoSource, item.videoFile, item.videoUrl)
    );
  }
  if (item.type === "class") {
    return filled(item.overview) && filled(item.startTime) && filled(item.endTime);
  }
  if (item.type === "resource") {
    return (
      filled(item.classId) &&
      mediaFilled(item.resourceSource, item.resourceFile, item.resourceUrl)
    );
  }
  if (item.type === "quiz") {
    return filled(item.timeLimitMinutes);
  }
  return true;
}

export function areCourseModulesComplete(
  modules: CourseModuleDraft[],
  courseType: string,
) {
  if (modules.length === 0) return false;
  const selfPaced = isSelfPacedCourseType(courseType);

  return modules.every(
    (mod) =>
      filled(mod.name) &&
      mod.items.length > 0 &&
      mod.items.every((item) => {
        if (
          item.type === "resource" &&
          !mod.items.some(
            (entry) => entry.type === "class" && entry.id === item.classId,
          )
        ) {
          return false;
        }
        return isModuleItemComplete(item, selfPaced);
      }),
  );
}

export function areCourseExtrasComplete(extras: CourseExtrasDraft | undefined) {
  if (!extras) return false;

  const toolsComplete =
    extras.tools.length > 0 &&
    extras.tools.every((tool) => mediaFilled(tool.source, tool.file, tool.url));

  return (
    toolsComplete &&
    filled(extras.instructorName) &&
    filled(extras.profession) &&
    mediaFilled(
      extras.instructorImageSource,
      extras.instructorImageFile,
      extras.instructorImageUrl,
    ) &&
    mediaFilled(
      extras.certificateSource,
      extras.certificateFile,
      extras.certificateUrl,
    ) &&
    extras.reviews.length > 0
  );
}
