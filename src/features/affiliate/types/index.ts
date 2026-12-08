export interface AffiliateStepDto {
  id: string;
  stepNumber: string;
  title: string;
  description: string;
  iconName: "UserCheck" | "SlidersHorizontal" | "MailCheck" | string;
}

export interface AffiliateHeroDataDto {
  title: string;
  description: string;
  steps: AffiliateStepDto[];
  imageSrc: string;
  imageAlt: string;
}

export interface AffiliateFormDataDto {
  badge: string;
  title: string;
  description: string;
  disclaimer: string;
  submitButtonText: string;
}

export interface AffiliatePageDataDto {
  hero: AffiliateHeroDataDto;
  form: AffiliateFormDataDto;
}

export interface AffiliateInterestSubmissionDto {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
}

export interface AffiliateSubmissionResponseDto {
  success: boolean;
  message: string;
}

export type {
  AffiliateEarningsMetricDto,
  AffiliateEarningsMetricIcon,
  AffiliatePaymentMethod,
  AffiliatePaymentsEarningsPageDataDto,
  AffiliateWithdrawalRowDto,
  AffiliateWithdrawalStatus,
} from "./paymentsEarnings";

export type {
  AffiliatePurchaseCommissionRowDto,
  AffiliatePurchaseCourseType,
  AffiliatePurchasesCommissionsPageDataDto,
} from "./purchasesCommissions";

export type {
  AffiliateOverviewMetricDto,
  AffiliateOverviewMetricIcon,
  AffiliateOverviewPageDataDto,
} from "./overview";

