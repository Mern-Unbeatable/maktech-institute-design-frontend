"use client";

import { useLocale } from "next-intl";
import type { ReactNode } from "react";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { DASHBOARD_NAV_CONFIG } from "@/components/dashboard/dashboardNavConfig";
import { usePathname } from "@/i18n/navigation";

function isAdminCourseManagementPath(pathname: string): boolean {
  return (
    pathname === "/admin/dashboard/courses" ||
    pathname.startsWith("/admin/dashboard/courses/")
  );
}

function comingSoonTitle(pathname: string, bangla: boolean): string {
  const items = DASHBOARD_NAV_CONFIG.admin.items;
  const match =
    items.find((item) => item.href === pathname) ??
    items.find(
      (item) =>
        item.href !== "/admin/dashboard" && pathname.startsWith(`${item.href}/`),
    );

  if (match) {
    return bangla && match.nameBn ? match.nameBn : match.name;
  }

  return bangla ? "অ্যাডমিন ড্যাশবোর্ড" : "Admin Dashboard";
}

export function AdminDashboardComingSoonLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const locale = useLocale();

  if (isAdminCourseManagementPath(pathname)) {
    return <>{children}</>;
  }

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <ComingSoonPage title={comingSoonTitle(pathname, locale === "bn")} />
    </div>
  );
}
