import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import {
  CourseGridSection,
  SingleVideoSection,
  StatsSection,
} from "@/components/common";
import {
  HeroSection,
  LiveCoursesFeaturesSection,
  PartnershipSection,
  StudentPortalSection,
  TestimonialsSection,
} from "@/features/home";
import { container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";
import type { CoursesMegaMenuData } from "@/features/courses/types";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "home" });

  return buildMetadata({
    title: t("title"),
    description: t("subtitle"),
    pathname: "",
    locale,
  });
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  setRequestLocale(locale);
  const tRecorded = await getTranslations({ locale, namespace: "recordedCourses" });
  const tFree = await getTranslations({ locale, namespace: "freeCourses" });
  let megaMenu: CoursesMegaMenuData = { categories: [], coursesByCategory: {} };
  try {
    megaMenu = await container.getCourseService().getMegaMenuData(locale);
  } catch {
    megaMenu = { categories: [], coursesByCategory: {} };
  }

  return (
    <main className="flex-1">
      <HeroSection />
      <StatsSection />
      <CourseGridSection
        paddingTop="none"
        showDeliveryTabs
        initialDeliveryMode="free"
        categories={megaMenu.categories}
        coursesByCategory={megaMenu.coursesByCategory}
        initialCategoryId={megaMenu.categories[0]?.id}
      />
      <LiveCoursesFeaturesSection />
      {/* <CourseGridSection
        id="recorded-courses"
        title={tRecorded("heading")}
        subtitle={tRecorded("description")}
        defaultCourseVariant="recorded"
        paddingTop="lg"
        paddingBottom="lg"
      /> */}
      <SingleVideoSection
        id="video-showcase"
        videoSrc="/institute-showcase.mp4"
        paddingTop="lg"
        paddingBottom="lg"
      />
      <StudentPortalSection />
      {/* <CourseGridSection
        id="free-courses"
        title={tFree("heading")}
        subtitle={tFree("description")}
        defaultCourseVariant="free"
        paddingTop="lg"
        paddingBottom="lg"
      /> */}
      <PartnershipSection />
      <TestimonialsSection />
    </main>
  );
}
