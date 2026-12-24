import type {
  AuthUserDto,
  LoginCredentialsDto,
  LoginResponseDto,
  RegisterCredentialsDto,
  UserRole,
} from "../types";

export interface IAuthRepository {
  login(credentials: LoginCredentialsDto): Promise<LoginResponseDto>;
  register(credentials: RegisterCredentialsDto): Promise<LoginResponseDto>;
  loginAsDemo(role: UserRole): Promise<LoginResponseDto>;
  getCurrentUser(): Promise<AuthUserDto | null>;
  logout(): Promise<void>;
}
