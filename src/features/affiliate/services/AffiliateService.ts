import { IAffiliateRepository } from "../repositories/IAffiliateRepository";
import {
  AffiliateInterestSubmissionDto,
  AffiliatePageDataDto,
  AffiliateSubmissionResponseDto,
} from "../types";

export class AffiliateService {
  constructor(private readonly repository: IAffiliateRepository) {}

  async getAffiliatePageData(locale?: string): Promise<AffiliatePageDataDto> {
    return this.repository.getAffiliatePageData(locale);
  }

  async submitInterest(
    data: AffiliateInterestSubmissionDto,
  ): Promise<AffiliateSubmissionResponseDto> {
    return this.repository.submitInterest(data);
  }
}

