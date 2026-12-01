export interface WebVitalMetric {
  id: string;
  name: string;
  startTime: number;
  value: number;
  label: "web-vital" | "custom";
  rating?: "good" | "needs-improvement" | "poor";
}

/**
 * Singleton service for collecting Real User Monitoring (RUM) and Core Web Vitals.
 */
export class AnalyticsService {
  private static instance: AnalyticsService;
  private readonly isEnabled: boolean;

  private constructor() {
    this.isEnabled = process.env.NODE_ENV !== "test";
  }

  public static getInstance(): AnalyticsService {
    if (!AnalyticsService.instance) {
      AnalyticsService.instance = new AnalyticsService();
    }
    return AnalyticsService.instance;
  }

  public trackWebVital(metric: WebVitalMetric): void {
    if (!this.isEnabled) return;

    if (process.env.NODE_ENV === "development") {
      const formattedValue =
        metric.name === "CLS"
          ? `${(metric.value * 1000).toFixed(2)} (CLS x1000)`
          : `${Math.round(metric.value)}ms`;

      console.info(
        `[Core Web Vitals] ${metric.name}: ${formattedValue} (${metric.rating ?? "unrated"})`,
      );
    }

    // Production telemetry beacon placeholder:
    // if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    //   navigator.sendBeacon("/api/analytics/vitals", JSON.stringify(metric));
    // }
  }

  public trackEvent(name: string, properties?: Record<string, unknown>): void {
    if (!this.isEnabled) return;

    if (process.env.NODE_ENV === "development") {
      console.info(`[Analytics Event] ${name}:`, properties);
    }
  }
}

export const analyticsService = AnalyticsService.getInstance();
