import type { ComponentProps } from "react";

import { Link as IntlLink } from "@/i18n/navigation";

export type LinkProps = ComponentProps<typeof IntlLink>;

/**
 * Functional locale-aware Link wrapper.
 * Preserves active locale prefixing and client navigation mechanics.
 */
export function Link(props: LinkProps) {
  return <IntlLink {...props} />;
}
