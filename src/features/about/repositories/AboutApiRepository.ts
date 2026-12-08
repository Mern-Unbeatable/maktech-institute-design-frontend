import { ApiClient } from "@/lib/http/ApiClient";

import { AboutPageDataDto } from "../types";
import { IAboutRepository } from "./IAboutRepository";

export class AboutApiRepository implements IAboutRepository {
  constructor(private readonly client: ApiClient) {}

  async getAboutPageData(locale?: string): Promise<AboutPageDataDto> {
    return this.client.get<AboutPageDataDto>(
      `/api/about?locale=${locale || "en"}`,
    );
  }
}

