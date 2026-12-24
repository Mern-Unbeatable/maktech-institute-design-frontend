import { buildWebSiteSchema } from "@/lib/seo";

import { JsonLd } from "./JsonLd";

interface WebSiteJsonLdProps {
  locale: string;
}

export function WebSiteJsonLd({ locale }: WebSiteJsonLdProps) {
  const schema = buildWebSiteSchema(locale);
  return <JsonLd data={schema} />;
}
