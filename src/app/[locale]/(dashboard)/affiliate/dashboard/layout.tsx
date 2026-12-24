import type { ReactNode } from "react";

import { AffiliateDashboardComingSoonLayout } from "@/components/dashboard/AffiliateDashboardComingSoonLayout";

export default function AffiliateDashboardLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <AffiliateDashboardComingSoonLayout>
      {children}
    </AffiliateDashboardComingSoonLayout>
  );
}
