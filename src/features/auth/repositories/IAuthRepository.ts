import type { AuthUserDto, LoginCredentialsDto, LoginResponseDto, UserRole } from "../types";

export interface IAuthRepository {
  login(credentials: LoginCredentialsDto): Promise<LoginResponseDto>;
  loginAsDemo(role: UserRole): Promise<LoginResponseDto>;
  getCurrentUser(): Promise<AuthUserDto | null>;
  logout(): Promise<void>;
}

