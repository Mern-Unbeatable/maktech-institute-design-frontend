import { ITermsRepository } from "../repositories/ITermsRepository";
import { TermsMetadataDto, TermsSectionDto } from "../types";

export class TermsService {
  constructor(private readonly repository: ITermsRepository) {}

  public async getTermsMetadata(locale: string = "en"): Promise<TermsMetadataDto> {
    return this.repository.getTermsMetadata(locale);
  }

  public async getTermsSections(locale: string = "en"): Promise<TermsSectionDto[]> {
    return this.repository.getTermsSections(locale);
  }
}

