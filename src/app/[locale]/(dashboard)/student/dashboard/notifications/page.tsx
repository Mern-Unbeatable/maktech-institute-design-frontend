import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { StudentNotificationsView } from "@/features/student/components/StudentNotificationsView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface StudentNotificationsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentNotificationsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "বিজ্ঞপ্তি — স্টুডেন্ট পোর্টাল"
        : "Notifications — Student Portal",
    description:
      locale === "bn"
        ? "ক্লাস, রিসোর্স, টেস্ট এবং আপনার লার্নিং কমিউনিটির সর্বশেষ আপডেটের সাথে যুক্ত থাকুন।"
        : "Stay current with classes, resources, tests, and your learning community.",
    pathname: "/student/dashboard/notifications",
    locale,
  });
}

export default async function StudentNotificationsPage({
  params,
}: StudentNotificationsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
        <StudentNotificationsView />
      </div>
    </NextIntlClientProvider>
  );
}

