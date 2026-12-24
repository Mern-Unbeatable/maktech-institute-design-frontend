import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { StudentBookmarksView } from "@/features/student/components/StudentBookmarksView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentBookmarksPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentBookmarksPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Bookmarks — Student Portal",
    description: "Open the classes you bookmarked across your enrolled courses.",
    pathname: "/student/dashboard/bookmarks",
    locale,
  });
}

export default async function StudentBookmarksPage({
  params,
}: StudentBookmarksPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-10">
      <StudentBookmarksView />
    </div>
  );
}
