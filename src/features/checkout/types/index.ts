import type { CartItemDto, CouponDto } from "@/features/cart/types";

export type LocalizedString = Record<string, string>;

export interface StudentInfoDto {
  fullName: string;
  phoneNumber: string;
  emailAddress: string;
}

export type PaymentMethodType = "card" | "mobile_banking";

export type MobileBankingProvider =
  | "bkash"
  | "cashbaba"
  | "pathao"
  | "gpay"
  | "tap"
  | "ook_wallet";

export interface UpsellOfferDto {
  id: string;
  category: string;
  slug: string;
  title: LocalizedString;
  description: LocalizedString;
  features: LocalizedString[];
  originalPrice: number;
  discountedPrice: number;
  discountPercentage: number;
  badge: LocalizedString;
  thumbnail: string;
}

export interface CheckoutOrderDto {
  studentInfo: StudentInfoDto;
  paymentMethod: PaymentMethodType;
  paymentProvider?: MobileBankingProvider;
  items: CartItemDto[];
  coupon?: CouponDto | null;
  totalPayable: number;
}

