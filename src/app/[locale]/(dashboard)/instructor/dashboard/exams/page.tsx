import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { InstructorExamsView } from "@/features/instructor/components/InstructorExamsView";
import { routing } from "@/i18n/routing";
import { Container } from "@/lib/container";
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
  const t = await getTranslations({ locale, namespace: "instructorExams" });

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
  const data = await Container.getInstance()
    .getInstructorService()
    .getInstructorExamsData(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <DashboardComingSoonGate
          role="instructor"
          pageId="exams"
          title="Exams & Assessments"
        >
          <InstructorExamsView initialData={data} />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
