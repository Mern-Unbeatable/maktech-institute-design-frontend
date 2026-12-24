import { TermsMetadataDto, TermsSectionDto } from "../types";

export interface ITermsRepository {
  getTermsMetadata(locale?: string): Promise<TermsMetadataDto>;
  getTermsSections(locale?: string): Promise<TermsSectionDto[]>;
}

