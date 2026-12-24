import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { StudentProgressView } from "@/features/student/components/StudentProgressView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface StudentProgressPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentProgressPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "লার্নিং প্রোগ্রেস ও অ্যানালিটিক্স — স্টুডেন্ট পোর্টাল"
        : "Learning Progress & Analytics — Student Portal",
    description:
      locale === "bn"
        ? "আপনার কোর্সের অগ্রগতি, উপস্থিতি এবং মূল্যায়ন ফলাফলের স্পষ্ট চিত্র।"
        : "A clear view of your momentum, attendance, and assessment performance across all enrolled courses.",
    pathname: "/student/dashboard/progress",
    locale,
  });
}

export default async function StudentProgressPage({
  params,
}: StudentProgressPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
        <StudentProgressView />
      </div>
    </NextIntlClientProvider>
  );
}

