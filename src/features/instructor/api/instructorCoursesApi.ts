import { env } from "@/config/env";
import { ApiClient, ApiClientError } from "@/lib/http/ApiClient";

import type {
  InstructorAssignedCourseDto,
  InstructorCourseModulesPageDataDto,
  InstructorCreateAssignmentDataDto,
  InstructorCreateQuizDataDto,
  InstructorModuleItemAction,
  InstructorModuleItemType,
} from "../types";

const AUTH_TOKEN_KEY = "maktech_auth_token";
const apiClient = new ApiClient(env.NEXT_PUBLIC_API_BASE_URL);

interface ApiEnvelope<T> {
  success: true;
  data: T;
}

interface ApiErrorBody {
  error?: { message?: string | string[] };
}

interface InstructorCourseListResponse {
  courses: InstructorAssignedCourseDto[];
}

interface InstructorCourseModulesResponse {
  courseSlug: string;
  courseTitle: string;
  courseTitleBn?: string;
  modulesCount: number;
  classesCount: number;
  projectsCount: number;
  resourcesCount: number;
  modules: Array<{
    id: string;
    number: string;
    title: string;
    titleBn?: string;
    classesCount: number;
    projectsCount: number;
    resourcesCount: number;
    quizCount?: number;
    items: Array<{
      id: string;
      title: string;
      titleBn?: string;
      type: string;
      dateText: string;
      completed?: boolean;
      actionType: InstructorModuleItemAction;
      meetingUrl?: string;
      videoUrl?: string;
      resourceFileUrl?: string;
    }>;
  }>;
}

interface InstructorQuizResponse {
  courseSlug: string;
  courseTitle: string;
  quizTitle: string;
  totalMark: string;
  passingScore: string;
  timeLimit: string;
  questions: Array<{
    questionText: string;
    mark: number;
    correctLetter: string;
    options: Array<{ letter: string; text: string }>;
  }>;
}

interface InstructorAssignmentResponse {
  courseSlug: string;
  courseTitle: string;
  assignmentTitle: string;
  overview: string;
  dueDate: string;
  totalMarks: string;
  passingScore: string;
  requirements: string[];
}

const BADGES: Record<
  InstructorModuleItemType,
  { label: string; labelBn: string }
> = {
  live_class: { label: "Live Class", labelBn: "লাইভ ক্লাস" },
  resources: { label: "Resources", labelBn: "রিসোর্স" },
  assignment: { label: "Assignment", labelBn: "অ্যাসাইনমেন্ট" },
  quiz: { label: "Quiz", labelBn: "কুইজ" },
};

function unwrap<T>(payload: ApiEnvelope<T> | T): T {
  if (
    payload &&
    typeof payload === "object" &&
    "data" in payload &&
    (payload as ApiEnvelope<T>).data !== undefined
  ) {
    return (payload as ApiEnvelope<T>).data;
  }
  return payload as T;
}

function readToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

function authHeaders(): Record<string, string> {
  const token = readToken();
  if (!token) {
    throw new Error("AUTH_REQUIRED");
  }
  return { Authorization: `Bearer ${token}` };
}

export function instructorCourseApiErrorMessage(
  error: unknown,
  fallback: string,
): string {
  if (error instanceof Error && error.message === "AUTH_REQUIRED") {
    return fallback;
  }
  if (!(error instanceof ApiClientError)) return fallback;
  const body = error.data as ApiErrorBody | undefined;
  const message = body?.error?.message;
  if (Array.isArray(message)) return message[0] ?? fallback;
  if (typeof message === "string" && message.length > 0) return message;
  return fallback;
}

function mapItemType(type: string): InstructorModuleItemType {
  if (type === "live_class" || type === "video" || type === "recording") {
    return "live_class";
  }
  if (type === "resources" || type === "assignment" || type === "quiz") {
    return type;
  }
  return "resources";
}

