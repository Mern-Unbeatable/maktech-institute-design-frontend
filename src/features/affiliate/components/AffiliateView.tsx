"use client";

import {
  AffiliateInterestSubmissionDto,
  AffiliatePageDataDto,
  AffiliateSubmissionResponseDto,
} from "../types";
import { AffiliateHeroSection } from "./AffiliateHeroSection";
import { AffiliateInterestForm } from "./AffiliateInterestForm";

export interface AffiliateViewProps {
  data: AffiliatePageDataDto;
  onSubmitInterest?: (
    values: AffiliateInterestSubmissionDto,
  ) => Promise<AffiliateSubmissionResponseDto>;
  className?: string;
}

export function AffiliateView({
  data,
  onSubmitInterest,
  className,
}: AffiliateViewProps) {
  return (
    <div className={className}>
      {/* 1. Hero / Value Proposition with 3 Process Cards & Visual */}
      <AffiliateHeroSection data={data.hero} />

      {/* 2. Expression of Interest Form Card Section */}
      <AffiliateInterestForm
        data={data.form}
        onSubmitAction={onSubmitInterest}
      />
    </div>
  );
}

