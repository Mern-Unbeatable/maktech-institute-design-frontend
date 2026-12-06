import { IAboutRepository } from "../repositories/IAboutRepository";
import { AboutPageDataDto } from "../types";

export class AboutService {
  constructor(private readonly repository: IAboutRepository) {}

  async getAboutPageData(locale?: string): Promise<AboutPageDataDto> {
    return this.repository.getAboutPageData(locale);
  }
}

