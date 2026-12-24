import { DEMO_ACCOUNTS } from "../mocks/authMockData";
import type {
  AuthUserDto,
  LoginCredentialsDto,
  LoginResponseDto,
  RegisterCredentialsDto,
  UserRole,
} from "../types";
import type { IAuthRepository } from "./IAuthRepository";

const AUTH_STORAGE_KEY = "maktech_auth_session";
const REGISTERED_USERS_KEY = "maktech_registered_users";

interface StoredRegisteredUser {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

function readRegisteredUsers(): StoredRegisteredUser[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(REGISTERED_USERS_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as StoredRegisteredUser[];
  } catch {
    return [];
  }
}

function writeRegisteredUsers(users: StoredRegisteredUser[]): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(REGISTERED_USERS_KEY, JSON.stringify(users));
  } catch {
    // Storage unavailable
  }
}

function persistSession(user: AuthUserDto): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(user));
  } catch {
    // Storage unavailable
  }
}

export class AuthMockRepository implements IAuthRepository {
  public async login(credentials: LoginCredentialsDto): Promise<LoginResponseDto> {
    await new Promise((resolve) => setTimeout(resolve, 600));

    const normalizedEmail = credentials.email.trim().toLowerCase();

    const registered = readRegisteredUsers().find(
      (entry) => entry.email.toLowerCase() === normalizedEmail,
    );
    if (registered) {
      if (registered.password !== credentials.password) {
        return {
          success: false,
          message: "Invalid email or password.",
          user: {
            id: "",
            name: "",
            email: normalizedEmail,
            role: "student",
          },
          token: "",
          redirectTo: "/login",
        };
      }

      const user: AuthUserDto = {
        id: `user-reg-${normalizedEmail}`,
        name: registered.fullName,
        email: registered.email,
        phone: registered.phone,
        role: "student",
        headline: DEMO_ACCOUNTS.student.headline,
      };
      const response: LoginResponseDto = {
        success: true,
        message: "Authentication successful",
        user,
        token: `mock-jwt-token-student-${Date.now().toString(36)}`,
        redirectTo: DEMO_ACCOUNTS.student.dashboardPath,
      };
      persistSession(user);
      return response;
    }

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
      let detectedRole: UserRole = "student";
      if (
        normalizedEmail.includes("instructor") ||
        normalizedEmail.includes("faculty")
      ) {
        detectedRole = "instructor";
      } else if (
        normalizedEmail.includes("affiliate") ||
        normalizedEmail.includes("partner")
      ) {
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

    const response: LoginResponseDto = {
      success: true,
      message: "Authentication successful",
      user,
      token: `mock-jwt-token-${user.role}-${Date.now().toString(36)}`,
      redirectTo,
    };

    persistSession(user);
    return response;
  }

  public async register(
    credentials: RegisterCredentialsDto,
  ): Promise<LoginResponseDto> {
    await new Promise((resolve) => setTimeout(resolve, 700));

    const email = credentials.email.trim().toLowerCase();
    const existing = readRegisteredUsers();
    if (existing.some((entry) => entry.email.toLowerCase() === email)) {
      return {
        success: false,
        message: "An account with this email already exists.",
        user: {
          id: "",
          name: "",
          email,
          role: "student",
        },
        token: "",
        redirectTo: "/signup",
      };
    }

    const demoEmails = (Object.keys(DEMO_ACCOUNTS) as UserRole[]).map(
      (role) => DEMO_ACCOUNTS[role].email.toLowerCase(),
    );
    if (demoEmails.includes(email)) {
      return {
        success: false,
        message: "This email is reserved for demo access. Use another email.",
        user: {
          id: "",
          name: "",
          email,
          role: "student",
        },
        token: "",
        redirectTo: "/signup",
      };
    }

    writeRegisteredUsers([
      ...existing,
      {
        fullName: credentials.fullName.trim(),
        email,
        phone: credentials.phone.trim(),
        password: credentials.password,
      },
    ]);

    return this.login({
      email,
      password: credentials.password,
      rememberMe: true,
    });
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
