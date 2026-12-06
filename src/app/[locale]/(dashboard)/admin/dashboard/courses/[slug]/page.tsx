import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { AdminCourseDetailsView } from "@/features/admin";
import { FLAGSHIP_COURSE_DETAILS } from "@/features/courses/mocks/coursesData";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface AdminCourseDetailsPageProps {
  params: Promise<{ locale: string; slug: string }>;
}

const ADMIN_COURSE_SLUGS = [
  "masterclass",
  "seo-google-ads",
  "social-media-growth",
  "campus-bootcamp",
  "nextjs-masterclass",
  "python",
  "ui-ux",
  "cybersecurity",
  "flutter",
  "video-editing",
  "web-development",
];

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    ADMIN_COURSE_SLUGS.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({
  params,
}: AdminCourseDetailsPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "adminCourseDetails" });
  const courseService = container.getCourseService();
  const course =
    (await courseService.getCourseBySlug(slug, locale)) ?? FLAGSHIP_COURSE_DETAILS;

  return buildMetadata({
    title: `${course.title} — ${t("metaTitle")}`,
    description: t("metaDescription"),
    pathname: `/admin/dashboard/courses/${slug}`,
    locale,
  });
}

export default async function AdminCourseDetailsPage({
  params,
}: AdminCourseDetailsPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const courseService = container.getCourseService();
  const course = await courseService.getCourseBySlug(slug, locale);

  if (!course && !ADMIN_COURSE_SLUGS.includes(slug)) {
    notFound();
  }

  const resolved = course ?? {
    ...FLAGSHIP_COURSE_DETAILS,
    title: FLAGSHIP_COURSE_DETAILS.title,
    href: `/admin/dashboard/courses/${slug}`,
  };

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <Suspense fallback={null}>
        <AdminCourseDetailsView course={resolved} />
      </Suspense>
    </div>
  );
}
