import { redirect } from "next/navigation";

interface ProductsRedirectProps {
  params: Promise<{ locale: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function ProductsRedirectPage({
  params,
  searchParams,
}: ProductsRedirectProps) {
  const { locale } = await params;
  const resolvedSearchParams = await searchParams;

  const urlParams = new URLSearchParams();
  Object.entries(resolvedSearchParams).forEach(([key, value]) => {
    if (typeof value === "string") {
      urlParams.set(key, value);
    } else if (Array.isArray(value)) {
      value.forEach((v) => urlParams.append(key, v));
    }
  });

  const queryString = urlParams.toString();
  const target = queryString ? `/${locale}/store?${queryString}` : `/${locale}/store`;

  redirect(target);
}
