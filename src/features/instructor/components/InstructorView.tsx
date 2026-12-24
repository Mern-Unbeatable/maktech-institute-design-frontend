"use client";

import {
  InstructorApplicationSubmissionDto,
  InstructorPageDataDto,
  InstructorSubmissionResponseDto,
} from "../types";
import { InstructorApplicationForm } from "./InstructorApplicationForm";
import { InstructorHeroSection } from "./InstructorHeroSection";

export interface InstructorViewProps {
  data: InstructorPageDataDto;
  onSubmitApplication?: (
    values: InstructorApplicationSubmissionDto,
  ) => Promise<InstructorSubmissionResponseDto>;
  className?: string;
}

export function InstructorView({
  data,
  onSubmitApplication,
  className,
}: InstructorViewProps) {
  return (
    <div className={className}>
      {/* 1. Hero / Value Proposition Section with 4 Benefit Cards (2x2 Grid) & Visual */}
      <InstructorHeroSection data={data.hero} />

      {/* 2. Instructor Application Form Section */}
      <InstructorApplicationForm
        data={data.form}
        onSubmitAction={onSubmitApplication}
      />
    </div>
  );
}

