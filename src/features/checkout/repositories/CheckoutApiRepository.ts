import type { ApiClient } from "@/lib/http/ApiClient";

import { defaultUpsellOffer } from "../mocks/checkoutData";
import type { CheckoutOrderDto, UpsellOfferDto } from "../types";
import type { ICheckoutRepository } from "./ICheckoutRepository";

export class CheckoutApiRepository implements ICheckoutRepository {
  constructor(private readonly apiClient: ApiClient) {}

  public async getUpsellOfferForCategory(category?: string): Promise<UpsellOfferDto> {
    try {
      const response = await this.apiClient.get<UpsellOfferDto>(
        `/checkout/upsell${category ? `?category=${encodeURIComponent(category)}` : ""}`,
      );
      return response;
    } catch {
      return defaultUpsellOffer;
    }
  }

  public async submitOrder(order: CheckoutOrderDto): Promise<{ success: boolean; orderId: string }> {
    try {
      const response = await this.apiClient.post<{ success: boolean; orderId: string }>(
        "/checkout/orders",
        order,
      );
      return response;
    } catch {
      return {
        success: true,
        orderId: `MAK-${Math.floor(100000 + Math.random() * 900000)}`,
      };
    }
  }
}
