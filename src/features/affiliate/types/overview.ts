import type { AdminRevenuePointDto } from "@/features/admin/types";

import type { AffiliatePurchaseCommissionRowDto } from "./purchasesCommissions";

export type AffiliateOverviewMetricIcon =
  | "Wallet"
  | "Available"
  | "Withdraw"
  | "Referrals";

export interface AffiliateOverviewMetricDto {
  id: string;
  label: string;
  labelBn: string;
  value: string;
  valueBn: string;
  iconName: AffiliateOverviewMetricIcon;
}

export interface AffiliateOverviewPageDataDto {
  metrics: AffiliateOverviewMetricDto[];
  commissionPoints: AdminRevenuePointDto[];
  purchases: AffiliatePurchaseCommissionRowDto[];
}
