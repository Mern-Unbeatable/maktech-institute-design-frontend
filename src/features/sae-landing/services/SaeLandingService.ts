import type { ISaeLandingRepository } from "../repositories/ISaeLandingRepository";
import type {
  SaeLandingPageDataDto,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";

export class SaeLandingService {
  constructor(private readonly repository: ISaeLandingRepository) {}

  async getLandingPageData(locale?: string): Promise<SaeLandingPageDataDto> {
    return this.repository.getLandingPageData(locale);
  }

  async submitRegistration(
    data: SaeRegistrationSubmissionDto,
  ): Promise<SaeRegistrationResponseDto> {
    return this.repository.submitRegistration(data);
  }
}
