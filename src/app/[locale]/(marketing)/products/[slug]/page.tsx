import { redirect } from "next/navigation";

interface ProductsSlugRedirectProps {
  params: Promise<{ locale: string; slug: string }>;
}

export default async function ProductsSlugRedirectPage({
  params,
}: ProductsSlugRedirectProps) {
  const { locale, slug } = await params;
  redirect(`/${locale}/store/${slug}`);
}
