"use client";

import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

import { StudentProgressView } from "@/features/student/components/StudentProgressView";

import {
  getAdminStudent,
  studentApiErrorMessage,
  type AdminStudentDetailsResponse,
} from "../api/adminStudentsApi";

export function AdminStudentDetailsLoader({ id }: { id: string }) {
  const t = useTranslations("adminStudents");
  const [student, setStudent] = useState<AdminStudentDetailsResponse | null>(
    null,
  );
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    setStudent(null);
    setError(null);
    getAdminStudent(id)
      .then((data) => {
        if (mounted) setStudent(data);
      })
      .catch((err: unknown) => {
        if (mounted) setError(studentApiErrorMessage(err, t("detailsLoadError")));
      });
    return () => {
      mounted = false;
    };
  }, [id, t]);

  if (error) {
    return (
      <p className="rounded-[12px] bg-white px-4 py-6 text-center font-plus-jakarta-sans text-sm text-[#B3261E]">
        {error}
      </p>
    );
  }

  if (!student) {
    return (
      <div
        className="flex flex-col gap-4"
        aria-busy="true"
        aria-label={t("detailsLoading")}
      >
        <div className="h-8 w-48 animate-pulse rounded-[8px] bg-[#EEF0F3]" />
        <div className="h-24 animate-pulse rounded-[16px] bg-white" />
        <div className="h-48 animate-pulse rounded-[24px] bg-white" />
      </div>
    );
  }

  return (
    <StudentProgressView
      variant="adminDetails"
      student={{
        name: student.name,
        email: student.email,
        phone: student.phone ?? undefined,
      }}
      initialProgressData={{ all: student.progress }}
    />
  );
}
