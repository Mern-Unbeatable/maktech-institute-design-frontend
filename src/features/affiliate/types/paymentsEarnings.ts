export type AffiliateWithdrawalStatus = "paid" | "rejected" | "pending";

export type AffiliatePaymentMethod = "bkash" | "nagad";

export type AffiliateEarningsMetricIcon =
  | "Wallet"
  | "Available"
  | "Clock"
  | "Withdrawn"
  | "Referrals";

export interface AffiliateEarningsMetricDto {
  id: string;
  label: string;
  labelBn: string;
  value: string;
  valueBn: string;
  iconName: AffiliateEarningsMetricIcon;
  iconBg: string;
  iconColor: string;
}

export interface AffiliateWithdrawalRowDto {
  id: string;
  withdrawalId: string;
  paymentMethod: AffiliatePaymentMethod;
  paymentMethodLabel: string;
  paymentMethodLabelBn: string;
  accountNumber: string;
  amount: string;
  amountBn: string;
  requestDate: string;
  requestDateBn: string;
  status: AffiliateWithdrawalStatus;
  statusLabel: string;
  statusLabelBn: string;
}

export interface AffiliatePaymentsEarningsPageDataDto {
  promoCode: string;
  metrics: AffiliateEarningsMetricDto[];
  withdrawals: AffiliateWithdrawalRowDto[];
}
