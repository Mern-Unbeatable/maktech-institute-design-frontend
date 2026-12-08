import { ApiClient } from "@/lib/http/ApiClient";

import {
  AffiliateInterestSubmissionDto,
  AffiliatePageDataDto,
  AffiliateSubmissionResponseDto,
} from "../types";
import { IAffiliateRepository } from "./IAffiliateRepository";

export class AffiliateApiRepository implements IAffiliateRepository {
  constructor(private readonly client: ApiClient) {}

  async getAffiliatePageData(locale?: string): Promise<AffiliatePageDataDto> {
    return this.client.get<AffiliatePageDataDto>(
      `/api/affiliate?locale=${locale || "en"}`,
    );
  }

  async submitInterest(
    data: AffiliateInterestSubmissionDto,
  ): Promise<AffiliateSubmissionResponseDto> {
    return this.client.post<AffiliateSubmissionResponseDto>(
      "/api/affiliate/interest",
      data,
    );
  }
}
