import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { INSTRUCTOR_PROFILE_MOCK_DATA } from "@/features/instructor/mocks/instructorProfileMockData";
import { StudentProfileView } from "@/features/student/components/StudentProfileView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorProfilePageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorProfilePageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "প্রোফাইল ও অ্যাকাউন্ট সেটিংস — প্রশিক্ষক পোর্টাল"
        : "Profile & Account Settings — Instructor Portal",
    description:
      locale === "bn"
        ? "আপনার ব্যক্তিগত যোগাযোগের তথ্য, সিকিউরিটি পাসওয়ার্ড এবং সেশন সেটিংস পরিচালনা করুন।"
        : "Manage your personal contact details, security credentials, and session settings.",
    pathname: "/instructor/dashboard/profile",
    locale,
  });
}

export default async function InstructorProfilePage({
  params,
}: InstructorProfilePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full min-h-screen bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <DashboardComingSoonGate
          role="instructor"
          pageId="profile"
          title="Profile"
        >
          <StudentProfileView initialProfile={INSTRUCTOR_PROFILE_MOCK_DATA} />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
