import { useTranslations } from "next-intl";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { MOCK_TESTIMONIALS } from "../mocks/testimonialsData";
import type { TestimonialDto } from "../types/testimonials";
import { TestimonialCard } from "./TestimonialCard";

export interface TestimonialsSectionProps {
  id?: string;
  testimonials?: TestimonialDto[];
  className?: string;
}

/**
 * Testimonials Section matching exact Figma specification.
 *
 * FIGMA SPECIFICATION:
 * - Surface: #0F0E13 with 80px vertical padding (py-20)
 * - Glow Orbs: Top-left and bottom-right rgba(249, 115, 22, 0.40) with 151.75px blur
 * - Eyebrow: #D8D8D8, 20px, font-normal, Plus Jakarta Sans, tracking-[2.4px]
 * - Title: white, 40px, font-semibold (600), Manrope, leading-[48px], capitalize
 * - Grid: 3-column vertical continuous infinite marquee (height: 682px)
 * - Fade Masks: Top and bottom gradient overlays to #0F0E13
 */
export function TestimonialsSection({
  id = "testimonials-section",
  testimonials = MOCK_TESTIMONIALS,
  className,
}: TestimonialsSectionProps) {
  const t = useTranslations("testimonials");

  // Partition testimonials into 3 balanced columns for vertical marquee
  const col1 = [testimonials[0], testimonials[1], testimonials[2]].filter(
    (item): item is TestimonialDto => Boolean(item),
  );
  const col2 = [testimonials[3], testimonials[4], testimonials[5]].filter(
    (item): item is TestimonialDto => Boolean(item),
  );
  const col3 = [testimonials[6], testimonials[7], testimonials[0]].filter(
    (item): item is TestimonialDto => Boolean(item),
  );

  return (
    <Section
      id={id}
      as="section"
      className={cn("relative overflow-hidden bg-[#0F0E13] py-20", className)}
    >
      {/* 1. Ambient Background Glow Orbs */}
      {/* Top-Left Orange Radial Glow */}
      <div
        className="pointer-events-none absolute -top-36 -left-48 size-96 rounded-full bg-[#f97316]/40 blur-[150px]"
        aria-hidden="true"
      />
      {/* Bottom-Right Orange Radial Glow */}
      <div
        className="pointer-events-none absolute -right-48 -bottom-36 size-96 rounded-full bg-[#f97316]/40 blur-[150px]"
        aria-hidden="true"
      />

      <Container className="relative z-10">
        {/* 2. Header: Centered 2-Tier Eyebrow and Title */}
        <div className="mx-auto flex max-w-4xl flex-col items-center gap-5 text-center">
          <span className="font-plus-jakarta-sans text-lg font-normal tracking-[2.4px] text-[#D8D8D8] uppercase sm:text-xl">
            {t("eyebrow")}
          </span>
          <h2 className="font-manrope text-3xl leading-tight font-semibold tracking-tight text-white capitalize sm:text-4xl lg:text-[40px] lg:leading-[48px]">
            {t("title")}
          </h2>
        </div>

        {/* 3. 3-Column Vertical Marquee Stage (682px fixed height from Figma) */}
        <div className="relative mt-14 h-[620px] overflow-hidden lg:h-[682px]">
          {/* Top Gradient Fade Overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 z-20 h-28 bg-gradient-to-b from-[#0F0E13] via-[#0F0E13]/80 to-transparent sm:h-36 lg:h-44"
            aria-hidden="true"
          />

          {/* Bottom Gradient Fade Overlay */}
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-28 bg-gradient-to-t from-[#0F0E13] via-[#0F0E13]/80 to-transparent sm:h-36 lg:h-44"
            aria-hidden="true"
          />

          {/* 3-Column Responsive Grid */}
          <div className="grid h-full grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {/* Column 1: Smooth Vertical Marquee */}
            <div className="flex flex-col gap-5 overflow-hidden">
              <div className="animate-marquee-vertical flex flex-col gap-5 hover:[animation-play-state:paused]">
                {[...col1, ...col1].map((testimonial, idx) => (
                  <TestimonialCard
                    key={`col1-${testimonial.id}-${idx}`}
                    testimonial={testimonial}
                  />
                ))}
              </div>
            </div>

            {/* Column 2: Reverse Direction Vertical Marquee */}
            <div className="hidden flex-col gap-5 overflow-hidden md:flex">
              <div className="animate-marquee-vertical-reverse flex flex-col gap-5 hover:[animation-play-state:paused]">
                {[...col2, ...col2].map((testimonial, idx) => (
                  <TestimonialCard
                    key={`col2-${testimonial.id}-${idx}`}
                    testimonial={testimonial}
                  />
                ))}
              </div>
            </div>

            {/* Column 3: Smooth Vertical Marquee */}
            <div className="hidden flex-col gap-5 overflow-hidden lg:flex">
              <div
                className="animate-marquee-vertical flex flex-col gap-5 hover:[animation-play-state:paused]"
                style={{ animationDuration: "40s" }}
              >
                {[...col3, ...col3].map((testimonial, idx) => (
                  <TestimonialCard
                    key={`col3-${testimonial.id}-${idx}`}
                    testimonial={testimonial}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </Section>
  );
}
