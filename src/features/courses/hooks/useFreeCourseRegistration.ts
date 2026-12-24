"use client";

import { useTranslations } from "next-intl";
import { useCallback, useState } from "react";

import { useAuth } from "@/features/auth/context/AuthContext";
import type { CourseDetailsDto } from "@/features/courses/types";
import {
  enrollFreeCourse,
  studentCourseApiErrorMessage,
} from "@/features/student/api/studentCoursesApi";
import { usePathname, useRouter } from "@/i18n/navigation";

export function useFreeCourseRegistration(course: CourseDetailsDto) {
  const t = useTranslations("courseDetails");
  const { isAuthenticated, isLoading, user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();
  const [isRegistering, setIsRegistering] = useState(false);
  const [registerError, setRegisterError] = useState<string | null>(null);

  const courseKey = course.href.split("/").filter(Boolean).pop() || course.id;

  const register = useCallback(async () => {
    if (course.variant !== "free") return;
    if (isLoading) return;

    if (!isAuthenticated) {
      router.push(
        `/login?next=${encodeURIComponent(`${pathname}?register=1`)}`,
      );
      return;
    }

    if (user?.role !== "student") {
      setRegisterError(t("studentLoginRequired"));
      return;
    }

    setIsRegistering(true);
    setRegisterError(null);
    try {
      const result = await enrollFreeCourse(course.id || courseKey);
      router.push(`/student/dashboard/learning/${result.slug}`);
    } catch (error) {
      setRegisterError(studentCourseApiErrorMessage(error, t("enrollFailed")));
    } finally {
      setIsRegistering(false);
    }
  }, [
    course.id,
    course.variant,
    courseKey,
    isAuthenticated,
    isLoading,
    pathname,
    router,
    t,
    user?.role,
  ]);

  return { register, isRegistering: isRegistering || isLoading, registerError };
}
