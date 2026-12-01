import { ApiClient } from "@/lib/http/ApiClient";

import { TermsMetadataDto, TermsSectionDto } from "../types";
import { ITermsRepository } from "./ITermsRepository";

export class TermsApiRepository implements ITermsRepository {
  constructor(private readonly client: ApiClient) {}

  public async getTermsMetadata(locale: string = "en"): Promise<TermsMetadataDto> {
    return this.client.get<TermsMetadataDto>(`/api/terms/metadata?locale=${locale}`);
  }

  public async getTermsSections(locale: string = "en"): Promise<TermsSectionDto[]> {
    return this.client.get<TermsSectionDto[]>(`/api/terms/sections?locale=${locale}`);
  }
}

