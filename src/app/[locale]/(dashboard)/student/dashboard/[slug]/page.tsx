import {
  ArrowLeft,
  Award,
  BookMarked,
  Download,
  FolderGit2,
  MessageSquare,
  Sparkles,
  TrendingUp,
  User,
  Users,
} from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { Link, redirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface StudentSubpageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const slugs = [
    "progress",
    "chat",
    "ai",
    "ebooks",
    "notifications",
    "profile",
  ];

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: StudentSubpageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const formattedSlug = slug.charAt(0).toUpperCase() + slug.slice(1);

  return buildMetadata({
    title: `${formattedSlug} — Student Portal`,
    description: `Manage your ${slug} on the MakTech Institute student portal.`,
    pathname: `/student/dashboard/${slug}`,
    locale,
  });
}

export default async function StudentDashboardSubpage({ params }: StudentSubpageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  if (slug === "resources") {
    redirect({ href: "/student/dashboard/resources", locale });
  }

  if (slug === "certificates") {
    redirect({ href: "/student/dashboard/certificates", locale });
  }

  if (slug === "community") {
    redirect({ href: "/student/dashboard/community", locale });
  }

  if (slug === "chat") {
    redirect({ href: "/student/dashboard/chat", locale });
  }

  if (slug === "ai") {
    redirect({ href: "/student/dashboard/ai", locale });
  }

  if (slug === "ebooks") {
    redirect({ href: "/student/dashboard/ebooks", locale });
  }

  if (slug === "progress") {
    redirect({ href: "/student/dashboard/progress", locale });
  }

  const account = DEMO_ACCOUNTS.student;

  const SUBPAGE_TITLES: Record<string, { title: string; subtitle: string; icon: typeof Award }> = {
    certificates: {
      title: "My Certificates & Credentials",
      subtitle: "Official accredited diplomas and certificates issued by MakTech Institute.",
      icon: Award,
    },
    resources: {
      title: "Class Resources & Code Files",
      subtitle: "Download lecture slides, Git repositories, syllabus guides, and project templates.",
      icon: FolderGit2,
    },
    progress: {
      title: "Learning Progress & Analytics",
      subtitle: "Track completion rate across all 4 enrolled courses, quizzes, and project reviews.",
      icon: TrendingUp,
    },
    community: {
      title: "MakTech Student Community",
      subtitle: "Collaborate with 38,000+ alumni, batch peers, and industry mentors across Bangladesh.",
      icon: Users,
    },
    chat: {
      title: "Faculty & Mentor Chat Desk",
      subtitle: "Direct 1-on-1 and batch group channels for instant problem solving and code review.",
      icon: MessageSquare,
    },
    ai: {
      title: "Mak AI Learning Assistant",
      subtitle: "Your intelligent 24/7 coding tutor, quiz evaluator, and syllabus companion.",
      icon: Sparkles,
    },
    ebooks: {
      title: "MakTech Technical eBooks Library",
      subtitle: "Full-text access to industry reference handbooks, design patterns, and guides.",
      icon: BookMarked,
    },
    profile: {
      title: "Student Profile & Academic Record",
      subtitle: "Personal information, emergency contacts, certificate name, and notification preferences.",
      icon: User,
    },
  };

  const currentMeta = SUBPAGE_TITLES[slug] ?? {
    title: slug.charAt(0).toUpperCase() + slug.slice(1),
    subtitle: "Manage your student portal settings and learning materials.",
    icon: Award,
  };

  const PageIcon = currentMeta.icon;

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      {/* Top Breadcrumb & Navigation */}
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 font-plus-jakarta-sans">
          <Link
            href="/student/dashboard"
            className="hover:text-neutral-900 transition-colors flex items-center gap-1"
          >
            <span>My Courses</span>
          </Link>
          <span>/</span>
          <span className="text-neutral-900 font-bold capitalize">{slug}</span>
        </div>

        <Link
          href="/student/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-brand-action transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Courses</span>
        </Link>
      </div>

      {/* Main Subpage Card */}
      <div className="rounded-[20px] border border-neutral-200/80 bg-white p-6 sm:p-8 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] flex flex-col gap-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-[12px] bg-brand-action/10 text-brand-action">
              <PageIcon className="size-6" />
            </div>
            <div>
              <h1 className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
                {currentMeta.title}
              </h1>
              <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-1">
                {currentMeta.subtitle}
              </p>
            </div>
          </div>

          <div className="rounded-[10px] bg-[#FAF8F5] px-3.5 py-2 border border-neutral-200/80 text-xs font-medium text-neutral-700 shrink-0">
            <span className="text-neutral-400 block text-[10px] uppercase font-bold">Student:</span>
            <span className="font-bold text-neutral-900">{account.name}</span>
          </div>
        </div>

        {/* Feature-specific mock display for Certificates */}
        {slug === "certificates" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
            <div className="rounded-[16px] border border-neutral-200/80 bg-[#FAF8F5] p-5 flex flex-col justify-between gap-4">
              <div className="flex items-start justify-between">
                <div>
                  <span className="rounded-full bg-emerald-100 text-emerald-800 px-2.5 py-0.5 text-[10px] font-bold uppercase">
                    Verified Diploma
                  </span>
                  <h3 className="font-manrope text-base font-bold text-neutral-900 mt-2">
                    Complete Digital Marketing Masterclass
                  </h3>
                  <p className="font-plus-jakarta-sans text-xs text-neutral-500 mt-0.5">
                    Credential ID: <span className="font-mono text-neutral-700">MAK-2025-9842</span>
                  </p>
                </div>
                <Award className="size-8 text-brand-action shrink-0" />
              </div>

              <div className="flex items-center justify-between border-t border-neutral-200/70 pt-3 text-xs">
                <span className="text-neutral-500 font-plus-jakarta-sans">Issued: 15 Oct 2025</span>
                <Link
                  href="/certificate/verify"
                  className="font-bold text-brand-action hover:underline flex items-center gap-1"
                >
                  <Download className="size-3.5" />
                  <span>Verify Registry</span>
                </Link>
              </div>
            </div>
          </div>
        )}

        {/* Generic Resource or Progress content items */}
        {slug !== "certificates" && (
          <div className="rounded-[14px] border border-dashed border-neutral-300 bg-[#FAF8F5] p-8 text-center flex flex-col items-center justify-center">
            <PageIcon className="size-10 text-brand-action/40 mb-3" />
            <h3 className="font-manrope text-base font-bold text-neutral-800">
              {currentMeta.title} Active Workspace
            </h3>
            <p className="font-plus-jakarta-sans text-xs text-neutral-500 max-w-md mt-1">
              All records and live activity data for {account.name} are synchronized with MakTech Institute backend.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
