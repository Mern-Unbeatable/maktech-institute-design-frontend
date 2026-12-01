import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { InstructorCourseModulesView } from "@/features/instructor/components/InstructorCourseModulesView";
import { MOCK_INSTRUCTOR_COURSE_MODULES } from "@/features/instructor/mocks/instructorCourseModulesMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorCourseModulesPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const slugs = [
    "complete-digital-marketing-masterclass-b25",
    "seo-google-ads-batch-25",
    "seo-google-ads-batch-27",
    "complete-digital-marketing-masterclass-b26",
    "seo-google-ads-batch-28",
    "seo-google-ads-batch-29",
    "complete-digital-marketing-masterclass-b30",
    "seo-google-ads-batch-31",
    "seo-google-ads-batch-32",
    "complete-digital-marketing-masterclass",
    "seo-google-ads-from-beginner-to-pro",
  ];

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: InstructorCourseModulesPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "instructorCourseModules" });

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return buildMetadata({
    title: `${formattedTitle} — ${t("metaTitle")}`,
    description: t("metaDescription"),
    pathname: `/instructor/dashboard/courses/${slug}`,
    locale,
  });
}

export default async function InstructorCourseModulesPage({
  params,
}: InstructorCourseModulesPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const courseData = {
    ...MOCK_INSTRUCTOR_COURSE_MODULES,
    courseSlug: slug,
    courseTitle: formattedTitle,
  };

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <InstructorCourseModulesView initialData={courseData} />
      </div>
    </NextIntlClientProvider>
  );
}
