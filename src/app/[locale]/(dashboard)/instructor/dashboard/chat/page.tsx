import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { ChatInterface } from "@/components/common/ChatInterface";
import { DashboardComingSoonGate } from "@/components/dashboard/DashboardComingSoonGate";
import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorChatPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: InstructorChatPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Chat & Discussions — Instructor Portal",
    description:
      "Direct messaging and course discussion channels to connect with students, mentors, and faculty peers.",
    pathname: "/instructor/dashboard/chat",
    locale,
  });
}

export default async function InstructorChatPage({
  params,
}: InstructorChatPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <DashboardComingSoonGate role="instructor" pageId="chat" title="Chat">
        <div className="w-full h-[calc(100dvh-4rem)] lg:h-[100dvh] flex flex-col p-0 m-0 overflow-hidden">
          <ChatInterface
            currentUser={{
              id: "instructor-1",
              name: DEMO_ACCOUNTS.instructor.name,
              initials: "EM",
            }}
          />
        </div>
      </DashboardComingSoonGate>
    </NextIntlClientProvider>
  );
}
