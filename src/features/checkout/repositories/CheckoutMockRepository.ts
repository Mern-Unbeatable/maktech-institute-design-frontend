import { defaultUpsellOffer, mockUpsellOffers } from "../mocks/checkoutData";
import type { CheckoutOrderDto, UpsellOfferDto } from "../types";
import type { ICheckoutRepository } from "./ICheckoutRepository";

export class CheckoutMockRepository implements ICheckoutRepository {
  public async getUpsellOfferForCategory(category?: string): Promise<UpsellOfferDto> {
    if (!category) {
      return defaultUpsellOffer;
    }

    const normalized = category.toLowerCase().replace(/[^a-z0-9]/g, "");
    const match = mockUpsellOffers.find((offer) =>
      normalized.includes(offer.category.replace(/[^a-z0-9]/g, "")),
    );

    return match || defaultUpsellOffer;
  }

  public async submitOrder(_order: CheckoutOrderDto): Promise<{ success: boolean; orderId: string }> {
    return {
      success: true,
      orderId: `MAK-${Math.floor(100000 + Math.random() * 900000)}`,
    };
  }
}

