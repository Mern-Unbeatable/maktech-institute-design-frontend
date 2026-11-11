import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { ChatInterface } from "@/components/common/ChatInterface";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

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

  return (
    <div className="w-full h-[calc(100dvh-4rem)] lg:h-screen flex flex-col p-0 m-0 overflow-hidden">
      <ChatInterface />
    </div>
  );
}

