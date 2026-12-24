import { BrandLogo } from "@/components/common/BrandLogo";
import { Container } from "@/components/common/Container";
import { Button } from "@/components/ui/Button";

import type { SaeHeaderDto } from "../types";

export interface SaeLandingHeaderProps {
  data: SaeHeaderDto;
  onOpenDemo: () => void;
  onOpenAdmission: () => void;
}

/**
 * Landing page header (no site navigation).
 * LAYOUT: Dark bar → Container row: [logo + brand + tagline] [anchor nav, lg+] [demo outline button, sm+] [admission primary button].
 */
export function SaeLandingHeader({
  data,
  onOpenDemo,
  onOpenAdmission,
}: SaeLandingHeaderProps) {
  return (
    <header className="bg-brand-footer border-b border-white/10 text-white">
      <Container className="flex items-center justify-between gap-3 py-4">
        <div className="flex items-center gap-3">
          <BrandLogo width={44} height={46} className="size-11" />
          <div className="leading-tight">
            <div className="font-manrope text-base font-extrabold tracking-tight sm:text-lg">
              {data.brandPrefix}
              <span className="text-brand-action">{data.brandHighlight}</span>
            </div>
            <div className="font-plus-jakarta-sans text-[11px] text-white/70 sm:text-xs">
              {data.tagline}
            </div>
          </div>
        </div>

        <nav
          className="font-plus-jakarta-sans hidden items-center gap-6 text-sm font-medium text-white/80 lg:flex"
          aria-label={data.brandPrefix + data.brandHighlight}
        >
          {data.navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="hover:text-brand-action transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2 sm:gap-3">
          <Button
            type="button"
            variant="darkOutline"
            onClick={onOpenDemo}
            className="hidden rounded-xl bg-transparent px-4 py-2 text-sm hover:bg-transparent sm:inline-flex"
          >
            {data.demoLabel}
          </Button>
          <Button
            type="button"
            onClick={onOpenAdmission}
            className="rounded-xl px-4 py-2 text-sm font-bold"
          >
            {data.admissionLabel}
          </Button>
        </div>
      </Container>
    </header>
  );
}
