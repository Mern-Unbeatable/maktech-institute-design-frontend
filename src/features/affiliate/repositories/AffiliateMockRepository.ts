import {
  mockAffiliateDataBn,
  mockAffiliateDataEn,
} from "../mocks/affiliateData";
import {
  AffiliateInterestSubmissionDto,
  AffiliatePageDataDto,
  AffiliateSubmissionResponseDto,
} from "../types";
import { IAffiliateRepository } from "./IAffiliateRepository";

export class AffiliateMockRepository implements IAffiliateRepository {
  async getAffiliatePageData(locale?: string): Promise<AffiliatePageDataDto> {
    if (locale === "bn") {
      return mockAffiliateDataBn;
    }
    return mockAffiliateDataEn;
  }

  async submitInterest(
    _data: AffiliateInterestSubmissionDto,
  ): Promise<AffiliateSubmissionResponseDto> {
    // Simulate network delay
    await new Promise((resolve) => setTimeout(resolve, 600));

    return {
      success: true,
      message:
        "Thank you for registering your interest! We have recorded your information and will be in touch when the affiliate program launches.",
    };
  }
}
