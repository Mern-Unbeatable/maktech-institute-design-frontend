import { env } from "@/config/env";
import { ApiClient } from "@/lib/http/ApiClient";

interface ApiEnvelope<T> {
  success: true;
  data: T;
}

const apiClient = new ApiClient(env.NEXT_PUBLIC_API_BASE_URL);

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

export async function requestPasswordReset(email: string): Promise<void> {
  await apiClient.post("/auth/password-reset", { email });
}

export async function verifyPasswordResetOtp(
  email: string,
  otp: string,
): Promise<string> {
  const response = await apiClient.post<ApiEnvelope<{ resetToken: string }>>(
    "/auth/otp",
    { email, otp },
  );
  return unwrap(response).resetToken;
}

export async function changePassword(
  resetToken: string,
  password: string,
): Promise<void> {
  await apiClient.post(
    "/auth/change-password",
    { password },
    { headers: { Authorization: `Bearer ${resetToken}` } },
  );
}
