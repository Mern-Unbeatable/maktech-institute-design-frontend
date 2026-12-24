"use client";

import { useLocale } from "next-intl";
import type { ReactNode } from "react";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { DASHBOARD_NAV_CONFIG } from "@/components/dashboard/dashboardNavConfig";
import { usePathname } from "@/i18n/navigation";

function comingSoonTitle(pathname: string, bangla: boolean): string {
  const items = DASHBOARD_NAV_CONFIG.instructor.items;
  const match =
    items.find((item) => item.href === pathname) ??
    items.find(
      (item) =>
        item.href !== "/instructor/dashboard" &&
        pathname.startsWith(`${item.href}/`),
    );

  if (match) {
    return bangla && match.nameBn ? match.nameBn : match.name;
  }

  return bangla ? "ইনস্ট্রাক্টর ড্যাশবোর্ড" : "Instructor Dashboard";
}

export function InstructorDashboardComingSoonLayout({
  children: _children,
}: {
  children: ReactNode;
}) {
  const pathname = usePathname();
  const locale = useLocale();

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <ComingSoonPage title={comingSoonTitle(pathname, locale === "bn")} />
    </div>
  );
}
