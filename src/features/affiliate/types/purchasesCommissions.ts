export type AffiliatePurchaseCourseType = "live" | "recorded" | "offline";

export interface AffiliatePurchaseCommissionRowDto {
  id: string;
  studentName: string;
  studentNameBn: string;
  courseTitle: string;
  courseTitleBn: string;
  category: string;
  categoryBn: string;
  courseType: AffiliatePurchaseCourseType;
  coursePrice: string;
  coursePriceBn: string;
  discountPercent: number;
  commission: string;
  commissionBn: string;
}

export interface AffiliatePurchasesCommissionsPageDataDto {
  purchases: AffiliatePurchaseCommissionRowDto[];
}
