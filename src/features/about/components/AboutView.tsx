"use client";

import { StatsSection } from "@/components/common/StatsSection";

import { AboutPageDataDto } from "../types";
import { AboutHeroSection } from "./AboutHeroSection";
import { AboutMissionCollageSection } from "./AboutMissionCollageSection";
import { AboutPedagogySection } from "./AboutPedagogySection";
import { AboutStorySection } from "./AboutStorySection";
import { AboutTeamSection } from "./AboutTeamSection";

export interface AboutViewProps {
  data: AboutPageDataDto;
  className?: string;
}

/**
 * About Page View:
 * Matches the exact 6-section vertical layout from user design specification:
 * 1. Hero: "Empowering Minds Through Learning and Turning Skills into Opportunities" + 98% / 500+ Metric Card
 * 2. Mission Statement + 5-Photo Asymmetric Collage Grid
 * 3. StatsSection: Reused common impact stats (38,000+ Students, 120+ Mentors, 92% Placement, 18 Programs)
 * 4. Our Team: Campus faculty showcase with interactive thumbnail carousel
 * 5. Our Pedagogical Edge: 6 feature cards for authentic comprehension & hands-on execution
 * 6. Our Story: Coding mentorship split section + Founder vision quote
 */
export function AboutView({ data, className }: AboutViewProps) {
  return (
    <div className={className}>
      {/* 1. Hero Section */}
      <AboutHeroSection data={data.hero} />

      {/* 2. Mission Statement & Collage Grid */}
      <AboutMissionCollageSection data={data.mission} />

      {/* 3. Reused Common Stats Section */}
      <StatsSection />

      {/* 4. Our Team Interactive Showcase */}
      <AboutTeamSection data={data.team} />

      {/* 5. Pedagogical Edge Feature Grid */}
      <AboutPedagogySection data={data.pedagogy} />

      {/* 6. Our Story & Founder Quote */}
      <AboutStorySection data={data.story} />
    </div>
  );
}

