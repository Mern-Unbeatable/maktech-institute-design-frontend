import type { CheckoutOrderDto, UpsellOfferDto } from "../types";

export interface ICheckoutRepository {
  getUpsellOfferForCategory(category?: string): Promise<UpsellOfferDto>;
  submitOrder(order: CheckoutOrderDto): Promise<{ success: boolean; orderId: string }>;
}

