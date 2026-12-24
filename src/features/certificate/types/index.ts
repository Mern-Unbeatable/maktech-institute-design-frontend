export interface CertificateRecordDto {
  certificateId: string;
  studentName: string;
  courseTitle: string;
  courseSlug?: string;
  issueDate: string;
  expiryDate?: string;
  grade: string;
  credentialHash: string;
  instructorName: string;
  certificateImageUrl: string;
  status: "verified" | "revoked" | "expired";
  accreditation: string;
}

export interface CertificateVerificationResultDto {
  found: boolean;
  searchedId: string;
  certificate?: CertificateRecordDto;
}

export interface SampleCertificateDto {
  id: string;
  course: string;
}

export interface CertificatePageDataDto {
  sampleCertificates: SampleCertificateDto[];
}

