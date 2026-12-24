export interface PrivacyBulletPointDto {
  label?: string;
  text: string;
}

export interface PrivacyContactItemDto {
  label: string;
  text: string;
  emails?: string[];
  iconType?: "shield" | "office";
}

export interface PrivacySectionDto {
  id: string;
  number: string;
  title: string;
  description?: string;
  paragraphs?: string[];
  bulletPoints?: PrivacyBulletPointDto[];
  callout?: {
    text: string;
    emails?: string[];
  };
  contactItems?: PrivacyContactItemDto[];
}

export interface PrivacyMetadataDto {
  lastUpdated: string;
  readTime: string;
  policyCode: string;
  documentVersion: string;
  refCode: string;
}

