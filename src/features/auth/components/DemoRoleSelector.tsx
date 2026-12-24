"use client";

import {
  GraduationCap,
  Loader2,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { useTranslations } from "next-intl";
import { useState } from "react";

import { useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { useAuth } from "../context/AuthContext";
import { DEMO_ROLE_LIST } from "../mocks/authMockData";
import type { DemoAccountDto, UserRole } from "../types";

export interface DemoRoleSelectorProps {
  className?: string;
  onSelectCredentials?: (credentials: { email: string; password: string }) => void;
}

const ROLE_ICONS = {
  student: GraduationCap,
  instructor: UserCheck,
  affiliate: TrendingUp,
  admin: ShieldCheck,
} as const;

const ROLE_THEMES: Record<
  UserRole,
  {
    border: string;
    badgeBg: string;
    badgeText: string;
    iconBg: string;
    iconColor: string;
    btnBg: string;
    btnHover: string;
  }
> = {
  student: {
    border: "hover:border-[#FE6510]",
    badgeBg: "bg-orange-50",
    badgeText: "text-[#FE6510]",
    iconBg: "bg-[#FE6510]/10",
    iconColor: "text-[#FE6510]",
    btnBg: "bg-[#FE6510] text-white",
    btnHover: "hover:bg-[#EA580C]",
  },
  instructor: {
    border: "hover:border-amber-500",
    badgeBg: "bg-amber-50",
    badgeText: "text-amber-800",
    iconBg: "bg-amber-500/10",
    iconColor: "text-amber-700",
    btnBg: "bg-neutral-900 text-white",
    btnHover: "hover:bg-neutral-800",
  },
  affiliate: {
    border: "hover:border-emerald-500",
    badgeBg: "bg-emerald-50",
    badgeText: "text-emerald-800",
    iconBg: "bg-emerald-500/10",
    iconColor: "text-emerald-700",
    btnBg: "bg-neutral-900 text-white",
    btnHover: "hover:bg-neutral-800",
  },
  admin: {
    border: "hover:border-neutral-900",
    badgeBg: "bg-neutral-100",
    badgeText: "text-neutral-900",
    iconBg: "bg-neutral-900/10",
    iconColor: "text-neutral-900",
    btnBg: "bg-neutral-900 text-white",
    btnHover: "hover:bg-neutral-800",
  },
};

export function DemoRoleSelector({ className, onSelectCredentials }: DemoRoleSelectorProps) {
  const t = useTranslations("loginPage.demo");
  const router = useRouter();
  const { loginAsDemo, activeAction } = useAuth();
  const [selectedRole, setSelectedRole] = useState<UserRole | null>(null);

  const handleDemoClick = async (demo: DemoAccountDto) => {
    setSelectedRole(demo.role);
    try {
      const response = await loginAsDemo(demo.role);
      if (response.success) {
        router.push(demo.dashboardPath);
      }
    } catch (err) {
      console.error("Demo login error:", err);
    }
  };

  return (
    <div className={cn("flex flex-col gap-3.5 sm:gap-4", className)}>
      {/* Header Eyebrow */}
      <div className="flex items-center justify-between">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-brand-action/20 bg-brand-action/10 px-2.5 py-0.5 text-[11px] font-bold tracking-wider uppercase text-brand-action">
          <Sparkles className="size-3 text-brand-action" />
          <span>{t("badge")}</span>
        </div>
        <span className="font-plus-jakarta-sans text-xs text-neutral-500">
          {t("subtext")}
        </span>
      </div>

      {/* 4 Demo Role Buttons Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3">
        {DEMO_ROLE_LIST.map((demo) => {
          const Icon = ROLE_ICONS[demo.role];
          const theme = ROLE_THEMES[demo.role];
          const isCurrentLoading = activeAction === demo.role && selectedRole === demo.role;

          return (
            <div
              key={demo.role}
              className={cn(
                "group relative flex flex-col justify-between rounded-[14px] border border-neutral-200/90 bg-[#FAF8F5] p-3.5 sm:p-4 transition-all duration-200 hover:shadow-xs hover:bg-white",
                theme.border,
              )}
            >
              {/* Top row: Icon + Role Title */}
              <div className="flex items-start gap-2.5">
                <div
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-[8px] transition-colors",
                    theme.iconBg,
                    theme.iconColor,
                  )}
                >
                  <Icon className="size-4.5" />
                </div>
                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-manrope text-sm font-bold text-neutral-900 truncate">
                      {t(`roles.${demo.role}.title`)}
                    </span>
                    <span
                      className={cn(
                        "rounded px-1.5 py-0.2 text-[10px] font-bold uppercase tracking-wide",
                        theme.badgeBg,
                        theme.badgeText,
                      )}
                    >
                      {t(`roles.${demo.role}.badge`)}
                    </span>
                  </div>
                  <p className="font-plus-jakarta-sans text-[11px] text-neutral-500 line-clamp-1 mt-0.5">
                    {demo.email}
                  </p>
                </div>
              </div>

              {/* Bottom Action Row: One-Click Login Button */}
              <div className="mt-3 flex items-center gap-2 pt-2 border-t border-neutral-200/60">
                <button
                  type="button"
                  disabled={Boolean(activeAction)}
                  onClick={() => handleDemoClick(demo)}
                  className={cn(
                    "flex-1 flex items-center justify-center gap-1.5 rounded-[8px] px-3 py-2 text-xs font-bold font-manrope shadow-xs transition-all duration-150 active:scale-[0.98] disabled:opacity-60 cursor-pointer",
                    theme.btnBg,
                    theme.btnHover,
                  )}
                >
                  {isCurrentLoading ? (
                    <>
                      <Loader2 className="size-3.5 animate-spin" />
                      <span>{t("loggingIn")}</span>
                    </>
                  ) : (
                    <span>{t(`roles.${demo.role}.action`)}</span>
                  )}
                </button>

                {onSelectCredentials && (
                  <button
                    type="button"
                    title={t("autofillTooltip")}
                    onClick={() =>
                      onSelectCredentials({
                        email: demo.email,
                        password: demo.password,
                      })
                    }
                    className="shrink-0 rounded-[8px] border border-neutral-200/90 bg-white px-2 py-2 text-[11px] font-medium text-neutral-600 hover:border-neutral-300 hover:text-neutral-900 transition-colors"
                  >
                    {t("fill")}
                  </button>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
