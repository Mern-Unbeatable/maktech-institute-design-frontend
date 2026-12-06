export type UserRole = "student" | "instructor" | "affiliate" | "admin";

export interface AuthUserDto {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  headline?: string;
  avatar?: string;
  joinedAt?: string;
}

export interface LoginCredentialsDto {
  email: string;
  password: string;
  rememberMe?: boolean;
}

export interface LoginResponseDto {
  success: boolean;
  message?: string;
  user: AuthUserDto;
  token: string;
  redirectTo: string;
}

export interface DemoAccountDto {
  role: UserRole;
  name: string;
  email: string;
  password: string;
  headline: string;
  dashboardPath: string;
  roleBadge: string;
  description: string;
}

