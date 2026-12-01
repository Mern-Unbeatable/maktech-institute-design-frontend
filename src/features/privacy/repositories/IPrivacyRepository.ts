import { PrivacyMetadataDto, PrivacySectionDto } from "../types";

export interface IPrivacyRepository {
  getPrivacyMetadata(locale?: string): Promise<PrivacyMetadataDto>;
  getPrivacySections(locale?: string): Promise<PrivacySectionDto[]>;
}

