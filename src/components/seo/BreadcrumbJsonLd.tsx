import { type BreadcrumbItem, buildBreadcrumbListSchema } from "@/lib/seo";

import { JsonLd } from "./JsonLd";

interface BreadcrumbJsonLdProps {
  items: BreadcrumbItem[];
}

export function BreadcrumbJsonLd({ items }: BreadcrumbItemProps) {
  const schema = buildBreadcrumbListSchema(items);
  return <JsonLd data={schema} />;
}

type BreadcrumbItemProps = BreadcrumbJsonLdProps;
