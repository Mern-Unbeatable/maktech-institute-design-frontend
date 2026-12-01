export interface StatItemDto {
  id: string;
  itemKey: string;
  fallbackValue: string;
  fallbackLabel: string;
  fallbackDescription: string;
}

export interface StatsSectionData {
  items: StatItemDto[];
}

export * from "./partnership";
export * from "./testimonials";
