import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { ProfileSettingsView } from "@/components/common/ProfileSettingsView";
import {
  AFFILIATE_PROFILE_DETAILS_MOCK_DATA,
  AFFILIATE_PROFILE_MOCK_DATA,
} from "@/features/affiliate/mocks/affiliateProfileMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AffiliateProfilePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AffiliateProfilePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "profile" });

  return buildMetadata({
    title:
      locale === "bn"
        ? "প্রোফাইল ও অ্যাকাউন্ট সেটিংস — অ্যাফিলিয়েটর ড্যাশবোর্ড"
        : "Profile & Account Settings — Affiliator Dashboard",
    description: t("metaDescription"),
    pathname: "/affiliate/dashboard/profile",
    locale,
  });
}

export default async function AffiliateProfilePage({
  params,
}: AffiliateProfilePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
      <ProfileSettingsView
        initialProfile={AFFILIATE_PROFILE_MOCK_DATA}
        affiliateDetails={AFFILIATE_PROFILE_DETAILS_MOCK_DATA}
      />
    </div>
  );
}
