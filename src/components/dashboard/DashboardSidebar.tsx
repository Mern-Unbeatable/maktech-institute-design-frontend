"use client";

import { LogOut, X } from "lucide-react";
import { useLocale } from "next-intl";

import { BrandLogo } from "@/components/common/BrandLogo";
import { isDashboardPageEnabled } from "@/config/dashboardFeatureFlags";
import { useAuth } from "@/features/auth/context/AuthContext";
import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import type { UserRole } from "@/features/auth/types";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { DASHBOARD_NAV_CONFIG } from "./dashboardNavConfig";

export interface DashboardSidebarProps {
  currentRole: UserRole;
  isOpen?: boolean;
  onClose?: () => void;
  className?: string;
}

export function DashboardSidebar({
  currentRole,
  isOpen = false,
  onClose,
  className,
}: DashboardSidebarProps) {
  const pathname = usePathname();
  const locale = useLocale();
  const router = useRouter();
  const { user, logout } = useAuth();

  // Role nav config object
  const roleConfig = DASHBOARD_NAV_CONFIG[currentRole] ?? DASHBOARD_NAV_CONFIG.student;
  const isBangla = locale === "bn";

  // Fallback demo account for presentation if not logged in
  const activeUser = user ?? {
    id: "default-user",
    name: DEMO_ACCOUNTS[currentRole].name,
    email: DEMO_ACCOUNTS[currentRole].email,
    role: currentRole,
    headline: DEMO_ACCOUNTS[currentRole].headline,
  };

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      // Ignored
    }
    router.push("/login");
  };

  return (
    <>
      {/* Mobile Backdrop Overlay */}
      {isOpen && (
        <div
          role="button"
          tabIndex={0}
          aria-label="Close sidebar overlay"
          onClick={onClose}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === "Escape") onClose?.();
          }}
          className="fixed inset-0 z-40 bg-black/70 backdrop-blur-xs transition-opacity lg:hidden"
        />
      )}

      {/* Main Sidebar Shell: Sticky on Desktop, Fixed Drawer on Mobile */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 flex h-screen max-h-screen w-72 flex-col justify-between bg-[#1A1A1A] text-white transition-transform duration-300 ease-in-out lg:sticky lg:top-0 lg:h-screen lg:max-h-screen lg:w-68 lg:translate-x-0 xl:w-72 shrink-0 overflow-hidden select-none",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className,
        )}
      >
        {/* 1. Header: Brand Logo & Navigation Section Label (Fixed at top) */}
        <div className="shrink-0 px-4 pt-5 pb-3 flex flex-col gap-4">
          <div className="relative flex w-full items-center justify-center">
            <Link
              href="/"
              className="flex items-center justify-center transition-opacity hover:opacity-90"
              aria-label="MAKTECH Institute Home"
            >
              <BrandLogo className="h-14 w-auto sm:h-16 object-contain" priority />
            </Link>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="absolute right-0 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-white lg:hidden"
              aria-label="Close navigation"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Role Navigation Section Header */}
          <span className="px-2 pt-2 font-plus-jakarta-sans text-[11px] font-bold tracking-[1.5px] uppercase text-neutral-400">
            {isBangla ? roleConfig.sectionTitleBn : roleConfig.sectionTitle}
          </span>
        </div>

        {/* 2. Middle: Scrollable Menu Navigation Items */}
        <div className="flex-1 overflow-y-auto px-4 py-1 min-h-0 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-track]:bg-[#1A1A1A] [&::-webkit-scrollbar-thumb]:bg-neutral-700 [&::-webkit-scrollbar-thumb]:rounded-full hover:[&::-webkit-scrollbar-thumb]:bg-neutral-600">
          <nav className="flex flex-col gap-1 pb-2" aria-label="Dashboard navigation">
            {roleConfig.items.map((item) => {
              const Icon = item.icon;
              const isComingSoon = !isDashboardPageEnabled(currentRole, item.id);
              const badgeLabel = isComingSoon
                ? isBangla
                  ? "শীঘ্রই"
                  : "Soon"
                : item.badge;

              // Check if item is active (exact match, nested subroutes, or course learning routes)
              const isActive = (() => {
                if (pathname === item.href) return true;

                // Student "My Courses" covers course learning, watching, quiz, etc.
                if (
                  item.id === "my-courses" &&
                  (pathname === "/student/dashboard" ||
                    pathname.startsWith("/student/dashboard/learning"))
                ) {
                  return true;
                }

                // Subroutes of specific sections (e.g. /resources/[id]), avoiding root dashboard collisions
                const isRootDashboard =
                  item.href === "/student/dashboard" ||
                  item.href === "/instructor/dashboard" ||
                  item.href === "/affiliate/dashboard" ||
                  item.href === "/admin/dashboard";

                if (!isRootDashboard && pathname.startsWith(`${item.href}/`)) {
                  return true;
                }

                return false;
              })();

              return (
                <Link
                  key={item.id}
                  href={item.href}
                  onClick={() => {
                    if (onClose) onClose();
                  }}
                  className={cn(
                    "group flex w-full items-center justify-between transition-all duration-150 font-plus-jakarta-sans text-base font-normal leading-6",
                    isActive
                      ? "w-full px-2 py-3 bg-[#292522] rounded-[8px] border-l-4 border-[#FD640F] text-white"
                      : "w-full px-2 py-3 border-l-4 border-transparent text-neutral-400 hover:text-white hover:bg-white/5 rounded-[8px]",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <div className="flex size-5 items-center justify-center shrink-0">
                      <Icon
                        className={cn(
                          "size-5 transition-colors",
                          isActive ? "text-white" : "text-neutral-400 group-hover:text-white",
                        )}
                      />
                    </div>
                    <span className="truncate">
                      {isBangla && item.nameBn ? item.nameBn : item.name}
                    </span>
                  </div>

                  {badgeLabel && (
                    <span
                      className={cn(
                        "inline-flex shrink-0 items-center justify-center text-[10px] font-bold leading-none text-white",
                        isComingSoon
                          ? "rounded-full bg-neutral-600 px-2 py-0.5"
                          : "size-5 rounded-full bg-[#FD640F]",
                      )}
                    >
                      {badgeLabel}
                    </span>
                  )}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* 3. Bottom: Language Switcher + User Profile Card & Logout Button (ALWAYS PINNED TO BOTTOM) */}
        <div className="shrink-0 mt-auto border-t border-neutral-800/90 p-4 pt-3 flex flex-col gap-2.5 bg-[#1A1A1A]">
          {/* Language Switcher */}
          <div className="flex items-center justify-between gap-2 rounded-[8px] bg-neutral-900/60 px-3 py-2 border border-neutral-800">
            <span className="font-plus-jakarta-sans text-[11px] font-semibold uppercase tracking-wider text[#ffffff]">
              {locale === "bn" ? "ভাষা" : "Language"}
            </span>
            <div className="flex items-center gap-0.5 rounded-[6px] bg-neutral-800 p-0.5">
              <button
                type="button"
                onClick={() => router.replace(pathname, { locale: "en" })}
                className={cn(
                  "rounded-[5px] px-2.5 py-1 font-plus-jakarta-sans text-xs font-bold transition-colors",
                  locale === "en"
                    ? "bg-[#FD640F] text-white"
                    : "text-neutral-400 hover:text-white",
                )}
              >
                EN
              </button>
              <button
                type="button"
                onClick={() => router.replace(pathname, { locale: "bn" })}
                className={cn(
                  "rounded-[5px] px-2.5 py-1 font-plus-jakarta-sans text-xs font-bold transition-colors",
                  locale === "bn"
                    ? "bg-[#FD640F] text-white"
                    : "text-neutral-400 hover:text-white",
                )}
              >
                বাং
              </button>
            </div>
          </div>

          {/* User Profile Tile */}
          <div className="flex items-center gap-3 rounded-[12px] bg-neutral-900/80 p-2.5 border border-neutral-800">
            {/* Avatar Pill */}
            <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand-action/20 text-brand-action font-bold text-xs border border-brand-action/30">
              {activeUser.name
                .split(" ")
                .map((n) => n[0])
                .slice(0, 2)
                .join("")}
            </div>

            {/* User Meta */}
            <div className="flex flex-col min-w-0">
              <span className="font-manrope text-sm font-bold text-white truncate">
                {activeUser.name}
              </span>
              <span className="font-plus-jakarta-sans text-xs text-neutral-400 capitalize">
                {activeUser.role}
              </span>
            </div>
          </div>

          {/* Logout Action Button */}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center gap-2.5 rounded-[8px] px-2 py-2 text-xs font-medium text-neutral-400 transition-colors hover:bg-neutral-900 hover:text-[#FD640F] cursor-pointer"
          >
            <LogOut className="size-4 shrink-0" />
            <span>{isBangla ? "লগ আউট" : "Log Out"}</span>
          </button>
        </div>
      </aside>
    </>
  );
}
