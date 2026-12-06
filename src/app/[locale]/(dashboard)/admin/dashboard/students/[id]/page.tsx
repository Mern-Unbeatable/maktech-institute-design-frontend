import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { notFound } from "next/navigation";

import { ADMIN_STUDENTS_MOCK_DATA } from "@/features/admin/mocks/adminStudentsMockData";
import { StudentProgressView } from "@/features/student/components/StudentProgressView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminStudentDetailsPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ADMIN_STUDENTS_MOCK_DATA.students.map((student) => ({
      locale,
      id: student.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: AdminStudentDetailsPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const t = await getTranslations({ locale, namespace: "adminStudents.details" });
  const student = ADMIN_STUDENTS_MOCK_DATA.students.find((s) => s.id === id);
  const name =
    locale === "bn" && student?.nameBn ? student.nameBn : student?.name;

  return buildMetadata({
    title: name ? `${name} — ${t("metaTitle")}` : t("metaTitle"),
    description: t("metaDescription"),
    pathname: `/admin/dashboard/students/${id}`,
    locale,
  });
}

export default async function AdminStudentDetailsPage({
  params,
}: AdminStudentDetailsPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  const student = ADMIN_STUDENTS_MOCK_DATA.students.find((s) => s.id === id);
  if (!student) notFound();

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <StudentProgressView
        variant="adminDetails"
        student={{
          name: student.name,
          nameBn: student.nameBn,
          email: student.email,
          phone: student.phone,
        }}
      />
    </div>
  );
}
