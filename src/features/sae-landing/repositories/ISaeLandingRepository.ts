import type {
  SaeLandingPageDataDto,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";

export interface ISaeLandingRepository {
  getLandingPageData(locale?: string): Promise<SaeLandingPageDataDto>;
  submitRegistration(
    data: SaeRegistrationSubmissionDto,
  ): Promise<SaeRegistrationResponseDto>;
}
