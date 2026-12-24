import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { NextIntlClientProvider } from "next-intl";
import { setRequestLocale } from "next-intl/server";

import { ComingSoonPage } from "@/components/dashboard/ComingSoonPage";
import { isDashboardPageEnabled } from "@/config/dashboardFeatureFlags";
import { StudentCommunityPostDetailView } from "@/features/student/components/StudentCommunityPostDetailView";
import { STUDENT_COMMUNITY_POSTS } from "@/features/student/mocks/studentCommunityMockData";
import { routing } from "@/i18n/routing";
import { Container } from "@/lib/container";
import { buildMetadata } from "@/lib/seo";
import bnMessages from "@/messages/bn.json";
import enMessages from "@/messages/en.json";

interface InstructorCommunityPostPageProps {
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
}: InstructorCommunityPostPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const data = await Container.getInstance()
    .getInstructorService()
    .getInstructorCommunityData(locale);
  const post = data.posts.find((p) => p.id === id) ?? data.posts[0];

  const titlePrefix = post ? `${post.authorName}'s Discussion` : "Community Discussion";

  return buildMetadata({
    title: `${titlePrefix} — Instructor Portal`,
    description: post
      ? post.content.slice(0, 150)
      : "Join the discussion in the MakTech Community.",
    pathname: `/instructor/dashboard/community/${id}`,
    locale,
  });
}

export default async function InstructorCommunityPostDetailPage({
  params,
}: InstructorCommunityPostPageProps) {
  const { locale, id } = await params;
  setRequestLocale(locale);

  if (!isDashboardPageEnabled("instructor", "community")) {
    return (
      <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
        <ComingSoonPage title="Community" />
      </div>
    );
  }

  const messages = locale === "bn" ? bnMessages : enMessages;
  const data = await Container.getInstance()
    .getInstructorService()
    .getInstructorCommunityData(locale);
  const post = data.posts.find((p) => p.id === id) ?? data.posts[0];

  if (!post) {
    notFound();
  }

  return (
    <NextIntlClientProvider locale={locale} messages={messages}>
      <div className="w-full max-w-full bg-[#F7F7F5] px-3.5 py-4 sm:p-6 lg:p-8 overflow-x-hidden">
        <StudentCommunityPostDetailView
          post={post}
          basePath="/instructor/dashboard/community"
          fallbackRole="instructor"
        />
      </div>
    </NextIntlClientProvider>
  );
}
