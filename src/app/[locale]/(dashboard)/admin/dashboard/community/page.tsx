import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { StudentCommunityView } from "@/features/student/components/StudentCommunityView";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminCommunityPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminCommunityPageProps): Promise<Metadata> {
  const { locale } = await params;

  return buildMetadata({
    title: "Community Feed — Admin Dashboard",
    description:
      "Learn together, ask better questions, and stay connected with your category.",
    pathname: "/admin/dashboard/community",
    locale,
  });
}

export default async function AdminCommunityPage({
  params,
}: AdminCommunityPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full max-w-full overflow-x-hidden bg-[#F7F7F5] px-3.5 py-4 sm:p-6 lg:p-8">
      <StudentCommunityView
        basePath="/admin/dashboard/community"
        fallbackRole="admin"
      />
    </div>
  );
}
