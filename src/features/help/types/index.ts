export interface FaqCategoryDto {
  id: string;
  slug: string;
  title: string;
  description: string;
  iconName: string;
  count: number;
}

export interface FaqItemDto {
  id: string;
  categorySlug: string;
  question: string;
  answer: string;
  tags?: string[];
}

