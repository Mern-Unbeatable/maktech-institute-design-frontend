import { Container } from "@/components/common/Container";

import type { SaeFooterDto } from "../types";

export interface SaeLandingFooterProps {
  data: SaeFooterDto;
}

/**
 * Landing footer.
 * LAYOUT: Darkest bar → Container row (stacks centered on mobile): [“M” tile + copyright] · [admission/circular reference line].
 */
export function SaeLandingFooter({ data }: SaeLandingFooterProps) {
  return (
    <footer className="bg-brand-hero-dark font-plus-jakarta-sans border-t border-white/10 py-8 text-xs text-white/70 sm:text-sm">
      <Container className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <div className="flex items-center gap-2.5">
          <span
            aria-hidden="true"
            className="bg-brand-action text-brand-hero-dark font-manrope flex size-6 items-center justify-center rounded-md text-xs font-extrabold"
          >
            M
          </span>
          <p>
            ©{" "}
            <span className="font-semibold text-white">
              {data.copyrightBrand}
            </span>
            {data.copyrightSuffix}
          </p>
        </div>
        <p className="text-white/60">{data.reference}</p>
      </Container>
    </footer>
  );
}
