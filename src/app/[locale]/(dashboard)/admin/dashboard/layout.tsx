import type { ReactNode } from "react";

import { AdminDashboardComingSoonLayout } from "@/components/dashboard/AdminDashboardComingSoonLayout";

export default function AdminDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AdminDashboardComingSoonLayout>{children}</AdminDashboardComingSoonLayout>
  );
}
