import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Suspense } from "react";

import { Container, Section } from "@/components/common";
import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import {
  CourseCertificateSection,
  CourseDetailsHero,
  FreeCourseRegisterResume,
  CourseInstructorCard,
  CourseModulesAccordion,
  CourseReviewsSection,
  CourseStickyCard,
  CourseToolsSection,
} from "@/features/courses";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface CourseDetailsPageProps {
  params: Promise<{ locale: string; slug: string[] }>;
}

const KNOWN_CATEGORIES = new Set([
  "web-development",
  "mobile-app-development",
  "digital-marketing",
  "ai-data-science",
  "graphic-design",
  "video-editing",
  "cyber-security",
  "networking-it-support",
  "stem-for-kids",
  "ielts",
  "industrial-automation",
  "iot-robotics",
  "govt-job-coaching",
  "ict",
  "ui-ux-design",
  "business-freelancing",
  "quran-education",
]);

function getCategoryOrTypeRedirect(slug: string[], locale: string): string | null {
  if (slug.length !== 1) return null;
  const target = slug[0]?.toLowerCase() ?? "";

  if (KNOWN_CATEGORIES.has(target)) {
    return `/${locale}/courses?category=${target}`;
  }
  if (target === "recorded-courses" || target === "recorded") {
    return `/${locale}/courses?type=recorded`;
  }
  if (target === "free-courses" || target === "free") {
    return `/${locale}/courses?type=free`;
  }
  if (target === "online" || target === "offline") {
    return `/${locale}/courses?type=${target}`;
  }

  return null;
}

export async function generateMetadata({
  params,
}: CourseDetailsPageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const redirectTarget = getCategoryOrTypeRedirect(slug, locale);
  if (redirectTarget) {
    return {};
  }

  const courseService = container.getCourseService();
  const slugPath = slug.join("/");
  const course = await courseService.getCourseBySlug(slugPath, locale);

  if (!course) {
    return {};
  }

  return buildMetadata({
    title: course.title,
    description: course.description ?? "",
    pathname: `/courses/${slugPath}`,
    locale,
  });
}

/**
 * Course Details Page translated directly from Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Top Hero: Two-column layout with Course details, Highlights, Schedule metadata,
 *   Pricing, Dual Action buttons, and Video Preview Showcase.
 * - Bottom Split:
 *   - Left Main (Col 7/8): "About This Course", Numbered Outcomes, Curriculum Accordion,
 *     "What Tools You Will Learn", "Instructor", "Certificate", and "What Our Learner Say".
 *   - Right Sidebar (Col 4/5): Pinned CourseStickyCard with checklist and enrollment actions.
 */
export default async function CourseDetailsPage({ params }: CourseDetailsPageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const redirectTarget = getCategoryOrTypeRedirect(slug, locale);
  if (redirectTarget) {
    redirect(redirectTarget);
  }

  const courseService = container.getCourseService();
  const slugPath = slug.join("/");
  const course = await courseService.getCourseBySlug(slugPath, locale);

  if (!course) {
    notFound();
  }

  const t = await getTranslations("courseDetails");

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: locale === "bn" ? "সকল কোর্স" : "All Courses",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/courses`,
    },
    {
      name: course.title,
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/courses/${slugPath}`,
    },
  ];

  const outcomes = course.learningOutcomes ?? [];

  return (
    <Section as="main" className="bg-[#FAF8F5] py-6 sm:py-10 lg:py-12 min-h-screen">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Container>
        {/* 1. Course Details Hero Section */}
        <Suspense>
          <FreeCourseRegisterResume course={course} />
        </Suspense>
        <CourseDetailsHero course={course} hideMarketingMeta />

        {/* 2. Main Body: Left Content + Right Sticky Enrollment Card */}
        <div className="mt-8 sm:mt-10 lg:mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left Column: Comprehensive Course Details */}
          <div className="flex flex-col font-plus-jakarta-sans min-w-0">
            {/* About This Course Section */}
            <article className="prose prose-neutral max-w-none">
              <h2 className="font-manrope text-2xl sm:text-3xl font-bold text-neutral-900 not-prose">
                {t("aboutHeading")}
              </h2>

              <div className="mt-4 flex flex-col gap-4 text-sm sm:text-base leading-relaxed text-neutral-700">
                {(course.aboutParagraphs ?? []).map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* What You'll Learn: Numbered List */}
              <div className="mt-6">
                <h3 className="font-manrope text-base sm:text-lg font-bold text-neutral-900 not-prose">
                  {t("whatYoullLearn")}
                </h3>
                <ol className="mt-3 grid grid-cols-1 gap-2 text-sm text-neutral-700 list-none pl-0">
                  {outcomes.map((outcome, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="font-semibold text-neutral-900 shrink-0">
                        {idx + 1}.
                      </span>
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ol>
              </div>

              {/* What Will You Get After Completing the Course? */}
              {course.afterCompletionText ? (
              <div className="mt-8">
                <h3 className="font-manrope text-base sm:text-lg font-bold text-neutral-900 not-prose">
                  {t("whatYoullGetAfter")}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-700">
                  {course.afterCompletionText}
                </p>
              </div>
              ) : null}

              {course.experienceRequirements ? (
              <div className="mt-6">
                <h3 className="font-manrope text-base sm:text-lg font-bold text-neutral-900 not-prose">
                  {t("canYouJoin")}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-700">
                  {course.experienceRequirements}
                </p>
              </div>
              ) : null}

              {course.closingNote ? (
              <p className="mt-6 font-semibold text-sm sm:text-base text-neutral-900">
                {course.closingNote}
              </p>
              ) : null}
            </article>

            {/* Curriculum Modules Accordion */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseModulesAccordion
                modules={course.modules ?? []}
                totalModules={course.modulesCount ?? course.modules?.length ?? 0}
                totalClasses={course.liveClassesCount ?? 0}
                totalProjects={course.projectsCount ?? 0}
                totalResources={
                  course.modules?.reduce((sum, mod) => sum + mod.resourcesCount, 0) ?? 0
                }
              />
            </div>

            {/* What Tools You Will Learn */}
            {course.tools?.length ? (
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseToolsSection tools={course.tools} />
            </div>
            ) : null}

            {/* Instructor Showcase */}
            {course.instructor?.name ? (
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseInstructorCard
                instructor={course.instructor}
                instructors={course.instructors}
              />
            </div>
            ) : null}

            {/* Certificate Section */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseCertificateSection certificateImage={course.certificateImage} />
            </div>

            {/* What Our Learner Say (Reviews) */}
            {course.reviews?.length ? (
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseReviewsSection reviews={course.reviews} />
            </div>
            ) : null}
          </div>

          {/* Right Column: Sticky Enrollment Card */}
          <div className="w-full min-w-0 lg:sticky lg:top-36 lg:self-start z-20">
            <CourseStickyCard course={course} hideMarketingMeta />
          </div>
        </div>
      </Container>
    </Section>
  );
}

