import { ApiClient } from "@/lib/http/ApiClient";

import {
  CertificatePageDataDto,
  CertificateVerificationResultDto,
} from "../types";
import { ICertificateRepository } from "./ICertificateRepository";

export class CertificateApiRepository implements ICertificateRepository {
  constructor(private readonly client: ApiClient) {}

  async getPageData(locale?: string): Promise<CertificatePageDataDto> {
    return this.client.get<CertificatePageDataDto>(
      `/api/certificate?locale=${locale || "en"}`,
    );
  }

  async verifyCertificate(
    certificateId: string,
    locale?: string,
  ): Promise<CertificateVerificationResultDto> {
    const encodedId = encodeURIComponent(certificateId.trim());
    return this.client.get<CertificateVerificationResultDto>(
      `/api/certificate/verify/${encodedId}?locale=${locale || "en"}`,
    );
  }
}

