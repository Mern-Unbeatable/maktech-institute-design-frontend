import {
  SubProcessorItemDto,
  SubProcessorSectionDto,
  SubProcessorsMetadataDto,
} from "../types";

export interface ISubProcessorsRepository {
  getSubProcessorsMetadata(locale?: string): Promise<SubProcessorsMetadataDto>;
  getSubProcessorsSections(locale?: string): Promise<SubProcessorSectionDto[]>;
  getSubProcessorsTableItems(locale?: string): Promise<SubProcessorItemDto[]>;
}
