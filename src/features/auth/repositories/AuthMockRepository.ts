import { DEMO_ACCOUNTS } from "../mocks/authMockData";
import type { AuthUserDto, LoginCredentialsDto, LoginResponseDto, UserRole } from "../types";
import type { IAuthRepository } from "./IAuthRepository";

const AUTH_STORAGE_KEY = "maktech_auth_session";

export class AuthMockRepository implements IAuthRepository {
  public async login(credentials: LoginCredentialsDto): Promise<LoginResponseDto> {
    // Artificial latency for authentic response feel
    await new Promise((resolve) => setTimeout(resolve, 600));

    const normalizedEmail = credentials.email.trim().toLowerCase();

    // Check if email matches any demo account
    const matchedRole = (Object.keys(DEMO_ACCOUNTS) as UserRole[]).find(
      (role) => DEMO_ACCOUNTS[role].email.toLowerCase() === normalizedEmail,
    );

    let user: AuthUserDto;
    let redirectTo: string;

    if (matchedRole) {
      const demo = DEMO_ACCOUNTS[matchedRole];
      user = {
        id: `user-${matchedRole}-001`,
        name: demo.name,
        email: demo.email,
        role: demo.role,
        headline: demo.headline,
      };
      redirectTo = demo.dashboardPath;
    } else {
      // General user fallback (defaults to student learner role)
      let detectedRole: UserRole = "student";
      if (normalizedEmail.includes("instructor") || normalizedEmail.includes("faculty")) {
        detectedRole = "instructor";
      } else if (normalizedEmail.includes("affiliate") || normalizedEmail.includes("partner")) {
        detectedRole = "affiliate";
      } else if (normalizedEmail.includes("admin")) {
        detectedRole = "admin";
      }

      const nameFromEmail = normalizedEmail.split("@")[0] ?? "Learner";
      const formattedName = nameFromEmail
        .split(".")
        .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
        .join(" ");

      user = {
        id: `user-gen-${Date.now().toString(36)}`,
        name: formattedName || "MakTech Learner",
        email: normalizedEmail,
        role: detectedRole,
        headline: DEMO_ACCOUNTS[detectedRole].headline,
      };
      redirectTo = DEMO_ACCOUNTS[detectedRole].dashboardPath;
    }

    const token = `mock-jwt-token-${user.role}-${Date.now().toString(36)}`;

    const response: LoginResponseDto = {
      success: true,
      message: "Authentication successful",
      user,
      token,
      redirectTo,
    };

    if (typeof window !== "undefined") {
      try {
        localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
      } catch {
        // Storage unavailable or disabled
      }
    }

    return response;
  }

  public async loginAsDemo(role: UserRole): Promise<LoginResponseDto> {
    const demo = DEMO_ACCOUNTS[role];
    return this.login({
      email: demo.email,
      password: demo.password,
      rememberMe: true,
    });
  }

  public async getCurrentUser(): Promise<AuthUserDto | null> {
    if (typeof window === "undefined") {
      return null;
    }

    try {
      const raw = localStorage.getItem(AUTH_STORAGE_KEY);
      if (!raw) return null;
      return JSON.parse(raw) as AuthUserDto;
    } catch {
      return null;
    }
  }

  public async logout(): Promise<void> {
    if (typeof window !== "undefined") {
      try {
        localStorage.removeItem(AUTH_STORAGE_KEY);
      } catch {
        // Ignored
      }
    }
  }
}

