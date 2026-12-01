import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { INSTRUCTOR_NOTIFICATIONS_MOCK_DATA } from "@/features/instructor/mocks/instructorNotificationsMockData";
import { StudentNotificationsView } from "@/features/student/components/StudentNotificationsView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorNotificationsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorNotificationsPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "বিজ্ঞপ্তি — প্রশিক্ষক পোর্টাল"
        : "Notifications — Instructor Portal",
    description:
      locale === "bn"
        ? "ক্লাস, সাবমিশন, রিসোর্স এবং কমিউনিটির সর্বশেষ আপডেটের সাথে যুক্ত থাকুন।"
        : "Stay current with classes, submissions, resources, and your teaching community.",
    pathname: "/instructor/dashboard/notifications",
    locale,
  });
}

export default async function InstructorNotificationsPage({
  params,
}: InstructorNotificationsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <DashboardComingSoonGate
          role="instructor"
          pageId="notifications"
          title="Notifications"
        >
          <StudentNotificationsView
            initialNotifications={INSTRUCTOR_NOTIFICATIONS_MOCK_DATA}
          />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
