import { env } from "@/config/env";
import { ApiClient, ApiClientError } from "@/lib/http/ApiClient";

import type {
  StudentCourseLearningDetailsDto,
  StudentQuizDto,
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

export interface StudentAssignmentDto {
  lessonId: string;
  title: string;
  titleBn?: string;
  overview: string;
  overviewBn?: string;
  requirements: string[];
  requirementsBn?: string[];
  dueDate: string;
  points: number;
  status: "evaluated" | "pending" | "not_submitted";
  score: number | null;
  feedback: string;
  fileUrl: string;
  link: string;
  notes: string;
  recheckRequested: boolean;
}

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

function authHeaders(): Record<string, string> {
  const token =
    typeof window === "undefined" ? null : localStorage.getItem(AUTH_TOKEN_KEY);
  if (!token) throw new Error("AUTH_REQUIRED");
  return { Authorization: `Bearer ${token}` };
}

export function studentCourseApiErrorMessage(error: unknown, fallback: string) {
  if (error instanceof Error && error.message === "AUTH_REQUIRED") return fallback;
  if (!(error instanceof ApiClientError)) return fallback;
  const body = error.data as ApiErrorBody | undefined;
  const message = body?.error?.message;
  if (Array.isArray(message)) return message[0] ?? fallback;
  if (typeof message === "string" && message.length > 0) return message;
  return fallback;
}

export interface StudentEnrolledCourseDto {
  id: string;
  slug: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  thumbnail: string;
  type: "live" | "offline" | "recorded" | "free";
  badges: string[];
  badgesBn: string[];
  completedLessons: number;
  totalLessons: number;
  progressPercent: number;
}

export interface CatalogCourseDto {
  id: string;
  slug: string;
  categoryId: string;
  title: string;
  titleBn: string;
  description: string;
  descriptionBn: string;
  thumbnail: string;
  courseType: "live" | "offline" | "recorded" | "free";
  badges: string[];
  badgesBn: string[];
  startDate: string;
  seatsAvailable: number;
  totalSeats: number;
}

export interface PublicCategoryDto {
  id: string;
  key: string;
  name: { en: string; bn: string };
  icon: string | null;
}

export interface StudentBookmarkDto {
  lessonId: string;
  courseSlug: string;
  courseTitle: string;
  courseTitleBn: string;
  lessonTitle: string;
  lessonTitleBn: string;
  moduleTitle: string;
  moduleTitleBn: string;
  dateText: string;
  unlocked: boolean;
  createdAt: string;
}

export async function listStudentBookmarks() {
  const response = await apiClient.get<ApiEnvelope<{ bookmarks: StudentBookmarkDto[] }>>(
    "/student/courses/bookmarks",
    { headers: authHeaders() },
  );
  return unwrap(response).bookmarks;
}

export async function listStudentCourses() {
  const response = await apiClient.get<ApiEnvelope<{ courses: StudentEnrolledCourseDto[] }>>(
    "/student/courses",
    { headers: authHeaders() },
  );
  return unwrap(response).courses;
}

export async function listPublicCategories() {
  const response = await apiClient.get<ApiEnvelope<PublicCategoryDto[]>>("/categories");
  return unwrap(response);
}

export async function listCatalogCourses(courseType?: CatalogCourseDto["courseType"]) {
  const query = courseType ? `?courseType=${courseType}` : "";
  const response = await apiClient.get<ApiEnvelope<{ courses: CatalogCourseDto[] }>>(
    `/courses/catalog${query}`,
  );
  return unwrap(response).courses;
}

export async function enrollFreeCourse(idOrSlug: string) {
  const response = await apiClient.post<ApiEnvelope<{ slug: string; enrolled: boolean }>>(
    `/student/courses/${encodeURIComponent(idOrSlug)}/enroll`,
    {},
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function getStudentCourse(slug: string) {
  const response = await apiClient.get<ApiEnvelope<StudentCourseLearningDetailsDto>>(
    `/student/courses/${slug}`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function saveStudentLessonProgress(
  slug: string,
  lessonId: string,
  completed: boolean,
) {
  const response = await apiClient.patch<ApiEnvelope<{ id: string; completed: boolean }>>(
    `/student/courses/${slug}/lessons/${lessonId}/progress`,
    { completed },
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function getStudentQuiz(slug: string, lessonId: string) {
  const response = await apiClient.get<ApiEnvelope<StudentQuizDto>>(
    `/student/courses/${slug}/lessons/${lessonId}/quiz`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function submitStudentQuiz(
  slug: string,
  lessonId: string,
  answers: Array<{ questionId: string; optionId: string }>,
) {
  const response = await apiClient.post<ApiEnvelope<StudentQuizDto>>(
    `/student/courses/${slug}/lessons/${lessonId}/quiz`,
    { answers },
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function getStudentAssignment(slug: string, lessonId: string) {
  const response = await apiClient.get<ApiEnvelope<StudentAssignmentDto>>(
    `/student/courses/${slug}/lessons/${lessonId}/assignment`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function uploadStudentCourseMedia(file: File) {
  const body = new FormData();
  body.append("file", file);
  const response = await apiClient.post<ApiEnvelope<{ url: string }>>(
    "/student/courses/media",
    body,
    { headers: authHeaders() },
  );
  return unwrap(response).url;
}

export async function submitStudentAssignment(
  slug: string,
  lessonId: string,
  payload: { fileUrl?: string; link?: string; notes?: string },
) {
  const response = await apiClient.post<ApiEnvelope<StudentAssignmentDto>>(
    `/student/courses/${slug}/lessons/${lessonId}/assignment`,
    payload,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function recheckStudentAssignment(slug: string, lessonId: string) {
  const response = await apiClient.post<ApiEnvelope<StudentAssignmentDto>>(
    `/student/courses/${slug}/lessons/${lessonId}/assignment/recheck`,
    {},
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function getStudentLessonNote(slug: string, lessonId: string) {
  const response = await apiClient.get<ApiEnvelope<{ lessonId: string; body: string }>>(
    `/student/courses/${slug}/lessons/${lessonId}/notes`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function saveStudentLessonNote(
  slug: string,
  lessonId: string,
  body: string,
) {
  const response = await apiClient.put<ApiEnvelope<{ lessonId: string; body: string }>>(
    `/student/courses/${slug}/lessons/${lessonId}/notes`,
    { body },
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function addStudentBookmark(slug: string, lessonId: string) {
  const response = await apiClient.post<ApiEnvelope<{ lessonIds: string[] }>>(
    `/student/courses/${slug}/lessons/${lessonId}/bookmark`,
    {},
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function removeStudentBookmark(slug: string, lessonId: string) {
  const response = await apiClient.delete<ApiEnvelope<{ lessonIds: string[] }>>(
    `/student/courses/${slug}/lessons/${lessonId}/bookmark`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}
