import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { NotificationsListView } from "@/components/common/NotificationsListView";
import { ADMIN_NOTIFICATIONS_MOCK_DATA } from "@/features/admin/mocks/adminNotificationsMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminNotificationsPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminNotificationsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminNotifications" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/notifications",
    locale,
  });
}

export default async function AdminNotificationsPage({
  params,
}: AdminNotificationsPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("adminNotifications");

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <NotificationsListView
        notifications={ADMIN_NOTIFICATIONS_MOCK_DATA}
        heading={t("heading")}
        subtitle={t("subtitle")}
        markAllAsReadLabel={t("markAllAsRead")}
        allMarkedReadToast={t("allMarkedReadToast")}
        emptyTitle={t("emptyTitle")}
        emptyDescription={t("emptyDescription")}
        deleteNotificationLabel={t("deleteNotification")}
        deletedToast={t("deletedToast")}
        unreadLabel={t("unread")}
      />
    </div>
  );
}
