"use client";

import { useLocale } from "next-intl";

import { StatsSection } from "@/components/common/StatsSection";
import type { StatItemDto } from "@/components/common/StatCard";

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

const ABOUT_STATS_EN: StatItemDto[] = [
  {
    id: "students",
    itemKey: "aboutStudents",
    fallbackValue: "1,750+",
    fallbackLabel: "Students Trained",
    fallbackDescription: "Learners who have trained with MAKTECH Institute.",
    fallbackHoverTitle: "Students trained",
    fallbackHoverPoints: ["Practical IT training", "Guidance from experienced instructors"],
  },
  {
    id: "mentors",
    itemKey: "aboutMentors",
    fallbackValue: "25+",
    fallbackLabel: "Industry Mentors",
    fallbackDescription: "Trainers and mentors supporting classroom learning.",
    fallbackHoverTitle: "Industry mentors",
    fallbackHoverPoints: ["Experienced trainers", "Classroom and project guidance"],
  },
  {
    id: "placement",
    itemKey: "aboutPlacement",
    fallbackValue: "85%",
    fallbackLabel: "Placement Support Rate",
    fallbackDescription: "Career support for learners preparing for the next step.",
    fallbackHoverTitle: "Placement support",
    fallbackHoverPoints: ["Career guidance", "Preparation for professional opportunities"],
  },
  {
    id: "programs",
    itemKey: "aboutPrograms",
    fallbackValue: "16",
    fallbackLabel: "Career-Ready Programs",
    fallbackDescription: "Professional programs across technology and career skills.",
    fallbackHoverTitle: "Career-ready programs",
    fallbackHoverPoints: ["16 available programs", "Online and offline learning"],
  },
];

const ABOUT_STATS_BN: StatItemDto[] = [
  {
    id: "students",
    itemKey: "aboutStudents",
    fallbackValue: "১,৭৫০+",
    fallbackLabel: "শিক্ষার্থী প্রশিক্ষিত",
    fallbackDescription: "ম্যাকটেক ইনস্টিটিউটে প্রশিক্ষণ নেওয়া শিক্ষার্থী।",
    fallbackHoverTitle: "প্রশিক্ষিত শিক্ষার্থী",
    fallbackHoverPoints: ["ব্যবহারিক আইটি প্রশিক্ষণ", "অভিজ্ঞ প্রশিক্ষকের নির্দেশনা"],
  },
  {
    id: "mentors",
    itemKey: "aboutMentors",
    fallbackValue: "২৫+",
    fallbackLabel: "ইন্ডাস্ট্রি মেন্টর",
    fallbackDescription: "ক্লাসরুমের শেখায় সহায়তাকারী প্রশিক্ষক ও মেন্টর।",
    fallbackHoverTitle: "ইন্ডাস্ট্রি মেন্টর",
    fallbackHoverPoints: ["অভিজ্ঞ প্রশিক্ষক", "ক্লাসরুম ও প্রজেক্ট নির্দেশনা"],
  },
  {
    id: "placement",
    itemKey: "aboutPlacement",
    fallbackValue: "৮৫%",
    fallbackLabel: "প্লেসমেন্ট সাপোর্ট রেট",
    fallbackDescription: "পরবর্তী ধাপের প্রস্তুতিতে ক্যারিয়ার সহায়তা।",
    fallbackHoverTitle: "প্লেসমেন্ট সাপোর্ট",
    fallbackHoverPoints: ["ক্যারিয়ার গাইডেন্স", "পেশাগত সুযোগের প্রস্তুতি"],
  },
  {
    id: "programs",
    itemKey: "aboutPrograms",
    fallbackValue: "১৬",
    fallbackLabel: "ক্যারিয়ার-রেডি প্রোগ্রাম",
    fallbackDescription: "প্রযুক্তি ও ক্যারিয়ার দক্ষতার পেশাদার প্রোগ্রাম।",
    fallbackHoverTitle: "ক্যারিয়ার-রেডি প্রোগ্রাম",
    fallbackHoverPoints: ["১৬টি উপলব্ধ প্রোগ্রাম", "অনলাইন ও অফলাইন শেখার সুযোগ"],
  },
];

/**
 * About Page View:
 * Matches the exact 6-section vertical layout from user design specification:
 * 1. Hero: "Empowering Minds Through Learning and Turning Skills into Opportunities" + 98% / 500+ Metric Card
 * 2. Mission Statement + 5-Photo Asymmetric Collage Grid
 * 3. StatsSection: Reused common solution cards (Live / Mentor / Career / Projects)
 * 4. Our Team: Campus faculty showcase with interactive thumbnail carousel
 * 5. Our Pedagogical Edge: 6 feature cards for authentic comprehension & hands-on execution
 * 6. Our Story: Coding mentorship split section + Founder vision quote
 */
export function AboutView({ data, className }: AboutViewProps) {
  const locale = useLocale();
  const isBn = locale === "bn";

  return (
    <div className={className}>
      {/* 1. Hero Section */}
      <AboutHeroSection data={data.hero} />

      {/* 2. Mission Statement & Collage Grid */}
      <AboutMissionCollageSection data={data.mission} />

      {/* 3. About statistics from the institute content */}
      <StatsSection
        heading={
          isBn
            ? "প্রযুক্তি পেশাজীবীদের পরবর্তী প্রজন্মকে গড়ে তোলা"
            : "Empowering the Next Generation of Tech Professionals"
        }
        description={
          isBn
            ? "আমরা পেশাদার আইটি প্রশিক্ষণ, ব্যবহারিক শেখার অভিজ্ঞতা এবং অভিজ্ঞ নির্দেশনা দিই, যাতে শিক্ষার্থীরা মূল্যবান দক্ষতা গড়তে, নতুন সুযোগ খুঁজতে এবং আত্মবিশ্বাসের সাথে এগোতে পারে।"
            : "We provide professional IT training, practical learning experiences, and expert guidance to help learners develop valuable skills, explore new opportunities, and move forward with confidence."
        }
        items={isBn ? ABOUT_STATS_BN : ABOUT_STATS_EN}
      />

      {/* 4. Our Team Interactive Showcase */}
      <AboutTeamSection data={data.team} />

      {/* 5. Pedagogical Edge Feature Grid */}
      <AboutPedagogySection data={data.pedagogy} />

      {/* 6. Our Story & Founder Quote */}
      <AboutStorySection data={data.story} />
    </div>
  );
}
