import { env } from "@/config/env";
import { ApiClient, ApiClientError } from "@/lib/http/ApiClient";

const AUTH_TOKEN_KEY = "maktech_auth_token";
const apiClient = new ApiClient(env.NEXT_PUBLIC_API_BASE_URL);

interface ApiEnvelope<T> {
  success: true;
  data: T;
}

interface ApiErrorBody {
  error?: { message?: string | string[] };
}

export type AdminCoursePeriod = "30d" | "90d" | "all";
export type AdminCourseSaveStatus = "draft" | "upcoming" | "active" | "completed";
export type AdminCourseListStatus = "all" | AdminCourseSaveStatus;

export interface CreateAdminCoursePayload {
  status: AdminCourseSaveStatus;
  courseType: string;
  categoryId: string;
  batchName?: string;
  price?: string;
  originalPrice?: string;
  liveClasses?: string;
  project?: string;
  totalSeats?: string;
  batchStartDate?: string;
  classTime?: string;
  days?: string[];
  title: string;
  shortDescription?: string;
  aboutCourse?: string;
  whatYouGet?: string;
  introVideoUrl?: string;
  bannerUrl: string;
  modules: Array<{
    id?: string;
    name: string;
    items: Array<{
      id?: string;
      clientId?: string;
      type: string;
      name: string;
      description?: string;
      classId?: string;
      date?: string;
      startTime?: string;
      endTime?: string;
      timeLimitMinutes?: string;
      videoSource?: string;
      videoUrl?: string;
      resourceSource?: string;
      resourceUrl?: string;
      quiz?: {
        quizTitle?: string;
        totalMark?: string;
        passingScore?: string;
        timeLimit?: string;
        questions?: Array<{
          questionText: string;
          mark: number;
          correctLetter: string;
          options: Array<{ letter: string; text: string }>;
        }>;
      };
    }>;
  }>;
  tools?: Array<{ name?: string; logoUrl: string }>;
  instructor?: { name?: string; profession?: string; imageUrl?: string };
  certificateUrl?: string;
  reviews?: Array<{ reviewerName: string; rating: number; text: string }>;
}

export interface CreatedAdminCourse {
  id: string;
  slug: string;
  status: string;
}

export interface AdminCourseListResponse {
  stats: Array<{ id: string; labelKey: string; value: string }>;
  courses: Array<{
    id: string;
    slug: string;
    title: string;
    titleBn: string;
    description: string;
    descriptionBn: string;
    thumbnail: string;
    badges: string[];
    badgesBn: string[];
    status: "active" | "completed" | "upcoming" | "draft";
    availableSeats: number;
    totalSeats: number;
    price: number;
    originalPrice?: number;
    discountPercent?: number;
    startDate?: string;
    startDateBn?: string;
    href: string;
  }>;
}

export interface AdminCourseFormResponse {
  id: string;
  slug: string;
  status: AdminCourseSaveStatus;
  courseType: string;
  categoryId: string;
  batchName: string;
  batchNameBn?: string;
  price: string;
  originalPrice: string;
  liveClasses: string;
  project: string;
  batchStartDate: string;
  classTime: string;
  days: string[];
  title: string;
  titleBn?: string;
  shortDescription: string;
  shortDescriptionBn?: string;
  aboutCourse: string;
  aboutCourseBn?: string;
  whatYouGet: string;
  whatYouGetBn?: string;
  learningOutcomes: string[];
  learningOutcomesBn?: string[];
  introVideoUrl: string;
  bannerUrl: string;
  modules: Array<{
    id: string;
    name: string;
    items: Array<{
      id: string;
      type: string;
      name: string;
      description: string;
      classId: string;
      date: string;
      startTime: string;
      endTime: string;
      timeLimitMinutes: string;
      videoUrl: string;
      resourceUrl: string;
      quiz: {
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
      };
    }>;
  }>;
  tools: Array<{ name: string; logoUrl: string }>;
  instructor: {
    name: string;
    profession: string;
    professionBn?: string;
    imageUrl: string;
  };
  certificateUrl: string;
  reviews: Array<{
    reviewerName: string;
    rating: number;
    text: string;
    textBn?: string;
  }>;
  totalSeats: number;
  availableSeats: number;
}

