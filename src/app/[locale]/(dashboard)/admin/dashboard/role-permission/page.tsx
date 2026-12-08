import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";

import { AdminRolePermissionView } from "@/features/admin/components/AdminRolePermissionView";
import { ADMIN_ROLE_PERMISSION_MOCK_DATA } from "@/features/admin/mocks/adminRolePermissionMockData";
import { routing } from "@/i18n/routing";
import { buildMetadata } from "@/lib/seo";

interface AdminRolePermissionPageProps {
  params: Promise<{ locale: string }>;
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

export async function generateMetadata({
  params,
}: AdminRolePermissionPageProps): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "adminRolePermission" });

  return buildMetadata({
    title: t("metaTitle"),
    description: t("metaDescription"),
    pathname: "/admin/dashboard/role-permission",
    locale,
  });
}

export default async function AdminRolePermissionPage({
  params,
}: AdminRolePermissionPageProps) {
  const { locale } = await params;
  setRequestLocale(locale);

  return (
    <div className="w-full bg-[#F7F7F5] p-4 sm:p-6 lg:p-8">
      <AdminRolePermissionView data={ADMIN_ROLE_PERMISSION_MOCK_DATA} />
    </div>
  );
}
