import type { IAuthRepository } from "../repositories/IAuthRepository";
import type { AuthUserDto, LoginCredentialsDto, LoginResponseDto, UserRole } from "../types";

export class AuthService {
  constructor(private readonly repository: IAuthRepository) {}

  public async login(credentials: LoginCredentialsDto): Promise<LoginResponseDto> {
    return this.repository.login(credentials);
  }

  public async loginAsDemo(role: UserRole): Promise<LoginResponseDto> {
    return this.repository.loginAsDemo(role);
  }

  public async getCurrentUser(): Promise<AuthUserDto | null> {
    return this.repository.getCurrentUser();
  }

  public async logout(): Promise<void> {
    return this.repository.logout();
  }
}

