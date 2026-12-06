import Image from "next/image";

import { cn } from "@/lib/utils/cn";

import type { TestimonialDto } from "../types/testimonials";

export interface TestimonialCardProps {
  testimonial: TestimonialDto;
  className?: string;
}

/**
 * Testimonial Card primitive matching exact Figma specification.
 *
 * FIGMA SPECIFICATION:
 * - Background: #2A2A2A (var(--Bg-Card, #2A2A2A))
 * - Corner Radius: 20px (rounded-[20px])
 * - Padding: 20px (p-5)
 * - Quote: #D8D8D8, 16px, 400, leading-6
 * - Avatar: 50x50 rounded circle
 * - Author: Name #D8D8D8 (400), Role #FFFFFF (500), Company #D8D8D8 (400)
 */
export function TestimonialCard({ testimonial, className }: TestimonialCardProps) {
  const { quote, name, role, company, message, avatar } = testimonial;

  return (
    <article
      className={cn(
        "flex h-full w-full flex-col justify-between gap-5 rounded-[20px] bg-[#2A2A2A] p-5 text-left transition-transform duration-300 hover:scale-[1.01]",
        className,
      )}
    >
      <div className="flex flex-col gap-3">
        {/* Quote */}
        <p className="text-base leading-6 font-normal text-[#D8D8D8]">{quote}</p>

        {message ? (
          <p className="font-plus-jakarta-sans text-sm font-medium tracking-wide text-brand-action">
            {message}
          </p>
        ) : null}
      </div>

      {/* Author Info */}
      <div className="flex items-center gap-5">
        <Image
          src={avatar}
          alt={name}
          width={50}
          height={50}
          className="size-[50px] shrink-0 rounded-full bg-neutral-700 object-cover"
        />
        <div className="flex flex-col items-start leading-6">
          <span className="text-base font-normal text-[#D8D8D8] capitalize">{name}</span>
          <div className="text-base">
            <span className="font-medium text-white capitalize">{role}</span>
            {company ? (
              <span className="font-normal text-[#D8D8D8]">, {company}</span>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}
