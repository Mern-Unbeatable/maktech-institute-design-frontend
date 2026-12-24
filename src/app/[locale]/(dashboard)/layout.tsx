import { type ReactNode } from "react";

import { DashboardLayout } from "@/components/dashboard";

interface DashboardRootLayoutProps {
  children: ReactNode;
}

export default function DashboardRootLayout({ children }: DashboardRootLayoutProps) {
  return <DashboardLayout>{children}</DashboardLayout>;
}

