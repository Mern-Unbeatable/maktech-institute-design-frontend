import type { CartItemDto, CouponDto } from "../types";

export interface ICartRepository {
  getCartItems(): Promise<CartItemDto[]>;
  validateCoupon(code: string): Promise<CouponDto | null>;
}

