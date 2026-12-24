import type { ICheckoutRepository } from "../repositories/ICheckoutRepository";
import type { CheckoutOrderDto, UpsellOfferDto } from "../types";

export class CheckoutService {
  constructor(private readonly repository: ICheckoutRepository) {}

  public async getUpsellOffer(category?: string): Promise<UpsellOfferDto> {
    return this.repository.getUpsellOfferForCategory(category);
  }

  public async submitOrder(order: CheckoutOrderDto): Promise<{ success: boolean; orderId: string }> {
    return this.repository.submitOrder(order);
  }
}

