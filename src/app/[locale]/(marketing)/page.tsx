import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { CourseGridSection, SingleVideoSection } from "@/components/common";
import {
  HeroSection,
  LiveCoursesFeaturesSection,
  StatsSection,
  StudentPortalSection,
  TestimonialsSection,
} from "@/features/home";
import { buildMetadata } from "@/lib/seo";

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

  return (
    <main className="flex-1">
      <HeroSection />
      <StatsSection />
      <CourseGridSection paddingTop="none" />
      <LiveCoursesFeaturesSection />
      <CourseGridSection
        id="recorded-courses"
        title={tRecorded("heading")}
        subtitle={tRecorded("description")}
        defaultCourseVariant="recorded"
        paddingTop="lg"
        paddingBottom="lg"
      />
      <SingleVideoSection
        id="video-showcase"
        videoSrc="/institute-showcase.mp4"
        posterSrc="/video-poster.jpg"
        paddingTop="none"
        paddingBottom="lg"
      />
      <StudentPortalSection />
      <CourseGridSection
        id="free-courses"
        title={tFree("heading")}
        subtitle={tFree("description")}
        defaultCourseVariant="free"
        paddingTop="lg"
        paddingBottom="lg"
      />
      <TestimonialsSection />
    </main>
  );
}
