import {
  AffiliateInterestSubmissionDto,
  AffiliatePageDataDto,
  AffiliateSubmissionResponseDto,
} from "../types";

export interface IAffiliateRepository {
  getAffiliatePageData(locale?: string): Promise<AffiliatePageDataDto>;
  submitInterest(
    data: AffiliateInterestSubmissionDto,
  ): Promise<AffiliateSubmissionResponseDto>;
}

