"use client";

import { CircleUserRound } from "lucide-react";
import { useTranslations } from "next-intl";

import { Button } from "@/components/ui/Button";
import { useAuth } from "@/features/auth/context/AuthContext";
import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

export interface HeaderAuthActionsProps {
  className?: string;
  /** Compact stacked actions for the mobile drawer. */
  variant?: "desktop" | "mobile";
  onNavigate?: () => void;
}

export function HeaderAuthActions({
  className,
  variant = "desktop",
  onNavigate,
}: HeaderAuthActionsProps) {
  const t = useTranslations("header");
  const { user, isAuthenticated, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div
        className={cn(
          variant === "desktop" ? "flex h-10 w-36 items-center" : "flex h-12 w-full",
          className,
        )}
        aria-hidden="true"
      />
    );
  }

  if (!isAuthenticated || !user) {
    if (variant === "mobile") {
      return (
        <div className={cn("flex flex-col gap-3", className)}>
          <Link href="/login" onClick={onNavigate} className="w-full">
            <Button variant="outline" className="w-full justify-center text-base font-semibold">
              {t("login")}
            </Button>
          </Link>
          <Link href="/signup" onClick={onNavigate} className="w-full">
            <Button
              variant="primary"
              className="shadow-cta w-full justify-center text-base font-semibold"
            >
              {t("signUp")}
            </Button>
          </Link>
        </div>
      );
    }

    return (
      <div className={cn("flex items-center gap-5", className)}>
        <Link
          href="/login"
          className="font-manrope text-brand-primary text-base font-semibold transition-opacity hover:opacity-80"
        >
          {t("login")}
        </Link>
        <Link href="/signup">
          <Button variant="primary">{t("signUp")}</Button>
        </Link>
      </div>
    );
  }

  const dashboardPath = DEMO_ACCOUNTS[user.role].dashboardPath;

  if (variant === "mobile") {
    return (
      <div className={cn("flex flex-col gap-3", className)}>
        <Link href={dashboardPath} onClick={onNavigate} className="w-full">
          <Button
            variant="primary"
            className="shadow-cta w-full justify-center gap-2 text-base font-semibold"
          >
            <CircleUserRound className="size-5 shrink-0" aria-hidden="true" />
            {t("dashboard")}
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className={cn("flex items-center", className)}>
      <Link href={dashboardPath}>
        <Button variant="primary" className="inline-flex items-center gap-2">
          <CircleUserRound className="size-5 shrink-0" aria-hidden="true" />
          <span>{t("dashboard")}</span>
        </Button>
      </Link>
    </div>
  );
}
