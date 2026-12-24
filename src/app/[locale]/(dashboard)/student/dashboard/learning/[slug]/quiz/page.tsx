import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { StudentQuizLoader } from "@/features/student/components/StudentQuizLoader";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentQuizPageProps {
  params: Promise<{ locale: string; slug: string }>;
  searchParams?: Promise<{ item?: string }>;
}

export function generateStaticParams() {
  const slugs = [
    "complete-digital-marketing-masterclass",
    "turn-social-media-into-growth-engine",
    "seo-google-ads-beginner-to-pro",
  ];

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: StudentQuizPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return buildMetadata({
    title: `${formattedTitle} — Quiz Test`,
    description: `Interactive knowledge evaluation quiz for ${formattedTitle}.`,
    pathname: `/student/dashboard/learning/${slug}/quiz`,
    locale,
  });
}

export default async function StudentQuizPage({
  params,
  searchParams,
}: StudentQuizPageProps) {
  const { locale, slug } = await params;
  const query = searchParams ? await searchParams : undefined;
  setRequestLocale(locale);

  return (
    <div className="flex w-full flex-col">
      <StudentQuizLoader slug={slug} itemId={query?.item} />
    </div>
  );
}
