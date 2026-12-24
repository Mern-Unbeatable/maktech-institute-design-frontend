import { ArrowLeft, Layers, UserCheck } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface InstructorSubpageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const slugs = [
    "batches",
    "live",
    "submissions",
    "payouts",
  ];

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: InstructorSubpageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const formattedSlug = slug.charAt(0).toUpperCase() + slug.slice(1);

  return buildMetadata({
    title: `${formattedSlug} — Faculty Desk`,
    description: `Manage instructor ${slug} on MakTech Institute faculty portal.`,
    pathname: `/instructor/dashboard/${slug}`,
    locale,
  });
}

export default async function InstructorDashboardSubpage({ params }: InstructorSubpageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const account = DEMO_ACCOUNTS.instructor;
  const formattedSlug = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 font-plus-jakarta-sans">
          <Link href="/instructor/dashboard" className="hover:text-neutral-900 transition-colors">
            <span>Faculty Desk</span>
          </Link>
          <span>/</span>
          <span className="text-neutral-900 font-bold capitalize">{slug}</span>
        </div>

        <Link
          href="/instructor/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-brand-action transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Desk</span>
        </Link>
      </div>

      <div className="rounded-[20px] border border-neutral-200/80 bg-white p-6 sm:p-8 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-[12px] bg-amber-500/10 text-amber-700">
            <UserCheck className="size-6" />
          </div>
          <div>
            <h1 className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
              Instructor {formattedSlug} Management
            </h1>
            <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-0.5">
              Curriculum, active lectures, and grading pipeline for {account.name}.
            </p>
          </div>
        </div>

        <div className="rounded-[14px] border border-dashed border-neutral-300 bg-[#FAF8F5] p-8 text-center flex flex-col items-center justify-center">
          <Layers className="size-10 text-amber-600/40 mb-3" />
          <h3 className="font-manrope text-base font-bold text-neutral-800">
            {formattedSlug} Records Active
          </h3>
          <p className="font-plus-jakarta-sans text-xs text-neutral-500 max-w-md mt-1">
            Data synchronized with MakTech Faculty Desk.
          </p>
        </div>
      </div>
    </div>
  );
}
