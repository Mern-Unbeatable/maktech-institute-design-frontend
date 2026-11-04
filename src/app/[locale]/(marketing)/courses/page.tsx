import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { Container, Section } from "@/components/common";
import { ProductCard } from "@/components/common/ProductCard";
import { BreadcrumbJsonLd } from "@/components/seo";
import { env } from "@/config/env";
import { CoursesFilterSidebar, CoursesPagination } from "@/features/courses";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";

interface CoursesPageProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    type?: string;
    category?: string;
    page?: string;
    free?: string;
  }>;
}

export async function generateMetadata({ params }: CoursesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "coursesPage" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/courses",
    locale,
  });
}

/**
 * Courses Catalog Page translated directly from Figma specification.
 *
 * LAYOUT ANATOMY:
 * - Left Sidebar: Filter panel (Course Type & Course Category radio options)
 * - Right Area:
 *   - Heading: "All courses" + "10 Courses Available" (or dynamic count)
 *   - Responsive Grid: 3-column ProductCard layout
 *   - Bottom: Centered Pagination bar (< 1 [2] 3 ... 15 >)
 */
export default async function CoursesPage({ params, searchParams }: CoursesPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  const resolvedSearchParams = await searchParams;

  // Resolve type (handle ?free=true legacy compatibility)
  const resolvedType =
    resolvedSearchParams.type ?? (resolvedSearchParams.free === "true" ? "free" : "all");
  const resolvedCategory = resolvedSearchParams.category ?? "all";
  const resolvedPage = resolvedSearchParams.page ? parseInt(resolvedSearchParams.page, 10) : 1;

  const t = await getTranslations("coursesPage");
  const courseService = container.getCourseService();

  const result = await courseService.getCatalogCourses(
    {
      type: resolvedType,
      category: resolvedCategory,
      page: resolvedPage,
      limit: 12,
    },
    locale,
  );

  const breadcrumbs = [
    {
      name: locale === "bn" ? "হোম" : "Home",
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}`,
    },
    {
      name: t("title"),
      url: `${env.NEXT_PUBLIC_APP_URL}/${locale}/courses`,
    },
  ];

  return (
    <Section
      as="main"
      id="courses-catalog-top"
      className="bg-[#FAF8F5] py-8 sm:py-12 lg:py-14 min-h-[calc(100vh-160px)] scroll-mt-20 sm:scroll-mt-24"
    >
      <BreadcrumbJsonLd items={breadcrumbs} />
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-start lg:gap-10 xl:gap-12">
          {/* Left Column: Filter Sidebar */}
          <CoursesFilterSidebar
            currentType={resolvedType}
            currentCategory={resolvedCategory}
          />

          {/* Right Column: Catalog Heading, Cards Grid & Pagination */}
          <div className="flex-1 min-w-0">
            {/* Header: Title & Available Count */}
            <header className="mb-6 sm:mb-8">
              <h1 className="font-manrope text-2xl sm:text-3xl lg:text-[32px] font-bold text-neutral-900 leading-tight">
                {t("title")}
              </h1>
              <p className="mt-1 font-plus-jakarta-sans text-sm font-normal text-neutral-500">
                {t("availableCount", { count: result.total })}
              </p>
            </header>

            {/* Courses Grid */}
            {result.courses.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {result.courses.map((course) => (
                  <ProductCard
                    key={course.id}
                    id={course.id}
                    title={course.title}
                    description={course.description ?? ""}
                    thumbnail={course.thumbnail}
                    href={course.href}
                    variant={course.variant ?? "live"}
                    badges={
                      course.badges ??
                      (course.badgeLive && course.badgeType
                        ? [course.badgeLive, course.badgeType]
                        : undefined)
                    }
                    startDate={course.startDate}
                    availableSeats={course.seatsAvailable}
                    totalSeats={course.totalSeats ?? 20}
                    price={course.price}
                    originalPrice={course.originalPrice}
                    discountText={course.discountText}
                    offerDeadlineText={course.offerDeadlineText}
                  />
                ))}
              </div>
            ) : (
              /* Empty State */
              <div className="flex flex-col items-center justify-center rounded-[16px] border border-dashed border-neutral-300 bg-white/60 p-12 text-center">
                <p className="text-base font-medium text-neutral-600">
                  {t("noCoursesFound")}
                </p>
              </div>
            )}

            {/* Bottom Pagination */}
            {result.totalPages > 1 && (
              <div className="mt-10 sm:mt-12 lg:mt-14">
                <CoursesPagination
                  page={result.page}
                  totalPages={result.totalPages}
                  currentType={resolvedType}
                  currentCategory={resolvedCategory}
                />
              </div>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
}

