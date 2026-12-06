import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { InstructorCreateQuizView } from "@/features/instructor/components/InstructorCreateQuizView";
import { MOCK_INSTRUCTOR_QUIZ_DATA } from "@/features/instructor/mocks/instructorQuizMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorCreateQuizPageProps {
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
}: InstructorCreateQuizPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "instructorQuiz" });

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return buildMetadata({
    title: `${t("heading")} — ${formattedTitle}`,
    description: t("metaDescription"),
    pathname: `/instructor/dashboard/courses/${slug}/quiz`,
    locale,
  });
}

export default async function InstructorCreateQuizPage({
  params,
}: InstructorCreateQuizPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const quizData = {
    ...MOCK_INSTRUCTOR_QUIZ_DATA,
    courseSlug: slug,
    courseTitle: formattedTitle,
  };

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <InstructorCreateQuizView
          initialData={quizData}
          courseSlug={slug}
        />
      </div>
    </NextIntlClientProvider>
  );
}
