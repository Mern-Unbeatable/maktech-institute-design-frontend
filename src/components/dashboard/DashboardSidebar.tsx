"use client";

import { LogOut, X } from "lucide-react";
import { useLocale } from "next-intl";

import { BrandLogo } from "@/components/common/BrandLogo";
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
    name: currentRole === "student" ? "Atik Adnan" : DEMO_ACCOUNTS[currentRole].name,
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

      {/* Main Sidebar Shell */}
      <aside
        className={cn(
          "fixed top-0 bottom-0 left-0 z-50 flex w-72 flex-col justify-between bg-[#1A1A1A] p-4 text-white transition-transform duration-300 ease-in-out lg:static lg:w-68 lg:translate-x-0 xl:w-72",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className,
        )}
      >
        {/* Top: Brand Logo + Mobile Close */}
        <div className="flex flex-col gap-6">
          <div className="flex items-center justify-between px-2 pt-2">
            <Link
              href="/"
              className="flex items-center gap-2.5 transition-opacity hover:opacity-90"
              aria-label="MAKTECH Institute Home"
            >
              <BrandLogo className="h-8 w-auto" />
            </Link>

            {/* Mobile Close Button */}
            <button
              type="button"
              onClick={onClose}
              className="rounded-md p-1.5 text-neutral-400 hover:bg-neutral-800 hover:text-white lg:hidden"
              aria-label="Close navigation"
            >
              <X className="size-5" />
            </button>
          </div>

          {/* Role Navigation Section Header */}
          <div className="flex flex-col gap-2">
            <span className="px-2 font-plus-jakarta-sans text-[11px] font-bold tracking-[1.5px] uppercase text-neutral-400">
              {isBangla ? roleConfig.sectionTitleBn : roleConfig.sectionTitle}
            </span>

            {/* Navigation Items List */}
            <nav className="flex flex-col gap-1 overflow-y-auto pr-1" aria-label="Dashboard navigation">
              {roleConfig.items.map((item) => {
                const Icon = item.icon;

                // Match exact or child tabs
                const isActive =
                  pathname === item.href ||
                  (item.href !== `/${currentRole}/dashboard` &&
                    pathname.startsWith(item.href.split("?")[0] ?? ""));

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

                    {item.badge && (
                      <span className="rounded-full bg-[#FD640F] px-2 py-0.5 text-[10px] font-bold text-white">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>

        {/* Bottom Section: Profile Card & Logout Button */}
        <div className="flex flex-col gap-3 border-t border-neutral-800/80 pt-4">
          {/* User Profile Tile */}
          <div className="flex items-center gap-3 rounded-[12px] bg-neutral-900/60 p-2.5 border border-neutral-800">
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
