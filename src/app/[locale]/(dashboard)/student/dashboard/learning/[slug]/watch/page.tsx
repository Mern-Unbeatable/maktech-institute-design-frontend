import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import {
  MOCK_STUDENT_COURSE_LEARNING,
  StudentClassroomPlayerView,
} from "@/features/student";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentWatchPageProps {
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
}: StudentWatchPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return buildMetadata({
    title: `${formattedTitle} — Watch Class Recording`,
    description: `Watch live class recording and track modules for ${formattedTitle}.`,
    pathname: `/student/dashboard/learning/${slug}/watch`,
    locale,
  });
}

export default async function StudentWatchPage({
  params,
  searchParams,
}: StudentWatchPageProps) {
  const { locale, slug } = await params;
  const sParams = searchParams ? await searchParams : {};
  setRequestLocale(locale);

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  const courseData = {
    ...MOCK_STUDENT_COURSE_LEARNING,
    slug,
    courseTitle: formattedTitle,
  };

  return (
    <div className="w-full min-h-screen bg-[#F7F7F5] p-3 sm:p-5 lg:p-6">
      <StudentClassroomPlayerView
        data={courseData}
        initialItemId={sParams?.item}
      />
    </div>
  );
}

