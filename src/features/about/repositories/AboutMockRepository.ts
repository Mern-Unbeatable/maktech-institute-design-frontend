import { mockAboutDataBn, mockAboutDataEn } from "../mocks/aboutData";
import { AboutPageDataDto } from "../types";
import { IAboutRepository } from "./IAboutRepository";

export class AboutMockRepository implements IAboutRepository {
  async getAboutPageData(locale?: string): Promise<AboutPageDataDto> {
    return locale === "bn" ? mockAboutDataBn : mockAboutDataEn;
  }
}

