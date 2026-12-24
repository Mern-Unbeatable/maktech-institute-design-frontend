import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { InstructorDashboardOverviewView } from "@/features/instructor/components/InstructorDashboardOverviewView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface DashboardPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: DashboardPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructorDashboard" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/instructor/dashboard",
    locale,
  });
}

export default async function InstructorDashboardPage({ params }: DashboardPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <DashboardComingSoonGate
          role="instructor"
          pageId="overview"
          title="Dashboard Overview"
        >
          <InstructorDashboardOverviewView />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
