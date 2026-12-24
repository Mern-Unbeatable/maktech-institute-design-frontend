"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useAuth } from "@/features/auth/context/AuthContext";
import type { CourseDetailsDto } from "@/features/courses/types";

import { useFreeCourseRegistration } from "../hooks/useFreeCourseRegistration";

export function FreeCourseRegisterResume({ course }: { course: CourseDetailsDto }) {
  const searchParams = useSearchParams();
  const { isAuthenticated, isLoading } = useAuth();
  const { register } = useFreeCourseRegistration(course);
  const shouldResume = searchParams.get("register") === "1";

  useEffect(() => {
    if (!shouldResume || isLoading || !isAuthenticated) return;
    void register();
  }, [isAuthenticated, isLoading, register, shouldResume]);

  return null;
}
