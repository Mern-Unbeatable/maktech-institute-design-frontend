import { env } from "@/config/env";
import { ApiClient, ApiClientError } from "@/lib/http/ApiClient";

import type { AdminCourseCategoryDto } from "../types";

const AUTH_TOKEN_KEY = "maktech_auth_token";
const apiClient = new ApiClient(env.NEXT_PUBLIC_API_BASE_URL);

interface ApiEnvelope<T> {
  success: true;
  data: T;
}

interface ApiErrorBody {
  error?: { message?: string | string[] };
}

interface CategoryApiDto {
  id: string;
  name: { en: string; bn: string };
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

export function categoryApiErrorMessage(error: unknown, fallback: string): string {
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

function toAdminCategory(
  category: CategoryApiDto,
  locale: string,
): AdminCourseCategoryDto {
  const name =
    locale === "bn" && category.name.bn.trim()
      ? category.name.bn
      : category.name.en;
  return { id: category.id, name };
}

export async function listAdminCategories(
  locale: string,
): Promise<AdminCourseCategoryDto[]> {
  const response = await apiClient.get<ApiEnvelope<CategoryApiDto[]>>(
    "/categories",
  );
  return unwrap(response).map((category) => toAdminCategory(category, locale));
}

export async function createAdminCategory(
  name: string,
  locale: string,
): Promise<AdminCourseCategoryDto> {
  const response = await apiClient.post<ApiEnvelope<CategoryApiDto>>(
    "/categories",
    { name },
    { headers: authHeaders() },
  );
  return toAdminCategory(unwrap(response), locale);
}

export async function deleteAdminCategory(id: string): Promise<void> {
  await apiClient.delete(`/categories/${id}`, { headers: authHeaders() });
}
