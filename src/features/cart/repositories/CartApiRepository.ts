import type { ApiClient } from "@/lib/http/ApiClient";

import { initialMockCartItems, validCoupons } from "../mocks/cartData";
import type { CartItemDto, CouponDto } from "../types";
import type { ICartRepository } from "./ICartRepository";

export class CartApiRepository implements ICartRepository {
  constructor(private readonly apiClient: ApiClient) {}

  public async getCartItems(): Promise<CartItemDto[]> {
    try {
      const response = await this.apiClient.get<CartItemDto[]>("/api/cart");
      return response;
    } catch {
      return [...initialMockCartItems];
    }
  }

  public async validateCoupon(code: string): Promise<CouponDto | null> {
    try {
      const response = await this.apiClient.post<CouponDto>("/api/cart/coupon", { code });
      return response;
    } catch {
      const normalized = code.trim().toUpperCase();
      const found = validCoupons.find((c) => c.code === normalized);
      return found ? { ...found } : null;
    }
  }
}

