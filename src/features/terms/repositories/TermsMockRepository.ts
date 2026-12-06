import {
  mockTermsMetadataBn,
  mockTermsMetadataEn,
  mockTermsSectionsBn,
  mockTermsSectionsEn,
} from "../mocks/termsData";
import { TermsMetadataDto, TermsSectionDto } from "../types";
import { ITermsRepository } from "./ITermsRepository";

export class TermsMockRepository implements ITermsRepository {
  public async getTermsMetadata(locale: string = "en"): Promise<TermsMetadataDto> {
    return locale === "bn" ? mockTermsMetadataBn : mockTermsMetadataEn;
  }

  public async getTermsSections(locale: string = "en"): Promise<TermsSectionDto[]> {
    return locale === "bn" ? mockTermsSectionsBn : mockTermsSectionsEn;
  }
}

