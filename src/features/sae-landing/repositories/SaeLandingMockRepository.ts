import {
  mockSaeLandingDataBn,
  mockSaeLandingDataEn,
} from "../mocks/saeLandingData";
import type {
  SaeLandingPageDataDto,
  SaeRegistrationResponseDto,
  SaeRegistrationSubmissionDto,
} from "../types";
import type { ISaeLandingRepository } from "./ISaeLandingRepository";

export class SaeLandingMockRepository implements ISaeLandingRepository {
  async getLandingPageData(locale?: string): Promise<SaeLandingPageDataDto> {
    return locale === "bn" ? mockSaeLandingDataBn : mockSaeLandingDataEn;
  }

  async submitRegistration(
    _data: SaeRegistrationSubmissionDto,
  ): Promise<SaeRegistrationResponseDto> {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return { success: true, message: "Registration received." };
  }
}
