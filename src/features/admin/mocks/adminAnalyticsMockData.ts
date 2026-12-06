import type { AdminAnalyticsDto } from "../types";

import { ADMIN_DASHBOARD_MOCK_DATA } from "./adminDashboardMockData";

/**
 * Admin analytics mock. Revenue curves are approximated from the design screenshot.
 * Course-type slices and paid enrollments are shared with the overview mock.
 */
export const ADMIN_ANALYTICS_MOCK_DATA: AdminAnalyticsDto = {
  stats: [
    { id: "netRevenue", value: 277200, format: "taka", iconName: "TrendingUp" },
    { id: "courseRevenue", value: 220435, format: "taka", iconName: "BarChart3" },
    { id: "ebookRevenue", value: 62023, format: "taka", iconName: "BookOpen" },
    { id: "totalOrders", value: 3400, format: "compact", iconName: "ShoppingBag" },
    { id: "totalPurchases", value: 4000, format: "compact", iconName: "Layers" },
    { id: "totalStudents", value: 8600, format: "compact", iconName: "Users" },
    { id: "averageOrderValue", value: 82, format: "usd", iconName: "BarChart3" },
  ],
  revenuePoints: [
    { month: "Jan", monthBn: "জানু", courseRevenue: 20000, storeRevenue: 55000 },
    { month: "Feb", monthBn: "ফেব", courseRevenue: 27000, storeRevenue: 50000 },
    { month: "Mar", monthBn: "মার্চ", courseRevenue: 32000, storeRevenue: 46000 },
    { month: "Apr", monthBn: "এপ্রি", courseRevenue: 29000, storeRevenue: 50000 },
    { month: "May", monthBn: "মে", courseRevenue: 36000, storeRevenue: 60000 },
    { month: "Jun", monthBn: "জুন", courseRevenue: 52000, storeRevenue: 56000 },
    { month: "July", monthBn: "জুলাই", courseRevenue: 50000, storeRevenue: 53000 },
    { month: "Aug", monthBn: "আগস্ট", courseRevenue: 53000, storeRevenue: 50000 },
    { month: "Sep", monthBn: "সেপ্ট", courseRevenue: 58000, storeRevenue: 56000 },
    { month: "Oct", monthBn: "অক্টো", courseRevenue: 46000, storeRevenue: 52000 },
    { month: "Nov", monthBn: "নভে", courseRevenue: 33000, storeRevenue: 46000 },
    { month: "Dec", monthBn: "ডিসে", courseRevenue: 37000, storeRevenue: 52000 },
  ],
  courseTypeSlices: ADMIN_DASHBOARD_MOCK_DATA.courseTypeSlices,
  paidEnrollmentsValue: ADMIN_DASHBOARD_MOCK_DATA.paidEnrollmentsValue,
};
