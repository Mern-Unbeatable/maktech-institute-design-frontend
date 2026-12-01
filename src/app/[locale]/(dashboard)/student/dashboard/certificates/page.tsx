import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { StudentCertificatesView } from "@/features/student/components/StudentCertificatesView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentCertificatesPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentCertificatesPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "My Certificates — Student Portal",
    description:
      "Celebrate your achievements and share verified course completion credentials.",
    pathname: "/student/dashboard/certificates",
    locale,
  });
}

export default async function StudentCertificatesPage({
  params,
}: StudentCertificatesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
      <StudentCertificatesView />
    </div>
  );
}

