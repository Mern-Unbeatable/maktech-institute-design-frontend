import type { ReactNode } from "react";

interface LandingLayoutProps {
  children: ReactNode;
}

/**
 * Standalone landing layout — intentionally renders no site Header/Footer,
 * the landing pages ship their own focused chrome.
 */
export default function LandingLayout({ children }: LandingLayoutProps) {
  return <>{children}</>;
}
