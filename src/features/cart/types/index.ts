export interface LocalizedString {
  en: string;
  bn: string;
  [key: string]: string;
}

export interface CartItemDto {
  id: string;
  slug: string;
  title: LocalizedString;
  category: string;
  categoryBadge: string;
  courseType: "recorded" | "live";
  duration: LocalizedString;
  instructorName: LocalizedString;
  skillLevel: LocalizedString;
  rating: number;
  reviewsCount: number;
  price: number;
  originalPrice: number;
  discountBadge: string;
  currency: string;
  thumbnail: string;
  /** Missing means selected, so older saved carts stay checkout-ready. */
  isSelected?: boolean;
}

export interface CouponDto {
  code: string;
  discountAmount: number;
  discountPercentage?: number;
}

export interface CartSummaryDto {
  itemCount: number;
  originalSubtotal: number;
  courseDiscounts: number;
  couponDiscount: number;
  totalPayable: number;
  currency: string;
}

