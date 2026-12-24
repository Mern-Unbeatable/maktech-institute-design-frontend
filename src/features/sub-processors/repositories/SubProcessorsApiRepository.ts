import { ApiClient } from "@/lib/http/ApiClient";

import {
  SubProcessorItemDto,
  SubProcessorSectionDto,
  SubProcessorsMetadataDto,
} from "../types";
import { ISubProcessorsRepository } from "./ISubProcessorsRepository";

export class SubProcessorsApiRepository implements ISubProcessorsRepository {
  constructor(private readonly client: ApiClient) {}

  public async getSubProcessorsMetadata(
    locale: string = "en",
  ): Promise<SubProcessorsMetadataDto> {
    return this.client.get<SubProcessorsMetadataDto>(
      `/api/sub-processors/metadata?locale=${locale}`,
    );
  }

  public async getSubProcessorsSections(
    locale: string = "en",
  ): Promise<SubProcessorSectionDto[]> {
    return this.client.get<SubProcessorSectionDto[]>(
      `/api/sub-processors/sections?locale=${locale}`,
    );
  }

  public async getSubProcessorsTableItems(
    locale: string = "en",
  ): Promise<SubProcessorItemDto[]> {
    return this.client.get<SubProcessorItemDto[]>(
      `/api/sub-processors/items?locale=${locale}`,
    );
  }
}
