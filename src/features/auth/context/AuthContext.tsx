"use client";

import {
  createContext,
  type ReactNode,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import { env } from "@/config/env";
import { ApiClient } from "@/lib/http/ApiClient";

import { AuthApiRepository } from "../repositories/AuthApiRepository";
import { AuthMockRepository } from "../repositories/AuthMockRepository";
import { AuthService } from "../services/AuthService";
import type {
  AuthUserDto,
  LoginCredentialsDto,
  LoginResponseDto,
  RegisterCredentialsDto,
  UserRole,
} from "../types";

interface AuthContextValue {
  user: AuthUserDto | null;
  isLoading: boolean;
  activeAction: UserRole | "credentials" | "register" | null;
  isAuthenticated: boolean;
  login: (credentials: LoginCredentialsDto) => Promise<LoginResponseDto>;
  register: (credentials: RegisterCredentialsDto) => Promise<LoginResponseDto>;
  loginAsDemo: (role: UserRole) => Promise<LoginResponseDto>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const mockAuthService = new AuthService(new AuthMockRepository());
const clientAuthService = new AuthService(
  new AuthApiRepository(new ApiClient(env.NEXT_PUBLIC_API_BASE_URL)),
);

function AuthProviderInner({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUserDto | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [activeAction, setActiveAction] = useState<
    UserRole | "credentials" | "register" | null
  >(null);

  useEffect(() => {
    let mounted = true;

    const syncUser = () => {
      clientAuthService
        .getCurrentUser()
        .then((existingUser) => {
          if (mounted) {
            setUser(existingUser);
            setIsLoading(false);
          }
        })
        .catch(() => {
          if (mounted) setIsLoading(false);
        });
    };

    syncUser();
    window.addEventListener("storage", syncUser);
    window.addEventListener("focus", syncUser);

    return () => {
      mounted = false;
      window.removeEventListener("storage", syncUser);
      window.removeEventListener("focus", syncUser);
    };
  }, []);

  const login = useCallback(async (credentials: LoginCredentialsDto): Promise<LoginResponseDto> => {
    setActiveAction("credentials");
    try {
      const response = await clientAuthService.login(credentials);
      if (response.success && response.user) {
        setUser(response.user);
      }
      return response;
    } finally {
      setActiveAction(null);
    }
  }, []);

  const register = useCallback(
    async (credentials: RegisterCredentialsDto): Promise<LoginResponseDto> => {
      setActiveAction("register");
      try {
        const response = await clientAuthService.register(credentials);
        if (response.success && response.user) {
          setUser(response.user);
        }
        return response;
      } finally {
        setActiveAction(null);
      }
    },
    [],
  );

  const loginAsDemo = useCallback(async (role: UserRole): Promise<LoginResponseDto> => {
    setActiveAction(role);
    try {
      const response = await mockAuthService.loginAsDemo(role);
      if (response.success && response.user) {
        setUser(response.user);
      }
      return response;
    } finally {
      setActiveAction(null);
    }
  }, []);

  const logout = useCallback(async (): Promise<void> => {
    setIsLoading(true);
    try {
      await clientAuthService.logout();
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  }, []);

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      isLoading,
      activeAction,
      isAuthenticated: Boolean(user),
      login,
      register,
      loginAsDemo,
      logout,
    }),
    [user, isLoading, activeAction, login, register, loginAsDemo, logout],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/**
 * Provides auth state app-wide. Nested providers reuse the nearest parent
 * so login/dashboard wrappers stay safe when a root provider already exists.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const existing = useContext(AuthContext);
  if (existing) {
    return <>{children}</>;
  }
  return <AuthProviderInner>{children}</AuthProviderInner>;
}

export function useAuth(): AuthContextValue {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
}

