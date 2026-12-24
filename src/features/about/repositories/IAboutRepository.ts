import { AboutPageDataDto } from "../types";

export interface IAboutRepository {
  getAboutPageData(locale?: string): Promise<AboutPageDataDto>;
}

