import {
  mockPrivacyMetadataBn,
  mockPrivacyMetadataEn,
  mockPrivacySectionsBn,
  mockPrivacySectionsEn,
} from "../mocks/privacyData";
import { PrivacyMetadataDto, PrivacySectionDto } from "../types";
import { IPrivacyRepository } from "./IPrivacyRepository";

export class PrivacyMockRepository implements IPrivacyRepository {
  public async getPrivacyMetadata(locale: string = "en"): Promise<PrivacyMetadataDto> {
    return locale === "bn" ? mockPrivacyMetadataBn : mockPrivacyMetadataEn;
  }

  public async getPrivacySections(locale: string = "en"): Promise<PrivacySectionDto[]> {
    return locale === "bn" ? mockPrivacySectionsBn : mockPrivacySectionsEn;
  }
}

