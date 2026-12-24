import type { ReactNode } from "react";

import { InstructorDashboardComingSoonLayout } from "@/components/dashboard/InstructorDashboardComingSoonLayout";

export default function InstructorDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <InstructorDashboardComingSoonLayout>
      {children}
    </InstructorDashboardComingSoonLayout>
  );
}
