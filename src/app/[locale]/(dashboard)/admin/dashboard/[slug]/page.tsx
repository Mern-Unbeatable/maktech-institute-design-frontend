import { ArrowLeft, ShieldCheck } from "lucide-react";
import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";

import { DEMO_ACCOUNTS } from "@/features/auth/mocks/authMockData";
import { Link } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminSubpageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export function generateStaticParams() {
  const slugs = [
    "affiliates",
    "promo-codes",
    "upsell-offers",
    "categories",
    "community",
    "chat",
    "certificates",
    "store",
    "book-orders",
    "analytics",
    "payouts",
    "help-center",
    "instructor-requests",
    "faq",
    "settings",
    "notifications",
    "profile",
  ];

  return routing.locales.flatMap((locale) =>
    slugs.map((slug) => ({ locale, slug })),
  );
}

export async function generateMetadata({ params }: AdminSubpageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  const formattedSlug = slug.charAt(0).toUpperCase() + slug.slice(1);

  return buildMetadata({
    title: `${formattedSlug} — Admin Dashboard`,
    description: `Manage administrative ${slug} on the MakTech Institute admin dashboard.`,
    pathname: `/admin/dashboard/${slug}`,
    locale,
  });
}

export default async function AdminDashboardSubpage({ params }: AdminSubpageProps) {
  const { locale, slug } = await params;
  setRequestLocale(locale);
  const account = DEMO_ACCOUNTS.admin;
  const formattedSlug = slug.charAt(0).toUpperCase() + slug.slice(1);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8 flex flex-col gap-6">
      <div className="flex items-center justify-between border-b border-neutral-200/80 pb-4">
        <div className="flex items-center gap-2 text-xs font-medium text-neutral-500 font-plus-jakarta-sans">
          <Link href="/admin/dashboard" className="hover:text-neutral-900 transition-colors">
            <span>Admin Dashboard</span>
          </Link>
          <span>/</span>
          <span className="text-neutral-900 font-bold capitalize">{slug}</span>
        </div>

        <Link
          href="/admin/dashboard"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 hover:text-brand-action transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Overview</span>
        </Link>
      </div>

      <div className="rounded-[20px] border border-neutral-200/80 bg-white p-6 sm:p-8 shadow-[0px_4px_25px_rgba(0,0,0,0.03)] flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="flex size-12 items-center justify-center rounded-[12px] bg-neutral-900/10 text-neutral-900">
            <ShieldCheck className="size-6" />
          </div>
          <div>
            <h1 className="font-manrope text-xl sm:text-2xl font-bold text-neutral-900">
              Institutional {formattedSlug} Console
            </h1>
            <p className="font-plus-jakarta-sans text-xs sm:text-sm text-neutral-500 mt-0.5">
              Enterprise operations and governance panel for {account.name}.
            </p>
          </div>
        </div>

        <div className="rounded-[14px] border border-dashed border-neutral-300 bg-[#FAF8F5] p-8 text-center flex flex-col items-center justify-center">
          <ShieldCheck className="size-10 text-neutral-900/40 mb-3" />
          <h3 className="font-manrope text-base font-bold text-neutral-800">
            {formattedSlug} Records Active
          </h3>
          <p className="font-plus-jakarta-sans text-xs text-neutral-500 max-w-md mt-1">
            Data synchronized with MakTech Institution HQ backend.
          </p>
        </div>
      </div>
    </div>
  );
}
