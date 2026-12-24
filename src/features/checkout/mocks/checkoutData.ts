import { ADMIN_UPSELL_OFFERS_MOCK_DATA } from "@/features/admin/mocks/adminUpsellOffersMockData";
import type { AdminUpsellOfferDto } from "@/features/admin/types";

import type { UpsellOfferDto } from "../types";

function toCheckoutUpsell(offer: AdminUpsellOfferDto): UpsellOfferDto {
  const discountPercentage = Math.round(
    ((offer.originalPrice - offer.discountedPrice) / offer.originalPrice) * 100,
  );

  return {
    id: offer.id,
    category: offer.triggerCategoryKey,
    slug: offer.offerCourseSlug,
    title: {
      en: offer.offerCourseTitle,
      bn: offer.offerCourseTitleBn,
    },
    description: {
      en: offer.offerDescription,
      bn: offer.offerDescriptionBn,
    },
    features: [
      {
        en: offer.offerFeatures,
        bn: offer.offerFeaturesBn,
      },
    ],
    originalPrice: offer.originalPrice,
    discountedPrice: offer.discountedPrice,
    discountPercentage,
    badge: {
      en: "SPECIAL UPSELL",
      bn: "স্পেশাল আপসেল",
    },
    thumbnail: offer.thumbnail,
  };
}

/** Active category-triggered offers from admin mock — single source for checkout. */
export const mockUpsellOffers: UpsellOfferDto[] =
  ADMIN_UPSELL_OFFERS_MOCK_DATA.offers
    .filter(
      (offer) => offer.status === "active" && offer.triggerType === "category",
    )
    .map(toCheckoutUpsell);

const fallbackOffer = mockUpsellOffers[0];
if (!fallbackOffer) {
  throw new Error("mockUpsellOffers must contain at least one active category offer");
}
export const defaultUpsellOffer: UpsellOfferDto = fallbackOffer;
