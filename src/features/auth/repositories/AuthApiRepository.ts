import type { ApiClient } from "@/lib/http/ApiClient";

import type {
  AuthUserDto,
  LoginCredentialsDto,
  LoginResponseDto,
  RegisterCredentialsDto,
  UserRole,
} from "../types";
import { AuthMockRepository } from "./AuthMockRepository";
import type { IAuthRepository } from "./IAuthRepository";

export class AuthApiRepository implements IAuthRepository {
  private readonly fallback = new AuthMockRepository();

  constructor(private readonly apiClient: ApiClient) {}

  public async login(credentials: LoginCredentialsDto): Promise<LoginResponseDto> {
    try {
      const response = await this.apiClient.post<LoginResponseDto>("/auth/login", credentials);
      return response;
    } catch {
      // Fallback to mock repository when remote API endpoint is not yet live
      return this.fallback.login(credentials);
    }
  }

  public async register(
    credentials: RegisterCredentialsDto,
  ): Promise<LoginResponseDto> {
    try {
      const response = await this.apiClient.post<LoginResponseDto>(
        "/auth/register",
        credentials,
      );
      return response;
    } catch {
      return this.fallback.register(credentials);
    }
  }

  public async loginAsDemo(role: UserRole): Promise<LoginResponseDto> {
    return this.fallback.loginAsDemo(role);
  }

  public async getCurrentUser(): Promise<AuthUserDto | null> {
    try {
      const user = await this.apiClient.get<AuthUserDto>("/auth/me");
      return user;
    } catch {
      return this.fallback.getCurrentUser();
    }
  }

  public async logout(): Promise<void> {
    try {
      await this.apiClient.post("/auth/logout", {});
    } catch {
      await this.fallback.logout();
    }
  }
}

