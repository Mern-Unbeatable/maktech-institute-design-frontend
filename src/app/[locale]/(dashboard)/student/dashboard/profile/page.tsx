import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { ProfileSettingsView } from "@/components/common/ProfileSettingsView";
import { MOCK_STUDENT_PROFILE } from "@/features/student/mocks/studentProfileMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface StudentProfilePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentProfilePageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "প্রোফাইল ও অ্যাকাউন্ট সেটিংস — স্টুডেন্ট পোর্টাল"
        : "Profile & Account Settings — Student Portal",
    description:
      locale === "bn"
        ? "আপনার ব্যক্তিগত যোগাযোগের তথ্য, সিকিউরিটি পাসওয়ার্ড এবং সেশন সেটিংস পরিচালনা করুন।"
        : "Manage your personal contact details, security credentials, and session settings.",
    pathname: "/student/dashboard/profile",
    locale,
  });
}

export default async function StudentProfilePage({
  params,
}: StudentProfilePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
        <ProfileSettingsView initialProfile={MOCK_STUDENT_PROFILE} />
      </div>
    </NextIntlClientProvider>
  );
}

