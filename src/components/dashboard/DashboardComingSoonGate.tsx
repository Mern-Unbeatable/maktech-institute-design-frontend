"use client";

import type { ReactNode } from "react";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import {
  type InstructorPageId,
  isDashboardPageEnabled,
} from "@/config/dashboardFeatureFlags";
import type { UserRole } from "@/features/auth/types";

export interface DashboardComingSoonGateProps {
  role: UserRole;
  pageId: string;
  /** Display name used in the Coming Soon heading */
  title: string;
  children: ReactNode;
}

/**
 * Client-safe gate for dashboard pages.
 * Usage:
 * ```tsx
 * <DashboardComingSoonGate role="instructor" pageId="chat" title="Chat">
 *   <ChatInterface ... />
 * </DashboardComingSoonGate>
 * ```
 */
export function DashboardComingSoonGate({
  role,
  pageId,
  title,
  children,
}: DashboardComingSoonGateProps) {
  if (!isDashboardPageEnabled(role, pageId)) {
    return <ComingSoonPage title={title} />;
  }

  return <>{children}</>;
}

/** Convenience helper for instructor pages. */
export function isInstructorPageEnabled(pageId: InstructorPageId): boolean {
  return isDashboardPageEnabled("instructor", pageId);
}
