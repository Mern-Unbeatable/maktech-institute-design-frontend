import {
  mockCertificatesBn,
  mockCertificatesEn,
  sampleCertificatesBn,
  sampleCertificatesEn,
} from "../mocks/certificateData";
import {
  CertificatePageDataDto,
  CertificateVerificationResultDto,
} from "../types";
import { ICertificateRepository } from "./ICertificateRepository";

export class CertificateMockRepository implements ICertificateRepository {
  async getPageData(locale?: string): Promise<CertificatePageDataDto> {
    const sampleCertificates =
      locale === "bn" ? sampleCertificatesBn : sampleCertificatesEn;
    return { sampleCertificates };
  }

  async verifyCertificate(
    certificateId: string,
    locale?: string,
  ): Promise<CertificateVerificationResultDto> {
    const normalizedId = certificateId.trim().toUpperCase();
    const certsMap = locale === "bn" ? mockCertificatesBn : mockCertificatesEn;

    // Simulate cryptographic verification delay
    await new Promise((resolve) => setTimeout(resolve, 400));

    const cert = certsMap[normalizedId];

    if (cert) {
      return {
        found: true,
        searchedId: normalizedId,
        certificate: cert,
      };
    }

    return {
      found: false,
      searchedId: normalizedId,
    };
  }
}

