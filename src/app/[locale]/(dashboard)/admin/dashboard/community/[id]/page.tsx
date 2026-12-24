import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { isDashboardPageEnabled } from "@/config/dashboardFeatureFlags";
import { StudentCommunityPostDetailView } from "@/features/student/components/StudentCommunityPostDetailView";
import { STUDENT_COMMUNITY_POSTS } from "@/features/student/mocks/studentCommunityMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminCommunityPostPageProps {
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
}: AdminCommunityPostPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const post =
    STUDENT_COMMUNITY_POSTS.find((p) => p.id === id) ??
    STUDENT_COMMUNITY_POSTS[0];

  const titlePrefix = post
    ? `${post.authorName}'s Discussion`
    : "Community Discussion";

  return buildMetadata({
    title: `${titlePrefix} — Admin Dashboard`,
    description: post
      ? post.content.slice(0, 150)
      : "Join the discussion in the MakTech Community.",
    pathname: `/admin/dashboard/community/${id}`,
    locale,
  });
}

export default async function AdminCommunityPostDetailPage({
  params,
}: AdminCommunityPostPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isDashboardPageEnabled("admin", "community")) {
    return (
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <ComingSoonPage title="Community" />
      </div>
    );
  }

  const post =
    STUDENT_COMMUNITY_POSTS.find((p) => p.id === id) ??
    STUDENT_COMMUNITY_POSTS[0];

  if (!post) {
    notFound();
  }

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-[#F7F7F5] px-3.5 py-4 sm:p-6 lg:p-8">
      <StudentCommunityPostDetailView
        post={post}
        basePath="/admin/dashboard/community"
        fallbackRole="admin"
      />
    </div>
  );
}
