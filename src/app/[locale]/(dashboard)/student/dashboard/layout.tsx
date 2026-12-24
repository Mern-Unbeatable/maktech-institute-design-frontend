import type { ReactNode } from "react";

import { StudentDashboardComingSoonLayout } from "@/components/dashboard/StudentDashboardComingSoonLayout";

export default function StudentDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <StudentDashboardComingSoonLayout>
      {children}
    </StudentDashboardComingSoonLayout>
  );
}
