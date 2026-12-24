"use client";

import { type ReactNode, useEffect } from "react";

import { useRouter } from "@/i18n/navigation";

import { useAuth } from "../context/AuthContext";

export function RequireAuth({
  children,
  nextPath,
}: {
  children: ReactNode;
  nextPath: string;
}) {
  const { isAuthenticated, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(`/login?next=${encodeURIComponent(nextPath)}`);
    }
  }, [isAuthenticated, isLoading, nextPath, router]);

  if (isLoading || !isAuthenticated) {
    return (
      <div className="flex min-h-[40vh] items-center justify-center font-plus-jakarta-sans text-sm text-neutral-500">
        Loading...
      </div>
    );
  }

  return children;
}
