import { ISubProcessorsRepository } from "../repositories/ISubProcessorsRepository";
import {
  SubProcessorItemDto,
  SubProcessorSectionDto,
  SubProcessorsMetadataDto,
} from "../types";

export class SubProcessorsService {
  constructor(private readonly repository: ISubProcessorsRepository) {}

  public async getSubProcessorsMetadata(
    locale: string = "en",
  ): Promise<SubProcessorsMetadataDto> {
    return this.repository.getSubProcessorsMetadata(locale);
  }

  public async getSubProcessorsSections(
    locale: string = "en",
  ): Promise<SubProcessorSectionDto[]> {
    return this.repository.getSubProcessorsSections(locale);
  }

  public async getSubProcessorsTableItems(
    locale: string = "en",
  ): Promise<SubProcessorItemDto[]> {
    return this.repository.getSubProcessorsTableItems(locale);
  }
}