export type AdminCourseDetailsResponse = Omit<
  AdminCourseFormResponse,
  "status" | "days" | "modules"
> & { modulesCount: number };

export interface AdminCourseClassesResponse {
  slug: string;
  title: string;
  titleBn?: string;
  modules: Array<{
    name: string;
    nameBn?: string;
    items: Array<{ type: string; name: string; nameBn?: string; date: string }>;
  }>;
}

export type AdminCourseStudentStatus = "all" | "active" | "inactive";

export interface AdminCourseStudentsResponse {
  students: Array<{
    id: string;
    name: string;
    email: string;
    enrolledDate: string;
    enrolledDateBn: string;
    progressPercent: number;
    attendancePercent: number;
    statusTone: "active" | "danger";
  }>;
  page: number;
  pageSize: number;
  total: number;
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

export function courseApiErrorMessage(error: unknown, fallback: string): string {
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

export async function uploadAdminCourseMedia(file: File): Promise<string> {
  const body = new FormData();
  body.append("file", file);
  const response = await fetch(
    `${env.NEXT_PUBLIC_API_BASE_URL.replace(/\/$/, "")}/courses/media`,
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

export async function createAdminCourse(
  payload: CreateAdminCoursePayload,
): Promise<CreatedAdminCourse> {
  const response = await apiClient.post<ApiEnvelope<CreatedAdminCourse>>(
    "/courses",
    payload,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function listAdminCourses(
  period: AdminCoursePeriod,
  filters?: { search?: string; status?: AdminCourseListStatus },
): Promise<AdminCourseListResponse> {
  const search = filters?.search?.trim();
  const status = filters?.status;
  const response = await apiClient.get<ApiEnvelope<AdminCourseListResponse>>(
    "/courses",
    {
      headers: authHeaders(),
      params: {
        period,
        ...(search ? { search } : {}),
        ...(status && status !== "all" ? { status } : {}),
      },
    },
  );
  return unwrap(response);
}

export async function getAdminCourseDetails(
  idOrSlug: string,
): Promise<AdminCourseDetailsResponse> {
  const response = await apiClient.get<ApiEnvelope<AdminCourseDetailsResponse>>(
    `/courses/${idOrSlug}/details`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function getAdminCourseClasses(
  idOrSlug: string,
): Promise<AdminCourseClassesResponse> {
  const response = await apiClient.get<ApiEnvelope<AdminCourseClassesResponse>>(
    `/courses/${idOrSlug}/classes`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function listAdminCourseStudents(
  idOrSlug: string,
  query: {
    search?: string;
    status?: AdminCourseStudentStatus;
    page?: number;
    limit?: number;
  },
): Promise<AdminCourseStudentsResponse> {
  const search = query.search?.trim();
  const response = await apiClient.get<ApiEnvelope<AdminCourseStudentsResponse>>(
    `/courses/${idOrSlug}/students`,
    {
      headers: authHeaders(),
      params: {
        page: query.page ?? 1,
        limit: query.limit ?? 7,
        ...(search ? { search } : {}),
        ...(query.status && query.status !== "all" ? { status: query.status } : {}),
      },
    },
  );
  return unwrap(response);
}

export async function getAdminCourse(
  idOrSlug: string,
): Promise<AdminCourseFormResponse> {
  const response = await apiClient.get<ApiEnvelope<AdminCourseFormResponse>>(
    `/courses/${idOrSlug}`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function updateAdminCourse(
  idOrSlug: string,
  payload: CreateAdminCoursePayload,
): Promise<CreatedAdminCourse> {
  const response = await apiClient.patch<ApiEnvelope<CreatedAdminCourse>>(
    `/courses/${idOrSlug}`,
    payload,
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function updateAdminCourseCurriculum(
  idOrSlug: string,
  modules: CreateAdminCoursePayload["modules"],
): Promise<CreatedAdminCourse> {
  const response = await apiClient.patch<ApiEnvelope<CreatedAdminCourse>>(
    `/courses/${idOrSlug}/curriculum`,
    { modules },
    { headers: authHeaders() },
  );
  return unwrap(response);
}

export async function deleteAdminCourse(idOrSlug: string): Promise<void> {
  await apiClient.delete<ApiEnvelope<{ id: string }>>(`/courses/${idOrSlug}`, {
    headers: authHeaders(),
  });
}
