import { IPrivacyRepository } from "../repositories/IPrivacyRepository";
import { PrivacyMetadataDto, PrivacySectionDto } from "../types";

export class PrivacyService {
  constructor(private readonly repository: IPrivacyRepository) {}

  public async getPrivacyMetadata(locale: string = "en"): Promise<PrivacyMetadataDto> {
    return this.repository.getPrivacyMetadata(locale);
  }

  public async getPrivacySections(locale: string = "en"): Promise<PrivacySectionDto[]> {
    return this.repository.getPrivacySections(locale);
  }
}

