import { AFFILIATE_PURCHASES_COMMISSIONS_MOCK_DATA } from "./affiliatePurchasesCommissionsMockData";
import type { AffiliateOverviewPageDataDto } from "../types/overview";

export const AFFILIATE_OVERVIEW_MOCK_DATA: AffiliateOverviewPageDataDto = {
  metrics: [
    {
      id: "total-earnings",
      label: "Total Earnings",
      labelBn: "মোট আয়",
      value: "৳20,741",
      valueBn: "৳২০,৭৪১",
      iconName: "Wallet",
    },
    {
      id: "available-balance",
      label: "Available Balance",
      labelBn: "উপলব্ধ ব্যালেন্স",
      value: "৳15,046",
      valueBn: "৳১৫,০৪৬",
      iconName: "Available",
    },
    {
      id: "withdraw-balance",
      label: "Withdraw Balance",
      labelBn: "উত্তোলনযোগ্য ব্যালেন্স",
      value: "৳680,000",
      valueBn: "৳৬৮০,০০০",
      iconName: "Withdraw",
    },
    {
      id: "successful-referrals",
      label: "Successful Referrals",
      labelBn: "সফল রেফারেল",
      value: "12,845",
      valueBn: "১২,৮৪৫",
      iconName: "Referrals",
    },
  ],
  commissionPoints: [
    { month: "Jan", monthBn: "জানু", courseRevenue: 22000, storeRevenue: 18000 },
    { month: "Feb", monthBn: "ফেব", courseRevenue: 28000, storeRevenue: 24000 },
    { month: "Mar", monthBn: "মার্চ", courseRevenue: 32000, storeRevenue: 30000 },
    { month: "Apr", monthBn: "এপ্রি", courseRevenue: 36000, storeRevenue: 41000 },
    { month: "May", monthBn: "মে", courseRevenue: 42000, storeRevenue: 48000 },
    { month: "Jun", monthBn: "জুন", courseRevenue: 48000, storeRevenue: 52000 },
    { month: "July", monthBn: "জুলাই", courseRevenue: 56000, storeRevenue: 59000 },
    { month: "Aug", monthBn: "আগস্ট", courseRevenue: 52000, storeRevenue: 61000 },
    { month: "Sep", monthBn: "সেপ্ট", courseRevenue: 49000, storeRevenue: 58000 },
    { month: "Oct", monthBn: "অক্টো", courseRevenue: 54000, storeRevenue: 62000 },
    { month: "Nov", monthBn: "নভে", courseRevenue: 58000, storeRevenue: 65000 },
    { month: "Dec", monthBn: "ডিসে", courseRevenue: 61000, storeRevenue: 70000 },
  ],
  purchases: AFFILIATE_PURCHASES_COMMISSIONS_MOCK_DATA.purchases,
};