export function toApiDueDate(value: string): string {
  const trimmed = value.trim();
  if (!trimmed) return "";
  if (/^\d{4}-\d{2}-\d{2}$/.test(trimmed)) return trimmed;
  const parsed = new Date(trimmed);
  if (Number.isNaN(parsed.getTime())) return trimmed;
  return parsed.toISOString().slice(0, 10);
}

export function mapInstructorCourseModules(
  payload: InstructorCourseModulesResponse,
): InstructorCourseModulesPageDataDto {
  return {
    courseSlug: payload.courseSlug,
    courseTitle: payload.courseTitle,
    courseTitleBn: payload.courseTitleBn,
    modulesCount: payload.modulesCount,
    classesCount: payload.classesCount,
    projectsCount: payload.projectsCount,
    resourcesCount: payload.resourcesCount,
    modules: payload.modules.map((mod) => ({
      ...mod,
      items: mod.items.map((item) => {
        const type = mapItemType(item.type);
        const badge = BADGES[type];
        return {
          id: item.id,
          title: item.title,
          titleBn: item.titleBn,
          type,
          badgeLabel: badge.label,
          badgeLabelBn: badge.labelBn,
          dateText: item.dateText,
          dateTextBn: item.dateText,
          completed: item.completed,
          actionType:
            type === "live_class" && item.type !== "live_class"
              ? "upload_record"
              : item.actionType,
          meetingUrl: item.meetingUrl,
          resourceFileUrl: item.resourceFileUrl,
        };
      }),
    })),
  };
}

export function mapInstructorQuiz(
  payload: InstructorQuizResponse,
): InstructorCreateQuizDataDto {
  const questions =
    payload.questions.length > 0
      ? payload.questions.map((question, index) => ({
          id: `q-${index + 1}`,
          questionNumber: index + 1,
          mark: question.mark,
          questionText: question.questionText,
          correctOptionId: question.correctLetter,
          options: question.options.map((option) => ({
            id: option.letter,
            letter: option.letter,
            text: option.text,
          })),
        }))
      : [
          {
            id: "q-1",
            questionNumber: 1,
            mark: 1,
            questionText: "",
            correctOptionId: "A",
            options: ["A", "B", "C", "D"].map((letter) => ({
              id: letter,
              letter,
              text: "",
            })),
          },
        ];

  return {
    courseSlug: payload.courseSlug,
    courseTitle: payload.courseTitle,
    quizTitle: payload.quizTitle,
    totalMark: payload.totalMark,
    passingScore: payload.passingScore,
    timeLimit: payload.timeLimit,
    questions,
  };
}

export function mapInstructorAssignment(
  payload: InstructorAssignmentResponse,
): InstructorCreateAssignmentDataDto {
  return {
    courseSlug: payload.courseSlug,
    courseTitle: payload.courseTitle,
    assignmentTitle: payload.assignmentTitle,
    greeting: "",
    overview: payload.overview,
    expectationsHighlight: "",
    totalMarks: payload.totalMarks,
    passingScore: payload.passingScore,
    dueDate: payload.dueDate,
    requirements: payload.requirements.map((text, index) => ({
      id: `req-${index + 1}`,
      text,
    })),
    submissionSteps: [],
    referenceFiles: [],
  };
}

export async function listInstructorCourses(): Promise<
  InstructorAssignedCourseDto[]
> {
  const response = await apiClient.get<ApiEnvelope<InstructorCourseListResponse>>(
    "/instructor/courses",
    { headers: authHeaders() },
  );
  return unwrap(response).courses.map((course) => ({
    ...course,
    thumbnail: course.thumbnail || "",
  }));
}

export async function getInstructorCourse(
  idOrSlug: string,
): Promise<InstructorCourseModulesPageDataDto> {
  const response = await apiClient.get<
    ApiEnvelope<InstructorCourseModulesResponse>
  >(`/instructor/courses/${idOrSlug}`, { headers: authHeaders() });
  return mapInstructorCourseModules(unwrap(response));
}

