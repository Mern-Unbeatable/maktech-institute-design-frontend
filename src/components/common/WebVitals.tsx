"use client";

import { useReportWebVitals } from "next/web-vitals";

import { analyticsService, type WebVitalMetric } from "@/lib/analytics/AnalyticsService";

/**
 * Non-visual client component that registers the Next.js useReportWebVitals hook
 * and transmits metrics to the analytics service.
 */
export function WebVitals() {
  useReportWebVitals((metric) => {
    analyticsService.trackWebVital(metric as WebVitalMetric);
  });

  return null;
}
