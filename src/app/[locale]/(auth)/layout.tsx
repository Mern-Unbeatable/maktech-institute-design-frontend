import type { ReactNode } from "react";

interface AuthLayoutProps {
  children: ReactNode;
}

/** Auth pages — no site Header or Footer. */
export default function AuthLayout({ children }: AuthLayoutProps) {
  return <>{children}</>;
}
