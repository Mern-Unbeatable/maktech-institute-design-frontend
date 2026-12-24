import type { Metadata } from "next";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { StudentEBooksView } from "@/features/student/components/StudentEBooksView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface StudentEBooksPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentEBooksPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title:
      locale === "bn"
        ? "কোর্স ই-বুক ও রেফারেন্স লাইব্রেরি — স্টুডেন্ট পোর্টাল"
        : "Course E-Books & Reference Guides — Student Portal",
    description:
      locale === "bn"
        ? "আপনার কোর্সের সহায়ক টেকনিক্যাল ই-বুক, হ্যান্ডবুক এবং স্টাডি গাইড পড়ুন।"
        : "Access full-text digital e-books, course handbooks, and practical study guides included with your enrolled programs.",
    pathname: "/student/dashboard/ebooks",
    locale,
  });
}

export default async function StudentEBooksPage({
  params,
}: StudentEBooksPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const messages = locale === "bn" ? bnMessages : enMessages;

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full bg-[#F7F7F5] p-3.5 py-4 sm:p-6 lg:p-10">
        <StudentEBooksView />
      </div>
    </NextIntlClientProvider>
  );
}

