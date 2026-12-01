import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { InstructorAffiliateView } from "@/features/instructor/components/InstructorAffiliateView";
import { createInstructorService } from "@/features/instructor/createInstructorService";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorAffiliatePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorAffiliatePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "instructorAffiliate" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/instructor/dashboard/affiliate",
    locale,
  });
}

export default async function InstructorAffiliatePage({
  params,
}: InstructorAffiliatePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;
  // Use fresh factory to avoid Turbopack HMR stale InstructorService bindings
  const data = await createInstructorService().getInstructorAffiliateData(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <DashboardComingSoonGate
          role="instructor"
          pageId="affiliate-promo"
          title="Affiliate & Promo"
        >
          <InstructorAffiliateView initialData={data} />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
