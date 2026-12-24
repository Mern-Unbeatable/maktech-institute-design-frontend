import { cn } from "@/lib/utils/cn";

import type { SaeRichTextDto } from "../types";

export interface SaeRichTextProps {
  segments: SaeRichTextDto;
  /** Extra classes for `strong` fragments (e.g. `text-white` on dark surfaces) */
  strongClassName?: string;
  /** Extra classes for `accent` fragments */
  accentClassName?: string;
}

/**
 * Renders copy fragments with bold / accent / link emphasis.
 * LAYOUT: Inline fragments only — inherits size, color and line-height from the parent.
 */
export function SaeRichText({
  segments,
  strongClassName,
  accentClassName,
}: SaeRichTextProps) {
  return (
    <>
      {segments.map((segment, index) => {
        if (segment.tone === "strong") {
          return (
            <strong key={index} className={cn("font-bold", strongClassName)}>
              {segment.text}
            </strong>
          );
        }
        if (segment.tone === "accent") {
          return (
            <strong
              key={index}
              className={cn("text-brand-action font-bold", accentClassName)}
            >
              {segment.text}
            </strong>
          );
        }
        if (segment.tone === "link") {
          return (
            <a
              key={index}
              href={segment.href}
              className="text-brand-action font-semibold underline"
            >
              {segment.text}
            </a>
          );
        }
        return <span key={index}>{segment.text}</span>;
      })}
    </>
  );
}
