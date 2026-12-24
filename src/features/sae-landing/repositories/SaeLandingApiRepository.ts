import { ApiClient } from "@/lib/http/ApiClient";

import type {
  SaeLandingPageDataDto,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";
import type { ISaeLandingRepository } from "./ISaeLandingRepository";

export class SaeLandingApiRepository implements ISaeLandingRepository {
  constructor(private readonly client: ApiClient) {}

  async getLandingPageData(locale?: string): Promise<SaeLandingPageDataDto> {
    return this.client.get<SaeLandingPageDataDto>(
      `/api/sae-landing?locale=${locale || "en"}`,
    );
  }

  async submitRegistration(
    data: SaeRegistrationSubmissionDto,
  ): Promise<SaeRegistrationResponseDto> {
    return this.client.post<SaeRegistrationResponseDto>(
      "/api/sae-landing/registrations",
      data,
    );
  }
}
