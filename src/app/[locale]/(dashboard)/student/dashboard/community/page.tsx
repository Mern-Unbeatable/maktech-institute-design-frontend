import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { StudentCommunityView } from "@/features/student/components/StudentCommunityView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentCommunityPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: StudentCommunityPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Community Feed — Student Portal",
    description:
      "Learn together, ask better questions, and stay connected with your batch peers and mentors.",
    pathname: "/student/dashboard/community",
    locale,
  });
}

export default async function StudentCommunityPage({
  params,
}: StudentCommunityPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full max-w-full bg-[#F7F7F5] px-3.5 py-4 sm:p-6 lg:p-10 overflow-x-hidden">
      <StudentCommunityView />
    </div>
  );
}

