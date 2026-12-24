import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import {
  InstructorApplicationSubmissionDto,
  InstructorView,
} from "@/features/instructor";
import { getInstructorService } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface InstructorPageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({
  params,
}: InstructorPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructorPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/instructor",
    locale,
  });
}

/**
 * Server Action for submitting an Instructor Application
 */
async function handleApplicationSubmission(
  values: InstructorApplicationSubmissionDto,
) {
  "use server";
  const instructorService = getInstructorService();
  return instructorService.submitApplication(values);
}

/**
 * Instructor Application Page:
 * - 1. Hero Section: 2-column split with heading, description, 4 benefit cards (2x2 grid), and large hero visual
 * - 2. Application Form Section: Centered header, white form card with Full Name, Phone, Email, Speciality select, Address, and submit button
 * - 3. Server Components by default with client interactive application form
 */
export default async function InstructorPage({ params }: InstructorPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("instructorPage");
  const instructorService = getInstructorService();
  const pageData = await instructorService.getInstructorPageData(locale);

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("breadcrumb"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/instructor`,
    },
  ];

  return (
    <>
      <BreadcrumbJsonLd items={breadcrumbs} />
      <InstructorView
        data={pageData}
        onSubmitApplication={handleApplicationSubmission}
      />
    </>
  );
}

