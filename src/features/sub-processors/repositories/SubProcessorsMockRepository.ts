import {
  mockSubProcessorsMetadataBn,
  mockSubProcessorsMetadataEn,
  mockSubProcessorsSectionsBn,
  mockSubProcessorsSectionsEn,
  mockSubProcessorsTableItemsBn,
  mockSubProcessorsTableItemsEn,
} from "../mocks/subProcessorsData";
import {
  SubProcessorItemDto,
  SubProcessorSectionDto,
  SubProcessorsMetadataDto,
} from "../types";
import { ISubProcessorsRepository } from "./ISubProcessorsRepository";

export class SubProcessorsMockRepository implements ISubProcessorsRepository {
  public async getSubProcessorsMetadata(
    locale: string = "en",
  ): Promise<SubProcessorsMetadataDto> {
    return locale === "bn"
      ? mockSubProcessorsMetadataBn
      : mockSubProcessorsMetadataEn;
  }

  public async getSubProcessorsSections(
    locale: string = "en",
  ): Promise<SubProcessorSectionDto[]> {
    return locale === "bn"
      ? mockSubProcessorsSectionsBn
      : mockSubProcessorsSectionsEn;
  }

  public async getSubProcessorsTableItems(
    locale: string = "en",
  ): Promise<SubProcessorItemDto[]> {
    return locale === "bn"
      ? mockSubProcessorsTableItemsBn
      : mockSubProcessorsTableItemsEn;
  }
}
