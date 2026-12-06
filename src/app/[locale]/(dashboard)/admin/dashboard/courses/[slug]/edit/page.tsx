import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminCourseFormView } from "@/features/admin";
import { FLAGSHIP_COURSE_DETAILS } from "@/features/courses/mocks/coursesData";
import { routing } from "@/i18n/routing";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface AdminEditCoursePageProps {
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
}: AdminEditCoursePageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const t = await getTranslations({ locale, namespace: "adminCourseForm" });
  const courseService = container.getCourseService();
  const course =
    (await courseService.getCourseBySlug(slug, locale)) ?? FLAGSHIP_COURSE_DETAILS;

  return buildMetadata({
    title: `${course.title} — ${t("editMetaTitle")}`,
    description: t("metaDescription"),
    pathname: `/admin/dashboard/courses/${slug}/edit`,
    locale,
  });
}

export default async function AdminEditCoursePage({
  params,
}: AdminEditCoursePageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const courseService = container.getCourseService();
  const course = await courseService.getCourseBySlug(slug, locale);

  if (!course && !ADMIN_COURSE_SLUGS.includes(slug)) {
    notFound();
  }

  const resolved = course ?? FLAGSHIP_COURSE_DETAILS;

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminCourseFormView
        mode="edit"
        initialValues={{
          courseType: "live",
          categoryId: resolved.categoryId,
          batchName: "Batch 01",
          price: String(resolved.price ?? ""),
          totalModules: resolved.modulesCount,
          liveClasses: resolved.liveClassesCount,
          project: resolved.projectsCount,
          batchStartDate: "",
          classTime: "21:00-22:00",
          days: ["sat", "sun", "mon"],
          title: resolved.title,
          shortDescription: resolved.description ?? "",
          aboutCourse: resolved.aboutParagraphs?.join("\n\n") ?? "",
          whatYouGet: (resolved.stickyChecklist ?? []).join("\n"),
        }}
      />
    </div>
  );
}
