"use client";

import { Menu } from "lucide-react";
import { type ReactNode, useMemo, useState } from "react";

import { BrandLogo } from "@/components/common/BrandLogo";
import { AuthProvider, useAuth } from "@/features/auth/context/AuthContext";
import type { UserRole } from "@/features/auth/types";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils/cn";

import { DashboardSidebar } from "./DashboardSidebar";

export interface DashboardLayoutProps {
  children: ReactNode;
  role?: UserRole;
  className?: string;
}

function DashboardLayoutContent({ children, role: forcedRole, className }: DashboardLayoutProps) {
  const pathname = usePathname();
  const { user } = useAuth();
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  // Determine current active dashboard role from path or session
  const currentRole = useMemo<UserRole>(() => {
    if (forcedRole) return forcedRole;

    if (pathname.includes("/admin")) return "admin";
    if (pathname.includes("/instructor")) return "instructor";
    if (pathname.includes("/affiliate")) return "affiliate";
    if (pathname.includes("/student")) return "student";

    return user?.role ?? "student";
  }, [forcedRole, pathname, user?.role]);

  return (
    <div
      className={cn(
        "flex h-dvh min-h-0 w-full overflow-hidden bg-[#F7F7F5] antialiased",
        className,
      )}
    >
      {/* 1. Left Side Sidebar */}
      <DashboardSidebar
        currentRole={currentRole}
        isOpen={isMobileSidebarOpen}
        onClose={() => setIsMobileSidebarOpen(false)}
      />

      {/* 2. Right Side Outlet Area */}
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">
        {/* Mobile Top App Bar (visible on < lg) */}
        <header className="sticky top-0 z-30 flex h-16 w-full shrink-0 items-center justify-between border-b border-neutral-200/80 bg-white px-4 lg:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setIsMobileSidebarOpen(true)}
              className="rounded-lg p-2 text-neutral-700 hover:bg-neutral-100 focus:outline-none"
              aria-label="Open sidebar"
            >
              <Menu className="size-5" />
            </button>

            <Link href="/" className="flex items-center">
              <BrandLogo className="h-6 w-auto" />
            </Link>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-brand-action/10 px-2.5 py-0.5 text-xs font-bold capitalize text-brand-action">
              {currentRole}
            </span>
          </div>
        </header>

        {/* Child Pages Outlet — constrained height so overflow-y-auto actually scrolls */}
        <main className="min-h-0 w-full flex-1 overflow-y-auto bg-[#F7F7F5]">
          {children}
        </main>
      </div>
    </div>
  );
}

export function DashboardLayout(props: DashboardLayoutProps) {
  return (
    <AuthProvider>
      <DashboardLayoutContent {...props} />
    </AuthProvider>
  );
}

