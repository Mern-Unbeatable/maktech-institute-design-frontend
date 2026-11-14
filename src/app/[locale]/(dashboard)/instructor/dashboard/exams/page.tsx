import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { InstructorCreateQuizView } from "@/features/instructor/components/InstructorCreateQuizView";
import { MOCK_INSTRUCTOR_QUIZ_DATA } from "@/features/instructor/mocks/instructorQuizMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorExamsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorExamsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructorQuiz" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/instructor/dashboard/exams",
    locale,
  });
}

export default async function InstructorExamsPage({
  params,
}: InstructorExamsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 xl:p-10">
        <InstructorCreateQuizView initialData={MOCK_INSTRUCTOR_QUIZ_DATA} />
      </div>
    </NextIntlClientProvider>
  );
}
