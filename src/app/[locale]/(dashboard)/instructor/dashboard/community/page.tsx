import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { StudentCommunityView } from "@/features/student/components/StudentCommunityView";
import { routing } from "@/i18n/routing";
import { Container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorCommunityPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorCommunityPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Community Feed — Instructor Portal",
    description:
      "Connect with students, answer course questions, and share important updates across your assigned batches.",
    pathname: "/instructor/dashboard/community",
    locale,
  });
}

export default async function InstructorCommunityPage({
  params,
}: InstructorCommunityPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;
  const data = await Container.getInstance()
    .getInstructorService()
    .getInstructorCommunityData(locale);

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full max-w-full bg-[#F7F7F5] px-3.5 py-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <DashboardComingSoonGate
          role="instructor"
          pageId="community"
          title="Community"
        >
          <StudentCommunityView
            initialPosts={data.posts}
            basePath="/instructor/dashboard/community"
            fallbackRole="instructor"
          />
        </DashboardComingSoonGate>
      </div>
    </NextIntlClientProvider>
  );
}
