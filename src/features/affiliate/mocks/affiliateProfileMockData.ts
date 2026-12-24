import type {
  AffiliateProfileDetailsDto,
  ProfileSettingsDto,
} from "@/components/common/ProfileSettingsView";

export const AFFILIATE_PROFILE_MOCK_DATA: ProfileSettingsDto = {
  fullName: "Ayesha Rahman",
  email: "ayesha.rahman@example.com",
  phoneNumber: "+880 1712 345678",
  registrationDate: "October 08, 2025",
  registrationDateBn: "০৮ অক্টোবর, ২০২৫",
};

export const AFFILIATE_PROFILE_DETAILS_MOCK_DATA: AffiliateProfileDetailsDto = {
  promoCode: "ISMAIL15",
  discountPercent: 15,
  commissionPercent: 10,
};
