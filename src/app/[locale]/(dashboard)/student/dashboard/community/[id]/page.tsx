import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { isDashboardPageEnabled } from "@/config/dashboardFeatureFlags";
import { StudentCommunityPostDetailView } from "@/features/student/components/StudentCommunityPostDetailView";
import { STUDENT_COMMUNITY_POSTS } from "@/features/student/mocks/studentCommunityMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentCommunityPostPageProps {
  params: Promise<{ locale: string; id: string }>;
}

export function generateStaticParams() {
  return routing.locales.flatMap((locale) =>
    STUDENT_COMMUNITY_POSTS.map((post) => ({
      locale,
      id: post.id,
    })),
  );
}

export async function generateMetadata({
  params,
}: StudentCommunityPostPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const post = STUDENT_COMMUNITY_POSTS.find((p) => p.id === id) ?? STUDENT_COMMUNITY_POSTS[0];

  const titlePrefix = post ? `${post.authorName}'s Discussion` : "Community Discussion";

  return buildMetadata({
    title: `${titlePrefix} — Student Portal`,
    description: post ? post.content.slice(0, 150) : "Join the discussion in the MakTech Student Community.",
    pathname: `/student/dashboard/community/${id}`,
    locale,
  });
}

export default async function StudentCommunityPostDetailPage({
  params,
}: StudentCommunityPostPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isDashboardPageEnabled("student", "community")) {
    return (
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <ComingSoonPage title="Community" />
      </div>
    );
  }

  const post = STUDENT_COMMUNITY_POSTS.find((p) => p.id === id) ?? STUDENT_COMMUNITY_POSTS[0];

  if (!post) {
    notFound();
  }

  return (
    <div className="w-full max-w-full bg-[#F7F7F5] px-3.5 py-4 sm:p-6 lg:p-10 overflow-x-hidden">
      <StudentCommunityPostDetailView post={post} />
    </div>
  );
}

