"use client";

import { useLocale } from "next-intl";
import type { ReactNode } from "react";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { DASHBOARD_NAV_CONFIG } from "@/components/dashboard/dashboardNavConfig";
import { usePathname } from "@/i18n/navigation";

function isStudentOpenPath(pathname: string): boolean {
  return (
    pathname === "/student/dashboard" ||
    pathname === "/student/dashboard/bookmarks" ||
    pathname.startsWith("/student/dashboard/learning/")
  );
}

function comingSoonTitle(pathname: string, bangla: boolean): string {
  const items = DASHBOARD_NAV_CONFIG.student.items;
  const match =
    items.find((item) => item.href === pathname) ??
    items.find(
      (item) =>
        item.href !== "/student/dashboard" &&
        pathname.startsWith(`${item.href}/`),
    );

  if (match) {
    return bangla && match.nameBn ? match.nameBn : match.name;
  }

  return bangla ? "স্টুডেন্ট ড্যাশবোর্ড" : "Student Dashboard";
}

export function StudentDashboardComingSoonLayout({
  children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const locale = useLocale();

  if (isStudentOpenPath(pathname)) {
    return <>{children}</>;
  }

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <ComingSoonPage title={comingSoonTitle(pathname, locale === "bn")} />
    </div>
  );
}
