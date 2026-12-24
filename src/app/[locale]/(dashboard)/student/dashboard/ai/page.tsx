import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { MakAiInterface } from "@/components/common/MakAiInterface";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface StudentAiPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentAiPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Mak AI Learning Assistant — Student Portal",
    description:
      "24/7 AI tutor and academic learning companion powered by your enrolled courses and syllabus data.",
    pathname: "/student/dashboard/ai",
    locale,
  });
}

export default async function StudentAiPage({ params }: StudentAiPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full h-[calc(100dvh-4rem)] lg:h-[100dvh] flex flex-col p-0 m-0 overflow-hidden bg-[#F7F7F5]">
        <MakAiInterface />
      </div>
    </NextIntlClientProvider>
  );
}

