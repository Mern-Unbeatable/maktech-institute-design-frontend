import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import {
  MOCK_STUDENT_COURSE_LEARNING,
  StudentClassroomPlayerView,
} from "@/features/student";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentLearningPageProps {
  params: Promise<{ locale: string; slug: string }>;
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
}: StudentLearningPageProps): Promise<Metadata> {
  const { locale, slug } = await params;

  const formattedTitle = slug
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return buildMetadata({
    title: `${formattedTitle} — Classroom Player`,
    description: `Interactive classroom video player and course modules for ${formattedTitle}.`,
    pathname: `/student/dashboard/learning/${slug}`,
    locale,
  });
}

export default async function StudentLearningPage({
  params,
}: StudentLearningPageProps) {
  const { locale, slug } = await params;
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
      <StudentClassroomPlayerView data={courseData} />
    </div>
  );
}
