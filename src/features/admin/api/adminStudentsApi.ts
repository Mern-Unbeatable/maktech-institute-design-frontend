import { env } from "@/config/env";
import { ApiClient, ApiClientError } from "@/lib/http/ApiClient";

import type {
  AdminManagedStudentDto,
  AdminStudentCourseOptionDto,
  AdminStudentManagementDto,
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

export type AdminStudentListStatus = "all" | "active" | "danger";

export interface AdminStudentListResponse extends AdminStudentManagementDto {
  students: AdminManagedStudentDto[];
  courseOptions: AdminStudentCourseOptionDto[];
  page: number;
  pageSize: number;
  total: number;
}

export interface AdminStudentDetailsResponse {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  progress: {
    averageScorePercentage: number;
    completedLessonsCount: number;
    remainingLessonsCount: number;
    testsCompletedCount: number;
    timeSpentText: string;
    timeSpentTextBn: string;
    leaderboard: [];
  };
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

export function studentApiErrorMessage(error: unknown, fallback: string): string {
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

export async function listAdminStudents(filters: {
  search?: string;
  courseId?: string;
  status?: AdminStudentListStatus;
  page?: number;
  limit?: number;
}): Promise<AdminStudentListResponse> {
  const search = filters.search?.trim();
  const response = await apiClient.get<ApiEnvelope<AdminStudentListResponse>>(
    "/admin/students",
    {
      headers: authHeaders(),
      params: {
        page: filters.page ?? 1,
        limit: filters.limit ?? 6,
        ...(search ? { search } : {}),
        ...(filters.courseId && filters.courseId !== "all"
          ? { courseId: filters.courseId }
          : {}),
        ...(filters.status && filters.status !== "all"
          ? { status: filters.status }
          : {}),
      },
    },
  );
  return unwrap(response);
}

export async function getAdminStudent(
  id: string,
): Promise<AdminStudentDetailsResponse> {
  const response = await apiClient.get<ApiEnvelope<AdminStudentDetailsResponse>>(
    `/admin/students/${id}`,
    { headers: authHeaders() },
  );
  return unwrap(response);
}
