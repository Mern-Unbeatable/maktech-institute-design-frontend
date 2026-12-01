import {
  CertificatePageDataDto,
  CertificateVerificationResultDto,
} from "../types";

export interface ICertificateRepository {
  getPageData(locale?: string): Promise<CertificatePageDataDto>;
  verifyCertificate(
    certificateId: string,
    locale?: string,
  ): Promise<CertificateVerificationResultDto>;
}

