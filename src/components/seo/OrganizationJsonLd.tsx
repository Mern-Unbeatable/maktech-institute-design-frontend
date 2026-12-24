import { buildOrganizationSchema } from "@/lib/seo";

import { JsonLd } from "./JsonLd";

export function OrganizationJsonLd() {
  const schema = buildOrganizationSchema();
  return <JsonLd data={schema} />;
}
