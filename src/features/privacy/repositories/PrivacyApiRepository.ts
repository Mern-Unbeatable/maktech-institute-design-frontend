import { ApiClient } from "@/lib/http/ApiClient";

import { PrivacyMetadataDto, PrivacySectionDto } from "../types";
import { IPrivacyRepository } from "./IPrivacyRepository";

export class PrivacyApiRepository implements IPrivacyRepository {
  constructor(private readonly client: ApiClient) {}

  public async getPrivacyMetadata(locale: string = "en"): Promise<PrivacyMetadataDto> {
    return this.client.get<PrivacyMetadataDto>(`/api/privacy/metadata?locale=${locale}`);
  }

  public async getPrivacySections(locale: string = "en"): Promise<PrivacySectionDto[]> {
    return this.client.get<PrivacySectionDto[]>(`/api/privacy/sections?locale=${locale}`);
  }
}

