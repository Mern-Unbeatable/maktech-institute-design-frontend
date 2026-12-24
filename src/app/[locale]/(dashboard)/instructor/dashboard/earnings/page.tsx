import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { InstructorEarningsView } from "@/features/instructor/components/InstructorEarningsView";
import { createInstructorService } from "@/features/instructor/createInstructorService";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorEarningsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorEarningsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructorEarnings" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/instructor/dashboard/earnings",
    locale,
  });
}

export default async function InstructorEarningsPage({
  params,
}: InstructorEarningsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;
  // Use fresh factory to avoid Turbopack HMR stale InstructorService bindings
  const data = await createInstructorService().getInstructorEarningsData(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <DashboardComingSoonGate
          role="instructor"
          pageId="earnings"
          title="Earnings"
        >
          <InstructorEarningsView initialData={data} />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
