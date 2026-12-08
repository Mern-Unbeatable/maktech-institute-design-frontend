import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container, Section } from "@/components/common";
import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import {
  CourseCertificateSection,
  CourseDetailsHero,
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
  "ai-automation",
  "graphic-design",
  "video-editing",
  "cyber-security",
  "networking-it-support",
  "industrial-automation",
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

  const outcomes = course.learningOutcomes ?? [
    "Digital Marketing Fundamentals",
    "Facebook & Instagram Ads",
    "Google Ads & YouTube Ads",
    "Search Engine Optimization (SEO)",
    "Social Media Marketing",
    "Content Marketing Strategy",
    "Web Analytics & Server-Side Tracking",
    "Marketing Funnel & Lead Generation",
    "E-Commerce Marketing",
    "Campaign Optimization & Performance Tracking",
    "Freelancing Marketplace & Client Communication",
    "Real-World Digital Marketing Projects",
  ];

  return (
    <Section as="main" className="bg-[#FAF8F5] py-6 sm:py-10 lg:py-12 min-h-screen">
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Container>
        {/* 1. Course Details Hero Section */}
        <CourseDetailsHero course={course} />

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
                {course.aboutParagraphs?.map((p, idx) => (
                  <p key={idx}>{p}</p>
                )) ?? (
                  <>
                    <p>
                      In today&apos;s digital world, Digital Marketing skills are essential for
                      building an online career, starting a freelancing journey, or growing your own
                      business. Our Full Stack Digital Marketing Course is designed to take you
                      from the fundamentals to advanced marketing strategies, including Facebook
                      Ads, Google Ads, SEO, Social Media Marketing, Content Marketing, Web
                      Analytics, and Server-Side Tracking.
                    </p>
                    <p>
                      This course goes beyond theory. You&apos;ll gain hands-on experience through
                      practical assignments, industry-relevant tools, and real-world projects. Learn
                      how to reach the right audience through Facebook and Google Ads, increase
                      organic website traffic with SEO, analyze campaign performance using data, and
                      develop effective marketing strategies for clients and businesses.
                    </p>
                  </>
                )}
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
              <div className="mt-8">
                <h3 className="font-manrope text-base sm:text-lg font-bold text-neutral-900 not-prose">
                  {t("whatYoullGetAfter")}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-700">
                  {course.afterCompletionText ??
                    "You'll get access to the complete study plan, step-by-step learning guidelines, practical assignments, opportunities to work on real-world projects, and freelancing guidelines at the end of each module. You'll also receive guidance and support to improve your skills, find clients, and get started on freelancing marketplaces."}
                </p>
              </div>

              {/* Can You Join Without Any Previous Digital Marketing Experience? */}
              <div className="mt-6">
                <h3 className="font-manrope text-base sm:text-lg font-bold text-neutral-900 not-prose">
                  {t("canYouJoin")}
                </h3>
                <p className="mt-2 text-sm sm:text-base leading-relaxed text-neutral-700">
                  {course.experienceRequirements ??
                    "Absolutely! We'll start from the very basics, so you don't need any prior experience. With consistent practice, regular participation, and a willingness to learn, you can gradually develop your skills and work toward becoming a professional digital marketer."}
                </p>
              </div>

              {/* Closing Motivational Note */}
              <p className="mt-6 font-semibold text-sm sm:text-base text-neutral-900">
                {course.closingNote ??
                  "Don't just learn Digital Marketing—turn your skills into real opportunities and start building your future today!"}
              </p>
            </article>

            {/* Curriculum Modules Accordion */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseModulesAccordion
                modules={course.modules}
                totalModules={course.modulesCount ?? 6}
                totalClasses={32}
                totalProjects={course.projectsCount ?? 11}
                totalResources={23}
              />
            </div>

            {/* What Tools You Will Learn */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseToolsSection />
            </div>

            {/* Instructor Showcase */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseInstructorCard
                instructor={course.instructor}
                instructors={course.instructors}
              />
            </div>

            {/* Certificate Section */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseCertificateSection certificateImage={course.certificateImage} />
            </div>

            {/* What Our Learner Say (Reviews) */}
            <div className="mt-10 sm:mt-12 pt-8 border-t border-neutral-300/60">
              <CourseReviewsSection reviews={course.reviews} />
            </div>
          </div>

          {/* Right Column: Sticky Enrollment Card */}
          <div className="w-full min-w-0 lg:sticky lg:top-36 lg:self-start z-20">
            <CourseStickyCard course={course} />
          </div>
        </div>
      </Container>
    </Section>
  );
}

