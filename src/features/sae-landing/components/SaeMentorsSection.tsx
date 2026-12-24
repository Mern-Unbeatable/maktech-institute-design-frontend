import { Star } from "lucide-react";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { Badge } from "@/components/ui/Badge";

import type { SaeMentorsDto } from "../types";
import { SaeSectionHeading } from "./SaeSectionHeading";

export interface SaeMentorsSectionProps {
  data: SaeMentorsDto;
}

/**
 * Mentors + student feedback.
 * LAYOUT: Page-tone section → centered heading → 3-col mentor cards (code tile + name/role row, description)
 * → 2-col feedback cards (5 stars + badge row, italic quote, author line).
 */
export function SaeMentorsSection({ data }: SaeMentorsSectionProps) {
  return (
    <Section id="mentors" className="bg-brand-hero-end">
      <Container className="font-plus-jakarta-sans">
        <SaeSectionHeading
          align="center"
          eyebrow={data.eyebrow}
          title={data.title}
          description={data.subtitle}
        />

        <div className="mb-12 grid gap-6 md:grid-cols-3">
          {data.mentors.map((mentor) => (
            <article
              key={mentor.code}
              className="border-brand-border-subtle shadow-soft-card rounded-2xl border bg-white p-6"
            >
              <div className="mb-4 flex items-center gap-4">
                <div className="bg-brand-footer text-brand-action font-manrope flex size-14 shrink-0 items-center justify-center rounded-2xl text-lg font-bold">
                  {mentor.code}
                </div>
                <div>
                  <h3 className="font-manrope text-brand-hero-dark text-lg leading-snug font-bold">
                    {mentor.title}
                  </h3>
                  <p className="text-brand-action text-xs font-semibold sm:text-sm">
                    {mentor.role}
                  </p>
                </div>
              </div>
              <p className="text-brand-muted-text text-sm leading-relaxed">
                {mentor.description}
              </p>
            </article>
          ))}
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {data.testimonials.map((testimonial) => (
            <figure
              key={testimonial.author}
              className="border-brand-border-subtle rounded-2xl border bg-white p-6"
            >
              <div className="mb-3 flex items-center justify-between gap-3">
                <div className="flex gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, index) => (
                    <Star
                      key={index}
                      className="text-brand-action fill-brand-action size-4"
                    />
                  ))}
                </div>
                <Badge
                  variant="default"
                  className="bg-brand-table-footer text-brand-hero-text px-2.5 py-0.5 font-medium"
                >
                  {testimonial.badge}
                </Badge>
              </div>
              <blockquote className="text-brand-hero-text mb-4 text-sm leading-relaxed italic sm:text-base">
                &ldquo;{testimonial.quote}&rdquo;
              </blockquote>
              <figcaption className="text-brand-hero-dark text-xs font-bold sm:text-sm">
                — {testimonial.author},{" "}
                <span className="text-brand-muted-text font-normal">
                  {testimonial.authorRole}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </Section>
  );
}
