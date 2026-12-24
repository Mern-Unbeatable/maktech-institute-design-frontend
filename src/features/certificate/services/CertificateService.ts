import { ICertificateRepository } from "../repositories/ICertificateRepository";
import {
  CertificatePageDataDto,
  CertificateVerificationResultDto,
} from "../types";

export class CertificateService {
  constructor(private readonly repository: ICertificateRepository) {}

  async getPageData(locale?: string): Promise<CertificatePageDataDto> {
    return this.repository.getPageData(locale);
  }

  async verifyCertificate(
    certificateId: string,
    locale?: string,
  ): Promise<CertificateVerificationResultDto> {
    return this.repository.verifyCertificate(certificateId, locale);
  }
}

