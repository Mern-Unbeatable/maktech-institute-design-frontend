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

export function AboutHeroSection({ data, className }: AboutHeroSectionProps) {
  return (
    <Section
      className={cn("bg-[#FAF8F5] pt-10 sm:pt-14 pb-8 sm:pb-12", className)}
    >
      <Container>
        {/* Main Heading with Italicized Orange Accents */}
        <div className="max-w-4xl mb-8 sm:mb-12">
          <h1 className="font-manrope text-3xl sm:text-4xl md:text-5xl lg:text-[54px] font-extrabold text-[#121212] tracking-tight leading-[1.18]">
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

        {/* Large Hero Collaborative Image with Floating Metric Card */}
        <div className="relative aspect-[16/10] sm:aspect-[16/8.5] w-full overflow-hidden rounded-[20px] sm:rounded-[28px] shadow-lg border border-neutral-200/80 bg-neutral-100">
          <Image
            src={data.imageSrc}
            alt={data.imageAlt}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />

          {/* Floating Dark Glassmorphic Metric Card in Top-Right */}
          <div className="absolute top-4 right-4 sm:top-6 sm:right-6 w-[200px] sm:w-[240px] rounded-[16px] sm:rounded-[20px] bg-[#121212]/90 backdrop-blur-md text-white p-4 sm:p-5 shadow-2xl border border-white/10 z-10 font-plus-jakarta-sans">
            <div>
              <span className="font-manrope text-2xl sm:text-3xl font-extrabold text-white block leading-none">
                {data.metric1Value}
              </span>
              <span className="text-[11px] sm:text-xs text-neutral-400 font-medium">
                {data.metric1Label}
              </span>
            </div>

            <div className="my-3 border-t border-white/15" />

            <div>
              <span className="font-manrope text-2xl sm:text-3xl font-extrabold text-white block leading-none">
                {data.metric2Value}
              </span>
              <span className="text-[11px] sm:text-xs text-neutral-400 font-medium">
                {data.metric2Label}
              </span>
            </div>

            <p className="text-[11px] sm:text-xs text-neutral-300 mt-2.5 leading-relaxed font-normal">
              {data.metricDescription}
            </p>

            <Link
              href={data.ctaHref}
              className="mt-4 inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#FD640F] hover:bg-[#e05609] text-white px-4 py-2.5 text-xs font-bold transition-all shadow-[0_4px_16px_rgba(253,100,15,0.3)] cursor-pointer"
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
