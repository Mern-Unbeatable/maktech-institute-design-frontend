import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { NotificationsListView } from "@/components/common/NotificationsListView";
import { INSTRUCTOR_NOTIFICATIONS_MOCK_DATA } from "@/features/instructor/mocks/instructorNotificationsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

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
  const t = await getTranslations({ locale, namespace: "instructorNotifications" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/instructor/dashboard/notifications",
    locale,
  });
}

export default async function InstructorNotificationsPage({
  params,
}: InstructorNotificationsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("instructorNotifications");

  return (
    <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <DashboardComingSoonGate
        role="instructor"
        pageId="notifications"
        title="Notifications"
      >
        <NotificationsListView
          notifications={INSTRUCTOR_NOTIFICATIONS_MOCK_DATA}
          heading={t("heading")}
          subtitle={t("subtitle")}
          markAllReadLabel={t("markAllRead")}
          unreadLabel={t("unread")}
          emptyText={t("emptyText")}
        />
      </DashboardComingSoonGate>
    </div>
  );
}
