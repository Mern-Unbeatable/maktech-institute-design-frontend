import type { ICartRepository } from "../repositories/ICartRepository";
import type { CartItemDto, CartSummaryDto, CouponDto } from "../types";

export class CartService {
  constructor(private readonly repository: ICartRepository) {}

  public async getCartItems(): Promise<CartItemDto[]> {
    return this.repository.getCartItems();
  }

  public async validateCoupon(code: string): Promise<CouponDto | null> {
    return this.repository.validateCoupon(code);
  }

  public calculateSummary(items: CartItemDto[], appliedCoupon?: CouponDto | null): CartSummaryDto {
    const selectedItems = items.filter((item) => item.isSelected !== false);
    const itemCount = selectedItems.length;
    items = selectedItems;
    const originalSubtotal = items.reduce((acc, item) => acc + item.originalPrice, 0);
    const regularTotal = items.reduce((acc, item) => acc + item.price, 0);
    const courseDiscounts = originalSubtotal - regularTotal;
    const couponDiscount = appliedCoupon ? appliedCoupon.discountAmount : 0;
    const totalPayable = Math.max(0, regularTotal - couponDiscount);

    return {
      itemCount,
      originalSubtotal,
      courseDiscounts,
      couponDiscount,
      totalPayable,
      currency: "BDT",
    };
  }
}