export async function uploadInstructorCourseMedia(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const response = await fetch(
    `${env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, "")}/instructor/courses/media`,
    {
      method: "POST",
      headers: authHeaders(),
      body,
    },
  );
  const payload = (await response.json()) as ApiEnvelope<{ url: string }> &
    ApiErrorBody;
  if (!response.ok) {
    throw new ApiClientError(
      response.status,
      response.statusText,
      payload,
      response.url,
    );
  }
  return unwrap(payload).url;
}

export async function saveInstructorLessonRecording(
  courseId: string,
  lessonId: string,
  payload: { videoUrl: string; title?: string },
): Promise<void> {
  await apiClient.post(
    `/instructor/courses/${courseId}/lessons/${lessonId}/recording`,
    payload,
    { headers: authHeaders() },
  );
}

export async function saveInstructorLiveLink(
  courseId: string,
  lessonId: string,
  meetingUrl: string,
): Promise<void> {
  await apiClient.patch(
    `/instructor/courses/${courseId}/lessons/${lessonId}/live-link`,
    { meetingUrl },
    { headers: authHeaders() },
  );
}

export async function saveInstructorLessonResources(
  courseId: string,
  lessonId: string,
  payload: { resourceUrl: string; title?: string },
): Promise<void> {
  await apiClient.post(
    `/instructor/courses/${courseId}/lessons/${lessonId}/resources`,
    payload,
    { headers: authHeaders() },
  );
}

export async function getInstructorQuiz(
  courseId: string,
  lessonId: string,
): Promise<InstructorCreateQuizDataDto> {
  const response = await apiClient.get<ApiEnvelope<InstructorQuizResponse>>(
    `/instructor/courses/${courseId}/lessons/${lessonId}/quiz`,
    { headers: authHeaders() },
  );
  return mapInstructorQuiz(unwrap(response));
}

export async function saveInstructorQuiz(
  courseId: string,
  lessonId: string,
  payload: {
    quizTitle: string;
    totalMark: string;
    passingScore: string;
    timeLimit: string;
    questions: Array<{
      questionText: string;
      mark: number;
      correctLetter: string;
      options: Array<{ letter: string; text: string }>;
    }>;
  },
): Promise<InstructorCreateQuizDataDto> {
  const response = await apiClient.put<ApiEnvelope<InstructorQuizResponse>>(
    `/instructor/courses/${courseId}/lessons/${lessonId}/quiz`,
    payload,
    { headers: authHeaders() },
  );
  return mapInstructorQuiz(unwrap(response));
}

export async function getInstructorAssignment(
  courseId: string,
  lessonId: string,
): Promise<InstructorCreateAssignmentDataDto> {
  const response = await apiClient.get<ApiEnvelope<InstructorAssignmentResponse>>(
    `/instructor/courses/${courseId}/lessons/${lessonId}/assignment`,
    { headers: authHeaders() },
  );
  return mapInstructorAssignment(unwrap(response));
}

export async function saveInstructorAssignment(
  courseId: string,
  lessonId: string,
  payload: {
    assignmentTitle: string;
    overview?: string;
    dueDate?: string;
    totalMarks?: string;
    passingScore?: string;
    requirements?: string[];
  },
): Promise<InstructorCreateAssignmentDataDto> {
  const response = await apiClient.put<ApiEnvelope<InstructorAssignmentResponse>>(
    `/instructor/courses/${courseId}/lessons/${lessonId}/assignment`,
    payload,
    { headers: authHeaders() },
  );
  return mapInstructorAssignment(unwrap(response));
}

export function firstLessonId(
  course: InstructorCourseModulesPageDataDto,
  type: InstructorModuleItemType,
): string | null {
  for (const mod of course.modules) {
    const match = mod.items?.find((item) => item.type === type);
    if (match) return match.id;
  }
  return null;
}
