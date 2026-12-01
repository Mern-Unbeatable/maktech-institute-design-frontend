"use client";

import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/common/Container";
import { Section } from "@/components/common/Section";
import { cn } from "@/lib/utils/cn";

import { AboutHeroDataDto } from "../types";

export interface AboutHeroSectionProps {
  data: AboutHeroDataDto;
  className?: string;
}

/**
 * About Hero Section:
 * Exact match to Figma / Design screenshot:
 * - Top Left: 3-line heading with "Learning" and "Turning" in italic orange font.
 * - Top Right to Image Overlap: Solid dark card (#121212) straddling the whitespace above the photo
 *   and overlapping down into the top-right corner of the image.
 * - Image: Full-width rounded photo of tech team collaborating around a laptop.
 * - Card contents:
 *   - 98% success ratio
 *   - Fine horizontal rule divider
 *   - 500+ Student Learned
 *   - Two-line description: "We combine insight \n innovation to create experiences that convert and connect."
 *   - Full-width rounded-full orange capsule button: "Our Story" + right arrow.
 */
export function AboutHeroSection({ data, className }: AboutHeroSectionProps) {
  return (
    <Section
      className={cn(
        "bg-[#FAF8F5] pt-10 sm:pt-14 lg:pt-16 pb-8 sm:pb-12 overflow-visible",
        className,
      )}
    >
      <Container className="overflow-visible">
        {/* Top Header Row with Heading Left & Reserved Card Space Right on Desktop */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-6 sm:mb-8 lg:mb-10">
          <div className="max-w-[620px]">
            <h1 className="font-manrope text-3xl sm:text-4xl md:text-[44px] lg:text-[46px] xl:text-[48px] font-bold text-[#1B1C1A] tracking-tight leading-[1.2]">
              {data.titlePart1}{" "}
              <span className="italic font-serif text-[#FD640F] font-normal">
                {data.highlight1}
              </span>{" "}
              {data.titlePart2}{" "}
              <span className="italic font-serif text-[#FD640F] font-normal">
                {data.highlight2}
              </span>{" "}
              {data.titlePart3}
            </h1>
          </div>

          {/* Reserved visual spacing on desktop so heading never collides with overlapping card */}
          <div
            className="hidden lg:block w-[280px] shrink-0"
            aria-hidden="true"
          />
        </div>

        {/* Hero Visual Area with Floating Card Overlap */}
        <div className="relative overflow-visible">
          {/* Main Hero Photo Container with Rounded Corners */}
          <div className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/8.6] w-full overflow-hidden rounded-[20px] sm:rounded-[28px] lg:rounded-[32px] shadow-sm border border-neutral-200/60 bg-neutral-100">
            <Image
              src={data.imageSrc}
              alt={data.imageAlt}
              fill
              priority
              sizes="100vw"
              className="object-cover"
            />
          </div>

          {/* Solid Dark Metric Card - Straddling the whitespace above & overlapping image */}
          <div className="absolute right-4 sm:right-8 lg:right-14 -top-16 sm:-top-24 lg:-top-32 w-[215px] sm:w-[250px] lg:w-[270px] rounded-[20px] sm:rounded-[24px] bg-[#121212] text-white p-5 sm:p-6 shadow-2xl z-20 font-plus-jakarta-sans border border-neutral-800">
            {/* Metric 1 */}
            <div>
              <span className="font-manrope text-2xl sm:text-3xl font-extrabold text-white block leading-none">
                {data.metric1Value}
              </span>
              <span className="text-[11px] sm:text-xs text-neutral-400 mt-1 block font-medium">
                {data.metric1Label}
              </span>
            </div>

            {/* Divider */}
            <div className="my-3 border-t border-neutral-700/80" />

            {/* Metric 2 */}
            <div>
              <span className="font-manrope text-2xl sm:text-3xl font-extrabold text-white block leading-none">
                {data.metric2Value}
              </span>
              <span className="text-[11px] sm:text-xs text-neutral-400 mt-1 block font-medium">
                {data.metric2Label}
              </span>
            </div>

            {/* Description */}
            <p className="text-[11px] sm:text-xs text-neutral-300 mt-3 leading-relaxed font-normal">
              <span className="block font-medium text-white">
                We combine insight
              </span>
              innovation to create experiences that convert and connect.
            </p>

            {/* Capsule Pill Button */}
            <Link
              href={data.ctaHref}
              className="mt-4 flex w-full items-center justify-between rounded-full bg-[#FD640F] hover:bg-[#e05609] px-5 py-2.5 text-xs font-bold text-white transition-all shadow-md cursor-pointer"
            >
              <span>{data.ctaText}</span>
              <ArrowRight className="size-3.5" />
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}
