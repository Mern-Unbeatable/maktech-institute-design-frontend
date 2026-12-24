import { ApiClientError, type ApiClient } from "@/lib/http/ApiClient";

import type {
  AuthUserDto,
  LoginCredentialsDto,
  LoginResponseDto,
  RegisterCredentialsDto,
  UserRole,
} from "../types";
import { AuthMockRepository } from "./AuthMockRepository";
import type { IAuthRepository } from "./IAuthRepository";

const AUTH_STORAGE_KEY = "maktech_auth_session";
const AUTH_TOKEN_KEY = "maktech_auth_token";

interface ApiEnvelope<T> {
  success: true;
  data: T;
}

interface ApiErrorBody {
  error?: { message?: string | string[] };
}

function persistSession(user: AuthUserDto, token: string): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
    localStorage.setItem(AUTH_TOKEN_KEY, token);
  } catch {
    // Storage unavailable
  }
}

function clearSession(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(AUTH_STORAGE_KEY);
    localStorage.removeItem(AUTH_TOKEN_KEY);
  } catch {
    // Storage unavailable
  }
}

function readToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return localStorage.getItem(AUTH_TOKEN_KEY);
  } catch {
    return null;
  }
}

function errorMessage(error: unknown, fallback: string): string {
  if (!(error instanceof ApiClientError)) return fallback;
  const body = error.data as ApiErrorBody | undefined;
  const message = body?.error?.message;
  if (Array.isArray(message)) return message[0] ?? fallback;
  if (typeof message === "string" && message.length > 0) return message;
  return fallback;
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

export class AuthApiRepository implements IAuthRepository {
  private readonly fallback = new AuthMockRepository();

  constructor(private readonly apiClient: ApiClient) {}

  public async login(credentials: LoginCredentialsDto): Promise<LoginResponseDto> {
    try {
      const response = await this.apiClient.post<
        ApiEnvelope<{ user: AuthUserDto; token: string; redirectTo: string }>
      >("/auth/login", credentials);
      const data = unwrap(response);
      persistSession(data.user, data.token);
      return {
        success: true,
        user: data.user,
        token: data.token,
        redirectTo: data.redirectTo,
      };
    } catch (error) {
      if (error instanceof ApiClientError && error.status >= 400) {
        return {
          success: false,
          message: errorMessage(error, "Invalid email or password."),
          redirectTo: "/login",
        };
      }
      throw error;
    }
  }

  public async register(
    credentials: RegisterCredentialsDto,
  ): Promise<LoginResponseDto> {
    try {
      const response = await this.apiClient.post<
        ApiEnvelope<{ user: AuthUserDto; token: string; redirectTo: string }>
      >("/auth/register", credentials);
      const data = unwrap(response);
      persistSession(data.user, data.token);
      return {
        success: true,
        user: data.user,
        token: data.token,
        redirectTo: data.redirectTo,
      };
    } catch (error) {
      if (error instanceof ApiClientError && error.status >= 400) {
        return {
          success: false,
          message: errorMessage(
            error,
            "Unable to create your account right now.",
          ),
          redirectTo: "/signup",
        };
      }
      throw error;
    }
  }

  public async loginAsDemo(role: UserRole): Promise<LoginResponseDto> {
    clearSession();
    return this.fallback.loginAsDemo(role);
  }

  public async getCurrentUser(): Promise<AuthUserDto | null> {
    const token = readToken();
    if (!token) {
      return this.fallback.getCurrentUser();
    }

    try {
      const response = await this.apiClient.get<ApiEnvelope<AuthUserDto>>(
        "/auth/me",
        { headers: { Authorization: `Bearer ${token}` } },
      );
      const user = unwrap(response);
      persistSession(user, token);
      return user;
    } catch (error) {
      if (error instanceof ApiClientError && error.status === 401) {
        clearSession();
        return null;
      }
      // Rate limit or outage: the token may still be valid, keep the saved user
      return this.fallback.getCurrentUser();
    }
  }

  public async logout(): Promise<void> {
    const token = readToken();
    try {
      if (token) {
        await this.apiClient.post("/auth/logout", {}, {
          headers: { Authorization: `Bearer ${token}` },
        });
      }
    } catch {
      // Token is discarded locally either way
    }
    clearSession();
    await this.fallback.logout();
  }
}
