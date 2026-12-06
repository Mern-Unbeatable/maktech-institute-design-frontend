export type SubProcessorIconType =
  | "cloud"
  | "payment"
  | "email"
  | "analytics"
  | "video"
  | "security";

export interface SubProcessorItemDto {
  id: string;
  providerName: string;
  serviceProvided: string;
  purposeOfProcessing: string;
  websiteUrl: string;
  iconType: SubProcessorIconType;
}

export interface SubProcessorsMetadataDto {
  lastUpdated: string;
  policyCode: string;
  readTime: string;
  complianceTier: string;
}

export interface SubProcessorSectionDto {
  id: string;
  number: string;
  title: string;
  description?: string;
  paragraphs?: string[];
  bulletPoints?: Array<{
    label: string;
    text: string;
  }>;
  calloutNote?: string;
  isTableSection?: boolean;
  minimizationCard?: {
    title: string;
    text: string;
  };
}
