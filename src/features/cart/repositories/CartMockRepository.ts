import { initialMockCartItems, validCoupons } from "../mocks/cartData";
import type { CartItemDto, CouponDto } from "../types";
import type { ICartRepository } from "./ICartRepository";

export class CartMockRepository implements ICartRepository {
  public async getCartItems(): Promise<CartItemDto[]> {
    return Promise.resolve([...initialMockCartItems]);
  }

  public async validateCoupon(code: string): Promise<CouponDto | null> {
    const normalized = code.trim().toUpperCase();
    const found = validCoupons.find((c) => c.code === normalized);
    return Promise.resolve(found ? { ...found } : null);
  }
}

