import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { InstructorStudentsView } from "@/features/instructor/components/InstructorStudentsView";
import { routing } from "@/i18n/routing";
import { Container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorStudentsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorStudentsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructorStudents" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/instructor/dashboard/students",
    locale,
  });
}

export default async function InstructorStudentsPage({
  params,
}: InstructorStudentsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;
  const data = await Container.getInstance()
    .getInstructorService()
    .getInstructorStudentsData(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <DashboardComingSoonGate
          role="instructor"
          pageId="my-students"
          title="My Students"
        >
          <InstructorStudentsView initialData={data} />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
