import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { ChatInterface } from "@/components/common/ChatInterface";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface StudentChatPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentChatPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Chat & Discussions — Student Portal",
    description:
      "Direct messaging and study groups to connect with instructors, mentors, and batch peers.",
    pathname: "/student/dashboard/chat",
    locale,
  });
}

export default async function StudentChatPage({
  params,
}: StudentChatPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full h-[calc(100dvh-4rem)] lg:h-[100dvh] flex flex-col p-0 m-0 overflow-hidden">
        <ChatInterface />
      </div>
    </NextIntlClientProvider>
  );
}

