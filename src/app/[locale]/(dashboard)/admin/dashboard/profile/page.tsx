import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ProfileSettingsView } from "@/components/common/ProfileSettingsView";
import { ADMIN_PROFILE_MOCK_DATA } from "@/features/admin/mocks/adminProfileMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminProfilePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: AdminProfilePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminProfile" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/profile",
    locale,
  });
}

export default async function AdminProfilePage({ params }: AdminProfilePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
      <ProfileSettingsView initialProfile={ADMIN_PROFILE_MOCK_DATA} />
    </div>
  );
}
